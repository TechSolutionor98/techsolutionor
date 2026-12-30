// lib/admin-auth.js
// Real admin session auth: signed JWT (jose, edge-compatible) in an
// httpOnly cookie. No fallback secret: without JWT_SECRET every
// verification fails closed and login refuses to issue a token.
import { SignJWT, jwtVerify } from 'jose';
import { ROLE_DEFAULT_PAGES } from './admin-permissions.js';

export const ADMIN_COOKIE = 'jwt';
const TOKEN_TTL = '7d';
export const ADMIN_COOKIE_MAX_AGE = 60 * 60 * 24 * 7;

function getSecret() {
  const secret = (process.env.JWT_SECRET || '').trim();
  if (!secret || secret.length < 16) return null;
  return new TextEncoder().encode(secret);
}

export function isAdminAuthConfigured() {
  return getSecret() !== null;
}

export async function signAdminToken(user) {
  const secret = getSecret();
  if (!secret) throw new Error('JWT_SECRET is not configured');
  return new SignJWT({
    role: user.role,
    name: user.name || '',
    email: user.email || '',
    allowedPages: Array.isArray(user.allowedPages) ? user.allowedPages : [],
  })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(String(user.userId || user.id || 'super_admin'))
    .setIssuedAt()
    .setExpirationTime(TOKEN_TTL)
    .sign(secret);
}

export async function verifyAdminToken(token) {
  const secret = getSecret();
  if (!secret || !token || typeof token !== 'string') return null;
  try {
    const { payload } = await jwtVerify(token, secret, { algorithms: ['HS256'] });
    if (!payload.role) return null;
    return {
      userId: payload.sub || null,
      role: payload.role,
      name: payload.name || '',
      email: payload.email || '',
      allowedPages: Array.isArray(payload.allowedPages) ? payload.allowedPages : [],
    };
  } catch {
    return null;
  }
}

export function getAdminToken(request) {
  const cookie = request?.cookies?.get?.(ADMIN_COOKIE)?.value;
  if (cookie) return cookie;
  const auth = request?.headers?.get?.('authorization') || '';
  return auth.toLowerCase().startsWith('bearer ') ? auth.slice(7).trim() : '';
}

export async function getAdminSession(request) {
  return verifyAdminToken(getAdminToken(request));
}

export function hasPageAccess(user, page) {
  if (!user) return false;
  if (user.role === 'super_admin') return true;
  const allowed = Array.isArray(user.allowedPages) && user.allowedPages.length > 0
    ? user.allowedPages
    : (ROLE_DEFAULT_PAGES[user.role] || []);
  if (allowed.includes('*')) return true;
  if (!page) return true; // any verified admin
  return allowed.some((p) => p === page || page.startsWith(p + '/'));
}

/**
 * Returns { user } when authorized, or { response } with a 401/403
 * NextResponse the caller must return immediately.
 * page: admin page path (e.g. '/admin/applications') or null for any admin.
 */
export async function requireAdmin(request, page = null) {
  const user = await getAdminSession(request);
  if (!user) {
    return { response: jsonResponse({ error: 'Unauthorized' }, 401) };
  }
  if (!hasPageAccess(user, page)) {
    return { response: jsonResponse({ error: 'Forbidden' }, 403) };
  }
  return { user };
}

export function timingSafeEqualString(a, b) {
  const ea = new TextEncoder().encode(String(a ?? ''));
  const eb = new TextEncoder().encode(String(b ?? ''));
  let diff = ea.length ^ eb.length;
  const len = Math.max(ea.length, eb.length);
  for (let i = 0; i < len; i++) {
    diff |= (ea[i % Math.max(ea.length, 1)] || 0) ^ (eb[i % Math.max(eb.length, 1)] || 0);
  }
  return diff === 0 && ea.length === eb.length;
}

// Simple in-memory rate limiter (per instance). Good enough as a first
// line for login/OTP/public submissions; resets on redeploy.
const rateBuckets = new Map();

export function checkRateLimit(key, limit = 10, windowMs = 15 * 60 * 1000) {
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

export function getClientAddress(request) {
  return request?.headers?.get?.('x-forwarded-for')?.split(',')[0]?.trim()
    || request?.headers?.get?.('x-real-ip')
    || 'unknown';
}

function jsonResponse(data, status, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...headers },
  });
}

export function rateLimitResponse(retryAfter) {
  return jsonResponse(
    { error: 'Too many requests. Please try again later.' },
    429,
    { 'Retry-After': String(retryAfter || 60) }
  );
}
