// lib/admin-password.js — Node-only password hashing for CMS admin users.
// scrypt (same format as lib/partner-auth.js). Legacy SHA-256 hashes are
// verified once and flagged for rehash on successful login.
import crypto from 'node:crypto';

const SCRYPT_OPTIONS = { N: 16384, r: 8, p: 1, maxmem: 32 * 1024 * 1024 };
const LEGACY_SALT = 'cms_salt_2024';

function scrypt(password, salt, options = SCRYPT_OPTIONS) {
  return new Promise((resolve, reject) => {
    crypto.scrypt(password, salt, 64, options, (error, derivedKey) => {
      if (error) reject(error);
      else resolve(derivedKey.toString('hex'));
    });
  });
}

export async function hashAdminPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = await scrypt(String(password), salt);
  return `scrypt$N=${SCRYPT_OPTIONS.N},r=${SCRYPT_OPTIONS.r},p=${SCRYPT_OPTIONS.p}$${salt}$${derived}`;
}

function legacyHash(password) {
  return crypto.createHash('sha256').update(String(password) + LEGACY_SALT).digest('hex');
}

export function isLegacyHash(encoded) {
  return typeof encoded === 'string' && /^[a-f0-9]{64}$/.test(encoded);
}

/** Returns { ok, needsRehash }. */
export async function verifyAdminPassword(password, encoded) {
  if (typeof password !== 'string' || typeof encoded !== 'string' || !encoded) {
    return { ok: false, needsRehash: false };
  }
  const match = /^scrypt\$N=(\d+),r=(\d+),p=(\d+)\$([a-f0-9]{32})\$([a-f0-9]{128})$/.exec(encoded);
  if (match) {
    const [, n, r, p, salt, expectedHex] = match;
    try {
      const derivedHex = await scrypt(password, salt, {
        N: Number(n), r: Number(r), p: Number(p), maxmem: 32 * 1024 * 1024,
      });
      const expected = Buffer.from(expectedHex, 'hex');
      const actual = Buffer.from(derivedHex, 'hex');
      const ok = expected.length === actual.length && crypto.timingSafeEqual(expected, actual);
      return { ok, needsRehash: false };
    } catch {
      return { ok: false, needsRehash: false };
    }
  }
  if (isLegacyHash(encoded)) {
    const actual = Buffer.from(legacyHash(password), 'hex');
    const expected = Buffer.from(encoded, 'hex');
    const ok = actual.length === expected.length && crypto.timingSafeEqual(actual, expected);
    return { ok, needsRehash: ok };
  }
  return { ok: false, needsRehash: false };
}
