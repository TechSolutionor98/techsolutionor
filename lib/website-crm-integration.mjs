import { createCipheriv, createDecipheriv, createHmac, randomBytes } from 'node:crypto';

const database = 'techsolutionor_website_dev';
const endpoint = 'http://localhost:3010/api/integrations/partnership/applications';
const maxAttempts = 10;
const enabled = () => process.env.PARTNERSHIP_CRM_INTEGRATION_ENABLED === 'true';

export function assertDevelopment() {
  if (!enabled()) return;
  if (process.env.NODE_ENV !== 'development' || process.env.MONGODB_DB !== database ||
      !/^mongodb:\/\/website:[a-f0-9]{64}@127\.0\.0\.1:27141\/techsolutionor_website_dev$/.test(process.env.MONGODB_URI || '') ||
      process.env.PARTNERSHIP_CRM_API_URL !== endpoint ||
      !/^[a-f0-9]{64}$/.test(process.env.PARTNERSHIP_SITE_STORAGE_KEY || '') ||
      !/^[a-f0-9]{64}$/.test(process.env.PARTNERSHIP_CRM_INTEGRATION_SECRET || '') ||
      process.env.PARTNERSHIP_SITE_STORAGE_KEY === process.env.PARTNERSHIP_CRM_INTEGRATION_SECRET) {
    throw new Error('Isolated development integration configuration required.');
  }
}

export async function readApplication(request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  let bytes = 0;
  const chunks = [];
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    bytes += value.byteLength;
    if (bytes > 600000) {
      void reader.cancel().catch(() => {});
      throw new RangeError('Application too large');
    }
    chunks.push(value);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

function storageKey() { return Buffer.from(process.env.PARTNERSHIP_SITE_STORAGE_KEY, 'hex'); }
function reference(id) { return 'TSW-' + id.toHexString().toUpperCase(); }

export function scheduleDelivery(doc, db) {
  if (!enabled()) return;
  assertDevelopment();
  if (db.databaseName !== database) throw new Error('Unexpected database');
  const now = new Date();
  const iv = randomBytes(12);
  const ref = reference(doc._id);
  const cipher = createCipheriv('aes-256-gcm', storageKey(), iv);
  cipher.setAAD(Buffer.from(ref));
  const privateFields = JSON.stringify({bankDetails:doc.bankDetails, electronicSignature:doc.electronicSignature});
  const data = Buffer.concat([cipher.update(privateFields), cipher.final()]);
  doc.sealedFields = { iv: iv.toString('hex'), tag: cipher.getAuthTag().toString('hex'), data: data.toString('base64') };
  delete doc.bankDetails;
  delete doc.electronicSignature;
  doc.crmIntegration = { managed:true, applicationReference:ref };
  doc.crmDelivery = { status:'pending', attemptCount:0, nextAttemptAt:now, updatedAt:now };
}

export function applicationPayload(doc) {
  assertDevelopment();
  const ref = reference(doc._id);
  if (!doc.crmIntegration?.managed || doc.crmIntegration.applicationReference !== ref) throw new Error('Source mismatch');
  const {iv, tag, data} = doc.sealedFields;
  const cipher = createDecipheriv('aes-256-gcm', storageKey(), Buffer.from(iv,'hex'));
  cipher.setAAD(Buffer.from(ref));
  cipher.setAuthTag(Buffer.from(tag,'hex'));
  const fields = JSON.parse(Buffer.concat([cipher.update(Buffer.from(data,'base64')),cipher.final()]).toString('utf8'));
  return {
    sourceApplicationId:String(doc._id), applicationReference:ref,
    applicantType:doc.applicantType, categoryId:doc.categoryId, partnerModel:doc.partnerModel,
    fullName:doc.fullName, email:doc.email, phone:doc.phone, country:doc.country,
    ...(doc.applicantType === 'company'
      ? { companyName:doc.companyName, jobTitle:doc.jobTitle, website:doc.website, companyProfile:doc.companyProfile }
      : { individualProfile:doc.individualProfile }),
    categoryData:doc.categoryData, emailVerified:true, emailVerifiedAt:doc.emailVerifiedAt,
    bankDetails:fields.bankDetails, acknowledgements:doc.acknowledgements,
    electronicSignature:fields.electronicSignature, submittedAt:doc.createdAt,
  };
}

export function signApplication(payload, time = String(Date.now())) {
  const key = Buffer.from(process.env.PARTNERSHIP_CRM_INTEGRATION_SECRET, 'hex');
  const nonce = randomBytes(24).toString('hex');
  const wireKey = createHmac('sha256',key).update('partnership-wire-v1').digest();
  // Each message uses a fresh nonce. Embed the IV explicitly in the authenticated body.
  const iv = randomBytes(12);
  const encrypt = createCipheriv('aes-256-gcm', wireKey, iv);
  const encrypted = Buffer.concat([encrypt.update(JSON.stringify(payload)),encrypt.final()]);
  const body = Buffer.concat([iv,encrypt.getAuthTag(),encrypted]);
  const signature = createHmac('sha256',key).update(time+'.'+nonce+'.').update(body).digest('hex');
  return {method:'POST', redirect:'error', headers:{'content-type':'application/octet-stream',
    'x-partnership-timestamp':time,'x-partnership-nonce':nonce,'x-partnership-signature':signature},body};
}

export async function deliverWebsiteApplication(db, id) {
  if (!enabled()) return false;
  assertDevelopment();
  if (db.databaseName !== database) throw new Error('Unexpected database');
  const apps = db.collection('partner_applications');
  const now = new Date();
  const lease = randomBytes(16).toString('hex');
  const doc = await apps.findOneAndUpdate({
    _id:id, 'crmIntegration.managed':true, 'crmDelivery.status':'pending',
    'crmDelivery.nextAttemptAt':{$lte:now}, 'crmDelivery.attemptCount':{$lt:maxAttempts},
  }, { $set:{'crmDelivery.lease':lease,'crmDelivery.nextAttemptAt':new Date(Date.now()+30000)} },
  {returnDocument:'after'});
  if (!doc) return false;
  const attemptCount = doc.crmDelivery.attemptCount + 1;
  let result;
  let code = 'unavailable';
  try {
    const payload = applicationPayload(doc);
    const signed = signApplication(payload);
    const response = await fetch(endpoint,{...signed,signal:AbortSignal.timeout(6500)});
    code = 'http_' + response.status;
    const ack = await response.json();
    const expected = createHmac('sha256',Buffer.from(process.env.PARTNERSHIP_CRM_INTEGRATION_SECRET,'hex'))
      .update('ack.'+signed.headers['x-partnership-nonce']+'.'+payload.applicationReference+'.'+ack.crmApplicationId).digest('hex');
    if (response.ok && ack.ok === true && ack.applicationReference === payload.applicationReference &&
        /^[a-f0-9]{24}$/.test(ack.crmApplicationId) && ack.receipt === expected) {
      result = {status:'delivered',crmApplicationId:ack.crmApplicationId,acknowledgedAt:new Date()};
    }
  } catch { /* Network and encryption failures leave the original application intact. */ }
  const delivered = Boolean(result);
  if (!delivered) {
    result = {status:attemptCount >= maxAttempts ? 'failed' : 'pending', lastErrorCode:code,
      nextAttemptAt:new Date(Date.now()+Math.min(300000,5000*2**(attemptCount-1)))};
  }
  const saved = await apps.updateOne({_id:id,'crmDelivery.lease':lease},
    {$set:{crmDelivery:{...result,attemptCount,updatedAt:new Date()}}});
  return delivered && saved.modifiedCount === 1;
}

export async function drain(db) {
  const due = await db.collection('partner_applications').find({
    'crmIntegration.managed':true,'crmDelivery.status':'pending','crmDelivery.nextAttemptAt':{$lte:new Date()},
  },{projection:{_id:1}}).sort({'crmDelivery.nextAttemptAt':1}).limit(10).toArray();
  await Promise.all(due.map(({_id})=>deliverWebsiteApplication(db,_id)));
}
