// lib/jwt.js — compatibility wrapper over lib/admin-auth.js.
// Signed HS256 JWTs only; no hardcoded fallback secret.
import { signAdminToken, verifyAdminToken } from './admin-auth.js';

export async function signToken(payload) {
  return signAdminToken(payload);
}

export async function verifyToken(token) {
  return verifyAdminToken(token);
}

export async function verifyTokenEdge(token) {
  return verifyAdminToken(token);
}

export async function signTokenEdge(payload) {
  return signAdminToken(payload);
}
