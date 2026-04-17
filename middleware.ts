import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const protectedRoutes = ["/dashboard", "/timer", "/reports"];

export function middleware(request: NextRequest) {
  if (!protectedRoutes.some((route) => request.nextUrl.pathname.startsWith(route))) {
    return NextResponse.next();
  }

  const hasAccess = request.cookies.get("whth_paid")?.value === "1";

  if (!hasAccess) {
    const redirectUrl = new URL("/", request.url);
    redirectUrl.searchParams.set("paywall", "1");
    return NextResponse.redirect(redirectUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/timer/:path*", "/reports/:path*"],
};
