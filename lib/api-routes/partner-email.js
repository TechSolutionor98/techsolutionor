import { createHash, createHmac, randomBytes, randomInt } from 'node:crypto';
import { ObjectId } from 'mongodb';
import { NextResponse } from 'next/server';
import { getDb } from '@/lib/mongodb';
import { sendEmail } from '@/lib/mailer';
import { isWorkEmail } from '@/lib/partner-profile';

const COOLDOWN = 30;
const MAX_ATTEMPTS = 5;
const COLLECTION = 'partner_email_verifications';

function reply(data, status = 200) {
  return NextResponse.json(data, { status, headers: { 'Cache-Control': 'no-store' } });
}

function codeHash(email, code) {
  return createHmac('sha256', process.env.JWT_SECRET).update(`partner-email:${email}:${code}`).digest('hex');
}

function tokenHash(token) {
  return createHash('sha256').update(token).digest('hex');
}

async function sendCode(records, email) {
  const code = String(randomInt(100000, 1000000));
  const now = Date.now();
  const challenge = {
    hash: codeHash(email, code),
    attempts: 0,
    resendAt: new Date(now + COOLDOWN * 1000),
    expiresAt: new Date(now + 10 * 60_000),
  };
  try {
    // The unique email key also guards against simultaneous resend requests.
    await records.updateOne(
      { _id: email, resendAt: { $lte: new Date(now) } },
      { $set: challenge },
      { upsert: true },
    );
  } catch (err) {
    if (err.code !== 11000) throw err;
    const current = await records.findOne({ _id: email }, { projection: { resendAt: 1 } });
    const retryAfter = Math.max(1, Math.ceil(((current?.resendAt?.getTime() || now) - now) / 1000));
    return reply({ error: 'A code was recently requested. Check your inbox or wait to resend.', retryAfter }, 429);
  }

  try {
    const sent = await sendEmail({
      to: email,
      subject: 'Verify your email for Tech Solutionor Agent Partnership',
      text: `Your Tech Solutionor partnership verification code is ${code}. It expires in 10 minutes. Do not share it. If you did not request it, ignore this email.`,
      html: `<div style="max-width:500px;margin:auto;font:16px/1.6 Arial,sans-serif;color:#172334">
        <h2 style="color:#247B2A">Tech Solutionor</h2>
        <p>Enter this code on your partnership application to verify your work email.</p>
        <div style="padding:16px;background:#f0f8f1;font-size:30px;font-weight:bold;letter-spacing:8px;text-align:center">${code}</div>
        <p>This code expires in 10 minutes. Do not share it with anyone.</p>
        <p>If you did not request this code, you can ignore this email.</p>
      </div>`,
    });
    if (!sent.success) throw new Error('Mail unavailable');
  } catch {
    await records.deleteOne({ _id: email, hash: challenge.hash });
    return reply({ error: 'We could not send the code. Check your work email and try again.' }, 503);
  }
  return reply({ ok: true, retryAfter: COOLDOWN });
}

async function verifyCode(records, email, code) {
  if (typeof code !== 'string' || !/^\d{6}$/.test(code)) {
    return reply({ error: 'Enter the six digits from your email.' }, 400);
  }
  const now = new Date();
  const challenge = await records.findOneAndUpdate(
    { _id: email, expiresAt: { $gt: now }, attempts: { $lt: MAX_ATTEMPTS }, hash: { $exists: true } },
    { $inc: { attempts: 1 } },
    { returnDocument: 'after' },
  );
  if (!challenge) return reply({ error: 'This code is no longer valid. Request a new code.' }, 400);
  if (challenge.hash !== codeHash(email, code)) {
    return reply({ error: challenge.attempts >= MAX_ATTEMPTS
      ? 'Too many incorrect attempts. Request a new code.'
      : 'Incorrect code. Check the latest email and try again.' }, 400);
  }

  // Only one request can exchange a code for a submission token.
  const consumed = await records.updateOne(
    { _id: email, hash: challenge.hash, resendAt: challenge.resendAt },
    { $unset: { hash: '' } },
  );
  if (!consumed.modifiedCount) return reply({ error: 'This code has already been replaced or used.' }, 400);
  const token = randomBytes(32).toString('hex');
  await records.insertOne({
    _id: tokenHash(token), email, applicationId: new ObjectId(),
    verifiedAt: now, expiresAt: new Date(now.getTime() + 60 * 60_000),
  });
  return reply({ ok: true, token });
}

export async function getPartnerVerification(db, email, token) {
  if (typeof token !== 'string' || !/^[a-f0-9]{64}$/.test(token)) return null;
  return db.collection(COLLECTION).findOne({
    _id: tokenHash(token), email, expiresAt: { $gt: new Date() },
  });
}

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
  if (!isWorkEmail(email)) return reply({ error: 'Enter a valid work email.' }, 400);
  if (!process.env.JWT_SECRET) return reply({ error: 'Email verification is unavailable.' }, 503);
  try {
    const records = (await getDb()).collection(COLLECTION);
    if (body.action === 'send') return await sendCode(records, email);
    if (body.action === 'verify') return await verifyCode(records, email, body.code);
    return reply({ error: 'Choose send or verify.' }, 400);
  } catch (err) {
    console.error('Partner email verification failed', err.name, err.code);
    return reply({ error: 'Email verification is temporarily unavailable. Try again shortly.' }, 503);
  }
}
