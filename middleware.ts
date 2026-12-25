if (typeof self === "undefined") {
  (globalThis as any).self = globalThis;
}

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const token = request.cookies.get("jwt")?.value;
  const partnerSession = request.cookies.get("partner_session")?.value;

  // Admin Authentication Protection
  const isProtected = pathname.startsWith("/admin") && !pathname.startsWith("/admin/login");
  if (isProtected && !token) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  const isPartnerProtected = pathname.startsWith("/partner/dashboard");
  if (isPartnerProtected && !partnerSession) {
    return NextResponse.redirect(new URL("/partner/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*", "/partner/dashboard", "/partner/dashboard/:path*"],
};
