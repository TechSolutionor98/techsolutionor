import crypto from 'node:crypto';
import { ObjectId } from 'mongodb';
import { getDb } from '@/lib/mongodb';
import { sendEmail } from '@/lib/mailer';
import { wrapWithTechSolutionorTemplate } from '@/lib/email-branded-template';
import { PARTNERSHIP_CATEGORY_BY_ID, LEGACY_PARTNERSHIP_CATEGORY_BY_ID } from '@/app/become-a-partner/partnershipCategories';

export const PARTNER_ACCOUNT_COLLECTION = 'partner_accounts';
export const PARTNER_SESSION_COLLECTION = 'partner_sessions';
export const PARTNER_SESSION_COOKIE = 'partner_session';
export const ACCOUNT_ROLES = new Set(['agent', 'sub_agent']);
export const ACCOUNT_STATUSES = new Set(['pending_activation', 'active', 'suspended', 'disabled']);
export const ACTIVE_ACCOUNT_STATUS = 'active';
export const ACTIVATION_TTL_MS = 48 * 60 * 60 * 1000;
export const RESET_TTL_MS = 60 * 60 * 1000;
export const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

const PASSWORD_MIN_LENGTH = 12;
const SCRYPT_OPTIONS = { N: 16384, r: 8, p: 1, maxmem: 32 * 1024 * 1024 };

const rateBuckets = new Map();

export function normalizeEmail(value) {
  return typeof value === 'string' ? value.trim().toLowerCase() : '';
}

export function hashOpaqueToken(token) {
  return crypto.createHash('sha256').update(String(token)).digest('hex');
}

function scrypt(password, salt, options = SCRYPT_OPTIONS) {
  return new Promise((resolve, reject) => {
    crypto.scrypt(password, salt, 64, options, (error, derivedKey) => {
      if (error) reject(error);
      else resolve(derivedKey.toString('hex'));
    });
  });
}

export async function hashPassword(password) {
  const value = typeof password === 'string' ? password : '';
  if (value.length < PASSWORD_MIN_LENGTH) {
    throw new Error(`Password must be at least ${PASSWORD_MIN_LENGTH} characters.`);
  }
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = await scrypt(value, salt);
  return `scrypt$N=${SCRYPT_OPTIONS.N},r=${SCRYPT_OPTIONS.r},p=${SCRYPT_OPTIONS.p}$${salt}$${derived}`;
}

export async function verifyPassword(password, encoded) {
  if (typeof password !== 'string' || typeof encoded !== 'string') return false;
  const match = /^scrypt\$N=(\d+),r=(\d+),p=(\d+)\$([a-f0-9]{32})\$([a-f0-9]{128})$/.exec(encoded);
  if (!match) return false;
  const [, n, r, p, salt, expectedHex] = match;
  try {
    const derivedHex = await scrypt(password, salt, { N: Number(n), r: Number(r), p: Number(p), maxmem: 32 * 1024 * 1024 });
    const expected = Buffer.from(expectedHex, 'hex');
    const actual = Buffer.from(derivedHex, 'hex');
    return expected.length === actual.length && crypto.timingSafeEqual(expected, actual);
  } catch {
    return false;
  }
}

export function validatePassword(password) {
  if (typeof password !== 'string' || password.length < PASSWORD_MIN_LENGTH) {
    return `Password must be at least ${PASSWORD_MIN_LENGTH} characters.`;
  }
  if (!/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/\d/.test(password)) {
    return 'Use at least one uppercase letter, one lowercase letter, and one number.';
  }
  return '';
}

export function getClientAddress(request) {
  return request?.headers?.get('x-forwarded-for')?.split(',')[0]?.trim()
    || request?.headers?.get('x-real-ip')
    || 'unknown';
}

export function checkRateLimit(key, limit = 8, windowMs = 15 * 60 * 1000) {
  const now = Date.now();
  const current = rateBuckets.get(key);
  if (!current || current.resetAt <= now) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfter: 0 };
  }
  current.count += 1;
  if (current.count > limit) {
    return { allowed: false, retryAfter: Math.ceil((current.resetAt - now) / 1000) };
  }
  return { allowed: true, retryAfter: 0 };
}

export function generateAgentReference() {
  return `AGT-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
}

export function getPartnerSessionToken(request) {
  return request?.cookies?.get(PARTNER_SESSION_COOKIE)?.value || '';
}

export async function ensurePartnerIndexes(db) {
  const accounts = db.collection(PARTNER_ACCOUNT_COLLECTION);
  const sessions = db.collection(PARTNER_SESSION_COLLECTION);
  await Promise.all([
    accounts.createIndex({ normalizedEmail: 1 }, { unique: true, name: 'partner_accounts_email_unique' }).catch(() => {}),
    accounts.createIndex({ accountReference: 1 }, { unique: true, name: 'partner_accounts_reference_unique' }).catch(() => {}),
    accounts.createIndex({ applicationId: 1 }, { unique: true, sparse: true, name: 'partner_accounts_application_unique' }).catch(() => {}),
    accounts.createIndex({ parentAgentId: 1, role: 1, status: 1 }, { name: 'partner_accounts_parent_status' }).catch(() => {}),
    accounts.createIndex({ role: 1, status: 1 }, { name: 'partner_accounts_role_status' }).catch(() => {}),
    accounts.createIndex({ 'activation.expiresAt': 1 }, { name: 'partner_accounts_activation_expiry' }).catch(() => {}),
    accounts.createIndex({ 'passwordReset.expiresAt': 1 }, { name: 'partner_accounts_reset_expiry' }).catch(() => {}),
    sessions.createIndex({ tokenHash: 1 }, { unique: true, name: 'partner_sessions_token_unique' }).catch(() => {}),
    sessions.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0, name: 'partner_sessions_ttl' }).catch(() => {}),
    sessions.createIndex({ accountId: 1, revokedAt: 1 }, { name: 'partner_sessions_account' }).catch(() => {}),
  ]);
}

function accountPublic(account) {
  return {
    id: account._id?.toString?.() || String(account._id || ''),
    accountReference: account.accountReference,
    role: account.role,
    applicantType: account.applicantType,
    categoryId: account.categoryId,
    categoryLabel: (PARTNERSHIP_CATEGORY_BY_ID[account.categoryId] || LEGACY_PARTNERSHIP_CATEGORY_BY_ID[account.categoryId])?.title || account.categoryId || '',
    displayName: account.displayName,
    email: account.email,
    phone: account.phone || '',
    companyName: account.companyName || '',
    status: account.status,
    emailVerified: account.emailVerified === true,
    activatedAt: account.activatedAt || null,
    lastLoginAt: account.lastLoginAt || null,
  };
}

export function publicPartnerAccount(account) {
  return accountPublic(account);
}

function activationUrl(rawToken, origin) {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || origin || 'http://localhost:3003').replace(/\/$/, '');
  return `${base}/partner/activate?token=${encodeURIComponent(rawToken)}`;
}

async function sendActivationInvitation(account, rawToken, origin) {
  const url = activationUrl(rawToken, origin);
  const subject = 'Activate your Tech Solutionor Partner Portal account';
  return sendEmail({
    to: account.email,
    subject,
    text: `Your Tech Solutionor partner account is ready. Activate it within 48 hours: ${url}`,
    html: wrapWithTechSolutionorTemplate({
      subject,
      preheaderText: 'Set your password to access the Tech Solutionor Partner Portal.',
      contentHtml: `<h2>Your partner account is ready</h2><p>Hi ${account.displayName},</p><p>Set a secure password to activate your partner portal account.</p><p><a href="${url}" style="display:inline-block;padding:12px 18px;background:#2E8234;color:#fff;border-radius:8px;text-decoration:none">Activate account</a></p><p>This invitation expires in 48 hours.</p>`,
    }),
  });
}

export async function provisionPartnerAccount({ application, adminUser = {}, origin = '' }) {
  if (application?.crmIntegration?.managed) throw new Error('This application is managed in the Partnership CRM.');
  if (!application || application.status !== 'Approved') {
    throw new Error('Only approved applications can receive an account.');
  }
  const applicationId = application._id instanceof ObjectId ? application._id : new ObjectId(String(application._id));
  const email = normalizeEmail(application.email);
  if (!email) throw new Error('The approved application has no email address.');
  if (!application.applicantType || !application.categoryId) throw new Error('The approved application is missing account metadata.');

  const db = await getDb();
  await ensurePartnerIndexes(db);
  const accounts = db.collection(PARTNER_ACCOUNT_COLLECTION);
  const existing = await accounts.findOne({ applicationId });
  if (existing) {
    if (existing.status === 'pending_activation') {
      return { account: existing, invitationSent: false, alreadyProvisioned: true };
    }
    return { account: existing, invitationSent: false, alreadyProvisioned: true };
  }
  const emailOwner = await accounts.findOne({ normalizedEmail: email }, { projection: { _id: 1, applicationId: 1 } });
  if (emailOwner && String(emailOwner.applicationId) !== String(applicationId)) {
    throw new Error('This email address is already linked to another partner account.');
  }

  const now = new Date();
  const rawToken = crypto.randomBytes(32).toString('hex');
  const account = {
    applicationId,
    accountReference: generateAgentReference(),
    role: 'agent',
    applicantType: application.applicantType,
    categoryId: application.categoryId,
    displayName: application.fullName,
    email,
    normalizedEmail: email,
    phone: application.phone || '',
    companyName: application.companyName || '',
    passwordHash: null,
    parentAgentId: null,
    status: 'pending_activation',
    emailVerified: application.emailVerifiedAt ? true : false,
    activation: {
      tokenHash: hashOpaqueToken(rawToken),
      expiresAt: new Date(now.getTime() + ACTIVATION_TTL_MS),
      sentAt: now,
    },
    passwordReset: null,
    createdBy: adminUser.userId || adminUser.id || 'super_admin',
    approvedBy: adminUser.userId || adminUser.id || 'super_admin',
    approvedAt: now,
    activatedAt: null,
    passwordChangedAt: null,
    lastLoginAt: null,
    createdAt: now,
    updatedAt: now,
  };
  let result;
  try {
    result = await accounts.insertOne(account);
  } catch (error) {
    if (error?.code === 11000) {
      const duplicate = await accounts.findOne({ applicationId });
      if (duplicate) return { account: duplicate, invitationSent: false, alreadyProvisioned: true };
    }
    throw error;
  }

  const inserted = { ...account, _id: result.insertedId };
  let invitationSent = false;
  try {
    const sent = await sendActivationInvitation(inserted, rawToken, origin);
    invitationSent = sent.success === true;
  } catch {
    invitationSent = false;
  }
  await accounts.updateOne({ _id: result.insertedId }, { $set: { 'activation.emailSent': invitationSent, updatedAt: new Date() } });
  return { account: { ...inserted, activation: { ...inserted.activation, emailSent: invitationSent } }, invitationSent, alreadyProvisioned: false };
}

export async function resendPartnerActivation({ accountId, adminUser = {}, origin = '' }) {
  const db = await getDb();
  await ensurePartnerIndexes(db);
  const accounts = db.collection(PARTNER_ACCOUNT_COLLECTION);
  if (!ObjectId.isValid(String(accountId))) throw new Error('Partner account is invalid.');
  const account = await accounts.findOne({ _id: new ObjectId(String(accountId)), status: 'pending_activation' });
  if (!account) throw new Error('Pending partner account not found.');
  const rawToken = crypto.randomBytes(32).toString('hex');
  const now = new Date();
  await accounts.updateOne({ _id: account._id }, { $set: { 'activation.tokenHash': hashOpaqueToken(rawToken), 'activation.expiresAt': new Date(now.getTime() + ACTIVATION_TTL_MS), 'activation.sentAt': now, updatedAt: now } });
  let invitationSent = false;
  try {
    invitationSent = (await sendActivationInvitation({ ...account, activation: undefined }, rawToken, origin)).success === true;
  } catch {}
  await accounts.updateOne({ _id: account._id }, { $set: { 'activation.emailSent': invitationSent, updatedAt: new Date() } });
  return { invitationSent, account: await accounts.findOne({ _id: account._id }) };
}

export async function activatePartnerAccount({ token, password }) {
  if (!token || !/^[a-f0-9]{64}$/.test(token)) throw new Error('This activation link is invalid or expired.');
  const validationError = validatePassword(password);
  if (validationError) throw new Error(validationError);
  const db = await getDb();
  await ensurePartnerIndexes(db);
  const tokenHash = hashOpaqueToken(token);
  const now = new Date();
  const passwordHash = await hashPassword(password);
  const accounts = db.collection(PARTNER_ACCOUNT_COLLECTION);
  const result = await accounts.findOneAndUpdate(
    { 'activation.tokenHash': tokenHash, 'activation.expiresAt': { $gt: now }, status: 'pending_activation' },
    { $set: { passwordHash, passwordChangedAt: now, status: 'active', emailVerified: true, activatedAt: now, updatedAt: now }, $unset: { activation: '' } },
    { returnDocument: 'after' },
  );
  if (!result) throw new Error('This activation link is invalid or expired.');
  return result;
}

export async function createPartnerSession(account, request) {
  const db = await getDb();
  await ensurePartnerIndexes(db);
  const rawToken = crypto.randomBytes(32).toString('hex');
  const now = new Date();
  await db.collection(PARTNER_SESSION_COLLECTION).insertOne({
    tokenHash: hashOpaqueToken(rawToken),
    accountId: account._id,
    createdAt: now,
    expiresAt: new Date(now.getTime() + SESSION_TTL_MS),
    lastUsedAt: now,
    ipAddress: getClientAddress(request),
    userAgent: request?.headers?.get('user-agent')?.slice(0, 300) || '',
  });
  await db.collection(PARTNER_ACCOUNT_COLLECTION).updateOne({ _id: account._id }, { $set: { lastLoginAt: now, updatedAt: now } });
  return rawToken;
}

export function setPartnerSessionCookie(response, rawToken) {
  response.cookies.set(PARTNER_SESSION_COOKIE, rawToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: Math.floor(SESSION_TTL_MS / 1000),
  });
  return response;
}

export function clearPartnerSessionCookie(response) {
  response.cookies.set(PARTNER_SESSION_COOKIE, '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  });
  return response;
}

export async function getPartnerAccountFromRequest(request, { revokeInvalid = true } = {}) {
  const rawToken = getPartnerSessionToken(request);
  if (!rawToken || !/^[a-f0-9]{64}$/.test(rawToken)) return null;
  const db = await getDb();
  await ensurePartnerIndexes(db);
  const session = await db.collection(PARTNER_SESSION_COLLECTION).findOne({
    tokenHash: hashOpaqueToken(rawToken),
    expiresAt: { $gt: new Date() },
    revokedAt: { $exists: false },
  });
  if (!session) return null;
  const account = await db.collection(PARTNER_ACCOUNT_COLLECTION).findOne({ _id: session.accountId });
  if (!account || account.status !== ACTIVE_ACCOUNT_STATUS || !ACCOUNT_ROLES.has(account.role)) {
    if (revokeInvalid) await db.collection(PARTNER_SESSION_COLLECTION).updateOne({ _id: session._id }, { $set: { revokedAt: new Date() } });
    return null;
  }
  await db.collection(PARTNER_SESSION_COLLECTION).updateOne({ _id: session._id }, { $set: { lastUsedAt: new Date() } });
  return account;
}

export async function revokePartnerSession(request) {
  const rawToken = getPartnerSessionToken(request);
  if (!rawToken) return;
  try {
    const db = await getDb();
    await db.collection(PARTNER_SESSION_COLLECTION).updateOne({ tokenHash: hashOpaqueToken(rawToken) }, { $set: { revokedAt: new Date() } });
  } catch {}
}

export async function requestPartnerPasswordReset(email, origin = '') {
  const db = await getDb();
  await ensurePartnerIndexes(db);
  const normalizedEmail = normalizeEmail(email);
  const account = await db.collection(PARTNER_ACCOUNT_COLLECTION).findOne({ normalizedEmail });
  if (!account || account.status === 'disabled') return { sent: false };
  const rawToken = crypto.randomBytes(32).toString('hex');
  const now = new Date();
  await db.collection(PARTNER_ACCOUNT_COLLECTION).updateOne({ _id: account._id }, { $set: { passwordReset: { tokenHash: hashOpaqueToken(rawToken), expiresAt: new Date(now.getTime() + RESET_TTL_MS), requestedAt: now }, updatedAt: now } });
  const base = (process.env.NEXT_PUBLIC_SITE_URL || origin || 'http://localhost:3003').replace(/\/$/, '');
  const url = `${base}/partner/reset-password?token=${encodeURIComponent(rawToken)}`;
  const subject = 'Reset your Tech Solutionor Partner Portal password';
  try {
    const sent = await sendEmail({ to: account.email, subject, text: `Reset your password within one hour: ${url}`, html: wrapWithTechSolutionorTemplate({ subject, preheaderText: 'Reset your partner portal password.', contentHtml: `<h2>Password reset requested</h2><p>If you made this request, use the button below.</p><p><a href="${url}" style="display:inline-block;padding:12px 18px;background:#2E8234;color:#fff;border-radius:8px;text-decoration:none">Reset password</a></p><p>This link expires in one hour.</p>` }) });
    return { sent: sent.success === true };
  } catch {
    return { sent: false };
  }
}

export async function resetPartnerPassword({ token, password }) {
  if (!token || !/^[a-f0-9]{64}$/.test(token)) throw new Error('This reset link is invalid or expired.');
  const validationError = validatePassword(password);
  if (validationError) throw new Error(validationError);
  const db = await getDb();
  await ensurePartnerIndexes(db);
  const passwordHash = await hashPassword(password);
  const result = await db.collection(PARTNER_ACCOUNT_COLLECTION).findOneAndUpdate(
    { 'passwordReset.tokenHash': hashOpaqueToken(token), 'passwordReset.expiresAt': { $gt: new Date() }, status: { $in: ['active', 'suspended'] } },
    { $set: { passwordHash, passwordChangedAt: new Date(), updatedAt: new Date() }, $unset: { passwordReset: '' } },
    { returnDocument: 'after' },
  );
  if (!result) throw new Error('This reset link is invalid or expired.');
  await db.collection(PARTNER_SESSION_COLLECTION).updateMany({ accountId: result._id, revokedAt: { $exists: false } }, { $set: { revokedAt: new Date() } });
  return result;
}

export async function validateParentAgentRelationship(db, parentAgentId, childAccountId = null) {
  if (!ObjectId.isValid(String(parentAgentId))) return { valid: false, reason: 'Parent agent ID is invalid.' };
  if (childAccountId && String(parentAgentId) === String(childAccountId)) return { valid: false, reason: 'An account cannot be its own parent.' };
  const parent = await db.collection(PARTNER_ACCOUNT_COLLECTION).findOne({ _id: new ObjectId(String(parentAgentId)), role: 'agent', status: { $in: ['active', 'pending_activation'] } });
  if (!parent) return { valid: false, reason: 'Parent agent account was not found or is not eligible.' };
  return { valid: true, parent };
}

export function canAccessPartnerAccount(account, targetAccountId) {
  if (!account || !targetAccountId) return false;
  return String(account._id) === String(targetAccountId);
}

export async function getAuthorizedPartnerAccountIds(db, account) {
  if (!account?._id) return [];
  const ownId = account._id;
  if (account.role !== 'agent') return [ownId];
  const children = await db.collection(PARTNER_ACCOUNT_COLLECTION)
    .find({ parentAgentId: ownId, role: 'sub_agent' }, { projection: { _id: 1 } })
    .toArray();
  return [ownId, ...children.map((child) => child._id)];
}
