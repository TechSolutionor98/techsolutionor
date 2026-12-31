import { NextResponse } from 'next/server';
import { getDb } from '@/lib/mongodb';
import { verifyOtpRecord } from '@/lib/otp';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': process.env.NEXT_PUBLIC_ADMIN_ORIGIN || process.env.NEXT_PUBLIC_SITE_URL || 'null',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function POST(request) {
  try {
    const body = await request.json();
    const email = (body.email || '').toString().trim().toLowerCase();
    const otp = (body.otp || '').toString().trim();

    if (!email || !otp) {
      return NextResponse.json({ error: 'Email and verification code are required.' }, { status: 400, headers: CORS_HEADERS });
    }

    const db = await getDb();
    const result = await verifyOtpRecord(db, email, otp);
    if (!result.ok) {
      return NextResponse.json({ error: result.error }, { status: result.status, headers: CORS_HEADERS });
    }
    await db.collection('otps').updateOne(
      { _id: result.record._id },
      { $set: { verified: true, verifiedAt: new Date() } }
    );

    return NextResponse.json({ ok: true, message: 'OTP verified successfully' }, { headers: CORS_HEADERS });
  } catch (err) {
    console.error('Verify OTP error:', err);
    return NextResponse.json({ error: 'Failed to verify code. Please try again.' }, { status: 500, headers: CORS_HEADERS });
  }
}
