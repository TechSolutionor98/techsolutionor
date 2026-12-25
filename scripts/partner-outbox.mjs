import { MongoClient, ObjectId } from 'mongodb';
import { assertDevelopment, drain } from '../lib/website-crm-integration.mjs';
import { setTimeout as delay } from 'node:timers/promises';

if (process.env.PARTNERSHIP_CRM_INTEGRATION_ENABLED !== 'true') process.exit(0);
assertDevelopment();
const client = new MongoClient(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 4000 });
const db = client.db(process.env.MONGODB_DB);
const apps = db.collection('partner_applications');
try {
  await apps.createIndex({'crmDelivery.status':1,'crmDelivery.nextAttemptAt':1}, {
    name:'crm_outbox_due',partialFilterExpression:{'crmIntegration.managed':true}
  });
  if (process.argv[2] === '--retry') {
    if (!/^[a-f0-9]{24}$/.test(process.argv[3])) throw new Error('Supply a website application ID');
    const result = await apps.updateOne({_id:new ObjectId(process.argv[3]),'crmIntegration.managed':true,'crmDelivery.status':'failed'},
      {$set:{crmDelivery:{status:'pending',attemptCount:0,updatedAt:new Date(),nextAttemptAt:new Date()}}});
    console.log('Requeued failed applications:',result.modifiedCount);
  } else {
    do {
      try { await drain(db); } catch { console.error('Outbox temporarily unavailable. Retrying.'); }
      if (process.argv[2] === '--once') break;
      await delay(3000);
    } while (true);
  }
} finally { await client.close(); }
