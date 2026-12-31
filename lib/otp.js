// lib/otp.js — OTP generation/verification helpers (Node only).
// Codes are stored hashed (HMAC-SHA256 with a server secret), never plain.
import crypto from 'node:crypto';

export const OTP_MAX_ATTEMPTS = 5;

export function generateOtp() {
  return String(crypto.randomInt(100000, 1000000));
}

export function hashOtp(email, otp) {
  const pepper = (process.env.OTP_SECRET || process.env.JWT_SECRET || '').trim();
  return crypto.createHmac('sha256', pepper || 'otp-pepper-missing')
    .update(`${String(email).toLowerCase()}:${String(otp)}`)
    .digest('hex');
}

/**
 * Verify a submitted code against the stored record for an email.
 * Increments attempts on failure and deletes the record when attempts
 * are exhausted or the code has expired.
 * Returns { ok } or { ok:false, error, status }.
 */
export async function verifyOtpRecord(db, email, otp) {
  const col = db.collection('otps');
  const record = await col.findOne({ email });
  if (!record) {
    return { ok: false, status: 400, error: 'Invalid verification code. Please check the code sent to your email and try again.' };
  }
  if (new Date() > new Date(record.expiresAt)) {
    await col.deleteOne({ _id: record._id });
    return { ok: false, status: 400, error: 'Verification code has expired. Please click "Resend Code" to receive a new one.' };
  }
  if ((record.attempts || 0) >= OTP_MAX_ATTEMPTS) {
    await col.deleteOne({ _id: record._id });
    return { ok: false, status: 429, error: 'Too many incorrect attempts. Please request a new verification code.' };
  }
  const expected = Buffer.from(record.otpHash || '', 'hex');
  const actual = Buffer.from(hashOtp(email, otp), 'hex');
  const match = expected.length === actual.length && expected.length > 0
    && crypto.timingSafeEqual(expected, actual);
  if (!match) {
    const attempts = (record.attempts || 0) + 1;
    if (attempts >= OTP_MAX_ATTEMPTS) {
      await col.deleteOne({ _id: record._id });
    } else {
      await col.updateOne({ _id: record._id }, { $set: { attempts } });
    }
    return { ok: false, status: 400, error: 'Invalid verification code. Please check the code sent to your email and try again.' };
  }
  return { ok: true, record };
}
