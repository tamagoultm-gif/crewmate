import NextAuth from "next-auth";
import { NextResponse } from "next/server";
import { authConfig } from "@/lib/auth.config";

// Edge-safe auth instance (no Prisma / bcrypt) for route protection.
const { auth } = NextAuth(authConfig);

/**
 * Protects:
 *  - /admin      → ADMIN (or EDITOR) only; others bounced to login/dashboard.
 *  - /dashboard  → any logged-in creator; otherwise to /login.
 */
export default auth((req) => {
  const { pathname } = req.nextUrl;
  const origin = req.nextUrl.origin;
  const session = req.auth;
  const isLoggedIn = !!session;
  const role = (session?.user as { role?: string } | undefined)?.role;

  // ---- Admin area ----
  if (pathname.startsWith("/admin")) {
    const isLogin = pathname === "/admin/login";
    if (isLogin) {
      if (isLoggedIn && role === "ADMIN") return NextResponse.redirect(new URL("/admin", origin));
      return NextResponse.next();
    }
    if (!isLoggedIn) {
      const url = new URL("/admin/login", origin);
      url.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(url);
    }
    // Logged in but not an admin → send creators to their studio.
    if (role !== "ADMIN" && role !== "EDITOR") {
      return NextResponse.redirect(new URL("/dashboard", origin));
    }
    return NextResponse.next();
  }

  // ---- Creator dashboard ----
  if (pathname.startsWith("/dashboard")) {
    if (!isLoggedIn) {
      const url = new URL("/login", origin);
      url.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(url);
    }
    return NextResponse.next();
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/admin/:path*", "/dashboard/:path*"],
};
