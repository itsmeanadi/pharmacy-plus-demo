import { NextResponse, type NextRequest } from "next/server";

const DEMO_ADMIN_COOKIE = "pharmacy_plus_demo_admin";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    const hasDemoCookie = Boolean(request.cookies.get(DEMO_ADMIN_COOKIE)?.value);
    const hasSupabaseCookie = request.cookies
      .getAll()
      .some((c) => c.name.startsWith("sb-") && c.name.endsWith("-auth-token"));

    if (!hasDemoCookie && !hasSupabaseCookie) {
      const loginUrl = new URL("/admin/login", request.url);
      loginUrl.searchParams.set("next", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
