
const STATIC_EXT = /\.(?:json|webmanifest|ico|png|jpg|jpeg|webp|svg|gif|css|js|mjs|wasm|map|txt|xml|woff|woff2)$/i;
const PUBLIC_PREFIXES = ["/login", "/_next", "/api/", "/data/", "/vendor/", "/maplibre/", "/favicon", "/android-chrome", "/site.webmanifest", "/places.json"];
function isPublicPath(pathname: string) {
  return PUBLIC_PREFIXES.some(p => pathname.startsWith(p)) || pathname.includes("/maplibre/") || STATIC_EXT.test(pathname);
}

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (isPublicPath(pathname) || pathname.startsWith("/login") || pathname.startsWith("/_next") || pathname.includes("/maplibre/") || pathname.endsWith("/tigranpanel.png")) {
    return NextResponse.next();
  }
  const key = req.cookies.get("tigran_key")?.value;
  if (!key) {
    return NextResponse.redirect(new URL("/tigranpanelwebcam/login", req.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next|favicon.ico).*)"],
};
