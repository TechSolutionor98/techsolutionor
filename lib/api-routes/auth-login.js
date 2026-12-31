import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";
import { logActivity } from "@/lib/activity-logger";
import { ROLE_DEFAULT_PAGES } from "@/lib/admin-permissions";
import {
  signAdminToken,
  isAdminAuthConfigured,
  timingSafeEqualString,
  checkRateLimit,
  getClientAddress,
  rateLimitResponse,
  ADMIN_COOKIE_MAX_AGE,
} from "@/lib/admin-auth";
import { verifyAdminPassword, hashAdminPassword } from "@/lib/admin-password";

function cleanEnv(val) {
  let str = (val || "").trim();
  if ((str.startsWith('"') && str.endsWith('"')) || (str.startsWith("'") && str.endsWith("'"))) {
    str = str.slice(1, -1).trim();
  }
  return str;
}

async function issueSession(user) {
  const token = await signAdminToken(user);
  const response = NextResponse.json({
    user: {
      name: user.name,
      email: user.email,
      role: user.role,
      allowedPages: user.allowedPages,
    },
  });
  response.cookies.set("jwt", token, {
    httpOnly: true,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: ADMIN_COOKIE_MAX_AGE,
  });
  return response;
}

export async function POST(request) {
  try {
    if (!isAdminAuthConfigured()) {
      console.error("Login refused: JWT_SECRET is not configured");
      return NextResponse.json({ error: "Server authentication is not configured" }, { status: 503 });
    }

    const body = await request.json().catch(() => ({}));
    const email = (body.email || "").toString().trim();
    const password = (body.password || "").toString();
    const inputEmail = email.toLowerCase();

    const limit = checkRateLimit(`admin-login:${getClientAddress(request)}:${inputEmail}`, 10, 15 * 60 * 1000);
    if (!limit.allowed) return NextResponse.json({ error: "Too many failed login attempts. Please try again later.", retryAfter: limit.retryAfter }, { status: 429 });

    // Super Admin credentials come ONLY from environment variables.
    const adminEmail = cleanEnv(process.env.ADMIN_EMAIL).toLowerCase();
    const adminPassword = cleanEnv(process.env.ADMIN_PASSWORD);

    if (
      adminEmail && adminPassword &&
      timingSafeEqualString(inputEmail, adminEmail) &&
      timingSafeEqualString(password, adminPassword)
    ) {
      await logActivity(request, 'login', 'Super Admin', {}, { userId: 'super_admin', userName: 'Super Admin' });
      return issueSession({
        userId: 'super_admin',
        name: "Super Admin",
        email: adminEmail,
        role: "super_admin",
        allowedPages: ["*"],
      });
    }

    // Database users (cms_users), scrypt hashes with legacy SHA-256
    // verified once and upgraded on successful login.
    const db = await getDb();
    const user = await db.collection("cms_users").findOne({
      email: { $regex: new RegExp(`^${inputEmail.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i') }
    });

    if (user && user.status === "active") {
      const { ok, needsRehash } = await verifyAdminPassword(password, user.passwordHash);
      if (ok) {
        if (needsRehash) {
          await db.collection("cms_users").updateOne(
            { _id: user._id },
            { $set: { passwordHash: await hashAdminPassword(password), updatedAt: new Date().toISOString() } }
          ).catch(() => {});
        }
        const allowedPages = Array.isArray(user.allowedPages) && user.allowedPages.length > 0
          ? user.allowedPages
          : (ROLE_DEFAULT_PAGES[user.role] || []);
        await logActivity(request, 'login', user.name, {}, { userId: user._id.toString(), userName: user.name });
        return issueSession({
          userId: user._id.toString(),
          name: user.name,
          email: user.email,
          role: user.role,
          allowedPages,
        });
      }
    }

    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

