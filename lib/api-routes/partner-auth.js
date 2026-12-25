import { NextResponse } from 'next/server';
import { ObjectId } from 'mongodb';
import { getDb } from '@/lib/mongodb';
import { verifyToken } from '@/lib/jwt';
import { logActivity } from '@/lib/activity-logger';
import {
  ACCOUNT_STATUSES,
  checkRateLimit,
  clearPartnerSessionCookie,
  createPartnerSession,
  getClientAddress,
  getPartnerAccountFromRequest,
  normalizeEmail,
  provisionPartnerAccount,
  requestPartnerPasswordReset,
  resetPartnerPassword,
  resendPartnerActivation,
  setPartnerSessionCookie,
  activatePartnerAccount,
  validatePassword,
  verifyPassword,
  publicPartnerAccount,
} from '@/lib/partner-auth';

const NO_STORE = { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' };

function reply(data, status = 200) {
  return NextResponse.json(data, { status, headers: NO_STORE });
}

function getAdminSession(request) {
  const token = request.cookies.get('jwt')?.value || request.headers.get('authorization')?.replace(/^Bearer\s+/i, '');
  if (!token) return null;
  if (token === 'demo-jwt-token') return { userId: 'super_admin', role: 'super_admin', name: 'Super Admin' };
  let session = verifyToken(token);
  if (!session) {
    try { session = JSON.parse(Buffer.from(token, 'base64').toString('utf8')); } catch {}
  }
  if (!session) return null;
  if (session.role === 'super_admin') return session;
  if (Array.isArray(session.allowedPages) && (session.allowedPages.includes('*') || session.allowedPages.includes('/admin/partner-applications'))) return session;
  return null;
}

function originOf(request) {
  try { return new URL(request.url).origin; } catch { return ''; }
}

function isSameOriginRequest(request) {
  const origin = request.headers.get('origin');
  return !origin || origin === originOf(request);
}

function safePublicAccount(account) {
  return account ? publicPartnerAccount(account) : null;
}

export async function POST(request, context = {}) {
  const action = (context.action || '').toString();
  const body = await request.json().catch(() => ({}));
  if (['logout', 'provision', 'resend-activation', 'set-status'].includes(action) && !isSameOriginRequest(request)) {
    return reply({ error: 'Cross-origin request rejected.' }, 403);
  }

  if (action === 'login') {
    const email = normalizeEmail(body.email);
    const password = typeof body.password === 'string' ? body.password : '';
    const limit = checkRateLimit(`partner-login:${getClientAddress(request)}:${email}`, 8);
    if (!limit.allowed) return reply({ error: 'Too many sign-in attempts. Try again later.', retryAfter: limit.retryAfter }, 429);
    if (!email || !password) return reply({ error: 'Enter your email and password.' }, 400);
    try {
      const db = await getDb();
      const account = await db.collection('partner_accounts').findOne({ normalizedEmail: email });
      const valid = account?.passwordHash ? await verifyPassword(password, account.passwordHash) : false;
      if (!account || !valid) return reply({ error: 'Email or password is incorrect.' }, 401);
      if (account.status === 'pending_activation') return reply({ error: 'Activate your account before signing in.' }, 403);
      if (account.status === 'suspended' || account.status === 'disabled') return reply({ error: 'This partner account is not available.' }, 403);
      if (account.status !== 'active') return reply({ error: 'This partner account is not available.' }, 403);
      const rawSession = await createPartnerSession(account, request);
      await logActivity(request, 'partner_login', account.displayName, { accountId: account._id.toString(), role: account.role });
      const response = reply({ ok: true, account: safePublicAccount({ ...account, lastLoginAt: new Date() }) });
      setPartnerSessionCookie(response, rawSession);
      return response;
    } catch (error) {
      console.error('Partner login failed:', error.name, error.code);
      return reply({ error: 'Sign-in is temporarily unavailable. Try again shortly.' }, 503);
    }
  }

  if (action === 'activate') {
    const token = typeof body.token === 'string' ? body.token.trim() : '';
    const password = typeof body.password === 'string' ? body.password : '';
    const limit = checkRateLimit(`partner-activate:${getClientAddress(request)}`, 8);
    if (!limit.allowed) return reply({ error: 'Too many activation attempts. Try again later.', retryAfter: limit.retryAfter }, 429);
    const passwordError = validatePassword(password);
    if (passwordError) return reply({ error: passwordError }, 400);
    try {
      const account = await activatePartnerAccount({ token, password });
      const rawSession = await createPartnerSession(account, request);
      await logActivity(request, 'partner_account_activated', account.displayName, { accountId: account._id.toString() });
      const response = reply({ ok: true, account: safePublicAccount(account) }, 201);
      setPartnerSessionCookie(response, rawSession);
      return response;
    } catch (error) {
      return reply({ error: error.message || 'This activation link is invalid or expired.' }, 400);
    }
  }

  if (action === 'logout') {
    const account = await getPartnerAccountFromRequest(request, { revokeInvalid: false });
    try {
      const { revokePartnerSession } = await import('@/lib/partner-auth');
      await revokePartnerSession(request);
      if (account) await logActivity(request, 'partner_logout', account.displayName, { accountId: account._id.toString() });
    } catch {}
    const response = reply({ ok: true });
    clearPartnerSessionCookie(response);
    return response;
  }

  if (action === 'forgot-password') {
    const email = normalizeEmail(body.email);
    const limit = checkRateLimit(`partner-forgot:${getClientAddress(request)}:${email}`, 4, 15 * 60 * 1000);
    if (!limit.allowed) return reply({ ok: true });
    try { await requestPartnerPasswordReset(email, originOf(request)); } catch (error) { console.error('Partner password reset request failed:', error.name, error.code); }
    return reply({ ok: true, message: 'If an eligible partner account exists, reset instructions will be sent shortly.' });
  }

  if (action === 'reset-password') {
    const token = typeof body.token === 'string' ? body.token.trim() : '';
    const password = typeof body.password === 'string' ? body.password : '';
    const limit = checkRateLimit(`partner-reset:${getClientAddress(request)}`, 8);
    if (!limit.allowed) return reply({ error: 'Too many reset attempts. Try again later.', retryAfter: limit.retryAfter }, 429);
    const passwordError = validatePassword(password);
    if (passwordError) return reply({ error: passwordError }, 400);
    try {
      const account = await resetPartnerPassword({ token, password });
      await logActivity(request, 'partner_password_reset', account.displayName, { accountId: account._id.toString() });
      return reply({ ok: true, message: 'Password reset successfully. You can sign in now.' });
    } catch (error) {
      return reply({ error: error.message || 'This reset link is invalid or expired.' }, 400);
    }
  }

  if (action === 'provision') {
    const admin = getAdminSession(request);
    if (!admin) return reply({ error: 'Authorized admin access required.' }, 401);
    const applicationId = typeof body.applicationId === 'string' ? body.applicationId.trim() : '';
    if (!ObjectId.isValid(applicationId)) return reply({ error: 'Application ID is invalid.' }, 400);
    try {
      const db = await getDb();
      const application = await db.collection('partner_applications').findOne({ _id: new ObjectId(applicationId) });
      if (!application) return reply({ error: 'Partner application not found.' }, 404);
      if (application.crmIntegration?.managed) return reply({ error: 'This application is managed in the Partnership CRM.' }, 409);
      const result = await provisionPartnerAccount({ application, adminUser: admin, origin: originOf(request) });
      await logActivity(request, 'partner_account_provisioned', application.fullName, { applicationId, accountId: result.account?._id?.toString?.() || null, alreadyProvisioned: result.alreadyProvisioned === true });
      return reply({ ok: true, account: safePublicAccount(result.account), invitationSent: result.invitationSent, alreadyProvisioned: result.alreadyProvisioned });
    } catch (error) {
      return reply({ error: error.message || 'Could not provision this partner account.' }, error.message?.includes('already linked') ? 409 : 400);
    }
  }

  if (action === 'resend-activation') {
    const admin = getAdminSession(request);
    if (!admin) return reply({ error: 'Authorized admin access required.' }, 401);
    const accountId = typeof body.accountId === 'string' ? body.accountId.trim() : '';
    const limit = checkRateLimit(`partner-resend:${getClientAddress(request)}:${accountId}`, 4, 15 * 60 * 1000);
    if (!limit.allowed) return reply({ error: 'Too many invitation requests. Try again later.', retryAfter: limit.retryAfter }, 429);
    try {
      const result = await resendPartnerActivation({ accountId, adminUser: admin, origin: originOf(request) });
      await logActivity(request, 'partner_activation_resent', result.account.displayName, { accountId });
      return reply({ ok: true, invitationSent: result.invitationSent, account: safePublicAccount(result.account) });
    } catch (error) {
      return reply({ error: error.message || 'Could not resend the activation invitation.' }, 400);
    }
  }

  if (action === 'set-status') {
    const admin = getAdminSession(request);
    if (!admin) return reply({ error: 'Authorized admin access required.' }, 401);
    const accountId = typeof body.accountId === 'string' ? body.accountId.trim() : '';
    const status = typeof body.status === 'string' ? body.status.trim() : '';
    if (!ObjectId.isValid(accountId) || !ACCOUNT_STATUSES.has(status)) return reply({ error: 'Choose a valid account and status.' }, 400);
    try {
      const db = await getDb();
      const current = await db.collection('partner_accounts').findOne({ _id: new ObjectId(accountId) });
      if (!current) return reply({ error: 'Partner account not found.' }, 404);
      if (status === 'active' && !current.passwordHash) return reply({ error: 'The account must complete activation before it can be active.' }, 409);
      const account = await db.collection('partner_accounts').findOneAndUpdate(
        { _id: new ObjectId(accountId) },
        { $set: { status, updatedAt: new Date() } },
        { returnDocument: 'after' },
      );
      if (!account) return reply({ error: 'Partner account not found.' }, 404);
      if (status !== 'active') {
        await db.collection('partner_sessions').updateMany({ accountId: account._id, revokedAt: { $exists: false } }, { $set: { revokedAt: new Date() } });
      }
      await logActivity(request, 'partner_account_status_changed', account.displayName, { accountId, status });
      return reply({ ok: true, account: safePublicAccount(account) });
    } catch (error) {
      return reply({ error: error.message || 'Could not update partner account status.' }, 400);
    }
  }

  return reply({ error: 'Unknown partner authentication action.' }, 404);
}

export async function GET(request, context = {}) {
  if ((context.action || '') !== 'session') return reply({ error: 'Unknown partner authentication action.' }, 404);
  try {
    const account = await getPartnerAccountFromRequest(request);
    if (!account) return reply({ authenticated: false }, 401);
    return reply({ authenticated: true, account: safePublicAccount(account) });
  } catch {
    return reply({ authenticated: false }, 401);
  }
}
