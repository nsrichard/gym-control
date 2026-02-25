// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const authCookie = request.cookies.get("auth_user");
  const url = request.nextUrl;
  const pathname = url.pathname;

  const isLoggedIn = !!authCookie;
  const isLoginRoute = pathname === "/login";
  const isAdminRoute = pathname.startsWith("/admin");

  // 🔁 Redirige de /login a /admin si ya está logueado
  if (isLoginRoute && isLoggedIn) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  // 🔒 Redirige de /admin a /login si NO está logueado
  if (isAdminRoute && !isLoggedIn) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/login", "/admin/:path*"],
};
