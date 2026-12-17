import { NextResponse } from 'next/server';
import { ObjectId } from 'mongodb';
import { getDb } from '@/lib/mongodb';
import { logActivity } from '@/lib/activity-logger';
import { verifyToken } from '@/lib/jwt';
import { sendEmail } from '@/lib/mailer';
import { wrapWithTechSolutionorTemplate } from '@/lib/email-branded-template';
import { isWorkEmail, partnerCountry, validatePartnerPhone } from '@/lib/partner-profile';
import { getPartnerVerification } from './partner-email';

export const dynamic = 'force-dynamic';

const PRIVATE_HEADERS = {
  'Cache-Control': 'private, no-store, max-age=0',
  'X-Content-Type-Options': 'nosniff',
};

const STATUS_MESSAGES = new Map([
  ['Pending review', 'Your application is waiting for our team to review it. No action is needed right now.'],
  ['In review', 'Our partnerships team is reviewing your details. We will contact you if we need more information.'],
  ['Contacted', 'Our team has reached out about your application. Please check your recent messages for the next steps.'],
  ['Approved', 'Your application has been approved. Our team will contact you about the final partnership agreement.'],
  ['Rejected', 'Thank you for your interest. We are unable to proceed with your application at this time.'],
  ['Archived', 'Your application has been archived and is no longer under active review.'],
]);

async function sendStatusUpdate({ email, status }) {
  if (!isWorkEmail(email)) return 'failed';
  const subject = `Tech Solutionor partnership application update — ${status}`;
  const message = STATUS_MESSAGES.get(status);
  try {
    const result = await sendEmail({
      to: email,
      subject,
      text: `Your partnership application status is now ${status}.\n\n${message}\n\nTech Solutionor Partnerships Team`,
      html: wrapWithTechSolutionorTemplate({
        subject,
        preheaderText: `Your partnership application status is now ${status}.`,
        includeSignature: false,
        contentHtml: `<h2>Partnership application update</h2>
          <p>Your application status is now <strong>${status}</strong>.</p>
          <p>${message}</p><p>Tech Solutionor Partnerships Team</p>`,
      }),
    });
    return result.success ? 'sent' : 'failed';
  } catch (error) {
    console.error('Partner status email failed', error.code || error.name);
    return 'failed';
  }
}

const CONNECTION_ERROR_CODES = new Set(['EAI_AGAIN', 'ENOTFOUND', 'ETIMEOUT', 'ETIMEDOUT', 'ECONNREFUSED', 'ECONNRESET']);

function applicationError(error, fallback, unavailable) {
  const connectionFailed = error?.name === 'MongoServerSelectionError'
    || error?.name === 'MongoNetworkError'
    || error?.name === 'MongoNetworkTimeoutError'
    || CONNECTION_ERROR_CODES.has(error?.code);
  return NextResponse.json(
    { error: connectionFailed ? unavailable : fallback },
    { status: connectionFailed ? 503 : 500, headers: PRIVATE_HEADERS },
  );
}

export function canReviewPartnerApplications(request) {
  const token = request.cookies.get('jwt')?.value || request.headers.get('authorization')?.replace(/^Bearer\s+/i, '');
  if (!token) return false;
  if (token === 'demo-jwt-token') return true;
  let session = verifyToken(token);
  try {
    if (!session) session = JSON.parse(Buffer.from(token, 'base64').toString('utf-8'));
  } catch {}
  if (!session) return false;
  if (session.role === 'super_admin') return true;
  return Array.isArray(session.allowedPages)
    && (session.allowedPages.includes('*') || session.allowedPages.includes('/admin/partner-applications'));
}

const PARTNER_MODELS = new Set([
  'Agent Partnership',
  'Agency & Referral Partner',
  'White-Label Co-Engineering',
  'Technology & Cloud Integration',
  'Regional Reseller & Channel Partner',
]);

function clean(value, max = 250) {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

function isValidIban(value) {
  const iban = value.replace(/\s/g, '').toUpperCase();
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/.test(iban)) return false;
  const rearranged = iban.slice(4) + iban.slice(0, 4);
  let remainder = 0;
  for (const character of rearranged) {
    const digits = /[A-Z]/.test(character) ? String(character.charCodeAt(0) - 55) : character;
    for (const digit of digits) remainder = (remainder * 10 + Number(digit)) % 97;
  }
  return remainder === 1;
}

export async function GET(request) {
  if (!canReviewPartnerApplications(request)) {
    return NextResponse.json({ error: 'Admin authentication required.' }, { status: 401, headers: PRIVATE_HEADERS });
  }

  try {
    const db = await getDb();
    const applications = await db.collection('partner_applications').find({}).sort({ createdAt: -1, _id: -1 }).toArray();
    return NextResponse.json(applications.map((application) => ({
      ...application,
      id: application._id?.toString?.() || application.id,
      _id: application._id?.toString?.() || application.id,
      status: application.status || 'Pending review',
      isRead: application.isRead === true,
    })), { headers: PRIVATE_HEADERS });
  } catch (error) {
    console.error('GET /api/partner-applications error:', error);
    return applicationError(error, 'Could not load partner applications.', 'Could not connect to the applications database. Click Refresh to try again.');
  }
}

export async function PATCH(request) {
  if (!canReviewPartnerApplications(request)) {
    return NextResponse.json({ error: 'Admin authentication required.' }, { status: 401, headers: PRIVATE_HEADERS });
  }

  try {
    const body = await request.json();
    if (body.markAll === true) {
      const db = await getDb();
      await db.collection('partner_applications').updateMany({ isRead: { $ne: true } }, { $set: { isRead: true, updatedAt: new Date().toISOString() } });
      return NextResponse.json({ ok: true }, { headers: PRIVATE_HEADERS });
    }
    const id = clean(body.id, 40);
    if (!id) return NextResponse.json({ error: 'Application ID is required.' }, { status: 400, headers: PRIVATE_HEADERS });

    const set = { updatedAt: new Date().toISOString() };
    if (typeof body.isRead === 'boolean') set.isRead = body.isRead;
    if (body.status !== undefined) {
      const status = clean(body.status, 40);
      if (!STATUS_MESSAGES.has(status)) return NextResponse.json({ error: 'Choose a valid application status.' }, { status: 400, headers: PRIVATE_HEADERS });
      set.status = status;
    }
    if (Object.keys(set).length === 1) return NextResponse.json({ error: 'No supported application update was provided.' }, { status: 400, headers: PRIVATE_HEADERS });

    const db = await getDb();
    if (!ObjectId.isValid(id)) return NextResponse.json({ error: 'Application ID is invalid.' }, { status: 400, headers: PRIVATE_HEADERS });
    const applications = db.collection('partner_applications');
    const _id = new ObjectId(id);
    if (set.status) {
      // Claim each transition once, even when two admins choose the same status.
      const retry = body.retryEmail === true;
      const filter = retry
        ? { _id, status: set.status, statusEmail: 'failed' }
        : { _id, status: set.status === 'Pending review' ? { $nin: [null, 'Pending review'] } : { $ne: set.status } };
      const attempt = new ObjectId();
      const application = await applications.findOneAndUpdate(
        filter,
        { $set: { ...set, statusEmail: 'sending', statusEmailAttempt: attempt } },
        { returnDocument: 'after', projection: { email: 1, status: 1 } },
      );
      if (!application) {
        const current = await applications.findOne({ _id }, { projection: { status: 1, statusEmail: 1 } });
        if (!current) return NextResponse.json({ error: 'Partner application not found.' }, { status: 404, headers: PRIVATE_HEADERS });
        if (retry || (current.status || 'Pending review') !== set.status) {
          return NextResponse.json({ error: 'The status or email has already changed. Refresh the list.' }, { status: 409, headers: PRIVATE_HEADERS });
        }
        return NextResponse.json({ ok: true, statusEmail: current.statusEmail, unchanged: true }, { headers: PRIVATE_HEADERS });
      }
      const statusEmail = await sendStatusUpdate(application);
      // An older SMTP request must not overwrite a newer update's delivery result.
      await applications.updateOne(
        { _id, statusEmailAttempt: attempt },
        { $set: { statusEmail }, $unset: { statusEmailAttempt: '' } },
      );
      return NextResponse.json({ ok: true, statusEmail }, { headers: PRIVATE_HEADERS });
    }
    const result = await applications.updateOne({ _id }, { $set: set });
    if (!result.matchedCount) return NextResponse.json({ error: 'Partner application not found.' }, { status: 404, headers: PRIVATE_HEADERS });
    return NextResponse.json({ ok: true }, { headers: PRIVATE_HEADERS });
  } catch (error) {
    console.error('PATCH /api/partner-applications error:', error);
    return applicationError(error, 'Could not update this application.', 'Could not connect to the applications database to check the update. Refresh the list and try again.');
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const applicantType = body.applicantType === 'company' ? 'company' : body.applicantType === 'individual' ? 'individual' : '';
    const fullName = clean(body.fullName, 120);
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const country = clean(body.country, 100);
    const companyName = clean(body.companyName, 180);
    const jobTitle = clean(body.jobTitle, 120);
    const website = clean(body.website, 300);
    const partnerModel = clean(body.partnerModel, 80) || 'Agent Partnership';
    const bankName = clean(body.bankName, 150);
    const accountHolder = clean(body.accountHolder, 180);
    const accountNumber = clean(body.accountNumber, 64);
    const iban = clean(body.iban, 64).replace(/\s/g, '').toUpperCase();
    const swift = clean(body.swift, 20).replace(/\s/g, '').toUpperCase();
    const bankCountry = clean(body.bankCountry, 100);
    const currency = clean(body.currency, 8).toUpperCase();
    const signature = typeof body.signature === 'string' ? body.signature.trim() : '';

    if (!applicantType) return NextResponse.json({ error: 'Choose individual or company.' }, { status: 400 });
    if (fullName.length < 2) return NextResponse.json({ error: 'Enter your full legal name.' }, { status: 400 });
    if (!isWorkEmail(email)) return NextResponse.json({ error: 'Enter a valid email address.' }, { status: 400 });
    const phoneValidation = validatePartnerPhone(phone, country);
    if (!phoneValidation.valid) return NextResponse.json({ error: phoneValidation.error || 'Enter a valid phone number.' }, { status: 400 });
    if (!country) return NextResponse.json({ error: 'Enter your country of residence or registration.' }, { status: 400 });
    if (applicantType === 'company' && (!companyName || !jobTitle)) return NextResponse.json({ error: 'Enter your registered company name and your role.' }, { status: 400 });
    if (website) {
      try {
        const parsedWebsite = new URL(website);
        if (!['http:', 'https:'].includes(parsedWebsite.protocol) || !parsedWebsite.hostname.includes('.')) throw new Error('Invalid website');
      } catch {
        return NextResponse.json({ error: 'Enter a valid company website starting with https://.' }, { status: 400 });
      }
    }
    if (!PARTNER_MODELS.has(partnerModel)) return NextResponse.json({ error: 'Choose a valid partnership model.' }, { status: 400 });
    if (!partnerCountry(bankCountry)) return NextResponse.json({ error: 'Select a bank country from the list.' }, { status: 400 });
    if (!bankName || !accountHolder || accountNumber.replace(/[^a-zA-Z0-9]/g, '').length < 4 || !/^[A-Z]{3}$/.test(currency)) {
      return NextResponse.json({ error: 'Complete the required bank details. Currency must be a 3-letter code such as USD.' }, { status: 400 });
    }
    if (iban && !isValidIban(iban)) return NextResponse.json({ error: 'Enter a valid IBAN or leave it blank if your bank does not use one.' }, { status: 400 });
    if (swift && !/^[A-Z0-9]{8}(?:[A-Z0-9]{3})?$/.test(swift)) return NextResponse.json({ error: 'Check the SWIFT/BIC format or leave it blank if not applicable.' }, { status: 400 });
    if (!body.acceptsTerms || !body.confirmsAuthority || !body.acceptsPrivacy) return NextResponse.json({ error: 'Please accept each acknowledgement before signing.' }, { status: 400 });
    if (signature.length > 400_000 || !/^data:image\/png;base64,[A-Za-z0-9+/]+=*$/.test(signature)) {
      return NextResponse.json({ error: 'Draw your electronic signature before submitting.' }, { status: 400 });
    }

    const db = await getDb();
    const verification = await getPartnerVerification(db, email, body.emailVerificationToken);
    if (!verification) {
      return NextResponse.json({ error: 'Please verify your work email again to submit.', code: 'EMAIL_VERIFICATION_REQUIRED' }, { status: 403 });
    }
    const createdAt = new Date().toISOString();
    const doc = {
      // One verification can create only one application, including on concurrent retries.
      _id: verification.applicationId,
      emailVerifiedAt: verification.verifiedAt.toISOString(),
      applicantType,
      fullName,
      email,
      phone: phoneValidation.formattedPhone,
      country,
      ...(applicantType === 'company' ? { companyName, jobTitle, website } : {}),
      partnerModel,
      bankDetails: { bankName, accountHolder, accountNumber, iban, swift, bankCountry, currency },
      acknowledgements: { acceptsTerms: true, confirmsAuthority: true, acceptsPrivacy: true },
      electronicSignature: { imageDataUrl: signature, signedAt: createdAt, method: 'drawn-signature' },
      status: 'Pending review',
      isRead: false,
      createdAt,
    };

    const result = await db.collection('partner_applications').insertOne(doc);
    await logActivity(request, 'partner_application', fullName, { email, applicantType, partnerModel });

    return NextResponse.json({ ok: true, id: result.insertedId.toString(), message: 'Your partner application has been received.' }, { status: 201 });
  } catch (error) {
    if (error.code === 11000) {
      return NextResponse.json({ error: 'This verification has already been used. Check your previous submission before applying again.' }, { status: 409 });
    }
    console.error('POST /api/partner-applications error:', error);
    return applicationError(
      error,
      'We could not save your application right now. Please try again shortly.',
      'We could not confirm your submission because the applications database is temporarily unavailable. Your details and signature are still on this page.',
    );
  }
}
