import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyAdminToken } from "./lib/admin-auth.js";
import { isRouteAllowed } from "./lib/admin-permissions.js";

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Admin: a valid signed JWT is required, and the user's allowedPages
  // must cover the requested admin page.
  const isProtected = pathname.startsWith("/admin") && !pathname.startsWith("/admin/login");
  if (isProtected) {
    const token = request.cookies.get("jwt")?.value;
    const user = token ? await verifyAdminToken(token) : null;
    if (!user) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }
    if (!isRouteAllowed(pathname, user)) {
      const fallback = isRouteAllowed("/admin", user) ? "/admin" : "/admin/login";
      if (pathname !== fallback) {
        return NextResponse.redirect(new URL(fallback, request.url));
      }
    }
  }

  const partnerSession = request.cookies.get("partner_session")?.value;
  const isPartnerProtected = pathname.startsWith("/partner/dashboard");
  if (isPartnerProtected && !partnerSession) {
    return NextResponse.redirect(new URL("/partner/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*", "/partner/dashboard", "/partner/dashboard/:path*"],
};
