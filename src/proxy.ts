import { NextResponse, type NextRequest } from "next/server";
import { accessCookie, refreshCookie } from "@/features/auth/cookie-names";
import { safeDestination, sessionLink } from "@/features/auth/destination";

export function proxy(request: NextRequest) {
  if (request.method !== "GET" || request.cookies.has(accessCookie)) return NextResponse.next();
  const { pathname, searchParams } = request.nextUrl;
  // Next.js uses its own query parameter for React Server Component requests.
  const search = new URLSearchParams(searchParams);
  search.delete("_rsc");
  const suffix = search.toString();
  const destination = safeDestination(pathname + (suffix ? "?" + suffix : "")) ?? "/my-listings";
  const target = request.cookies.has(refreshCookie) ? "/session/refresh" : "/login";
  const response = NextResponse.redirect(new URL(sessionLink(target, destination), request.url));
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export const config = {
  matcher: ["/dashboard", "/profile/:path*", "/my-listings/:path*", "/messages/:path*", "/expenses/:path*",
    "/settings", "/experiences", "/favorites", "/notifications", "/admin/reviews", "/admin/verifications"],
};
