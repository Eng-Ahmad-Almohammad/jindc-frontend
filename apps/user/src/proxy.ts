import { NextRequest, NextResponse } from "next/server";

const LANG_COOKIE_KEY = "lang";
const SUPPORTED_LANGS = ["ar", "en"] as const;

/**
 * Returns the lang to prepend when the route has no lang segment.
 * Reads from "lang" cookie; falls back to "ar" if missing or invalid.
 */
function getLangFromCookie(request: NextRequest): "ar" | "en" {
  const value = request.cookies.get(LANG_COOKIE_KEY)?.value;
  if (
    value &&
    SUPPORTED_LANGS.includes(value as (typeof SUPPORTED_LANGS)[number])
  ) {
    return value as "ar" | "en";
  }
  return "ar";
}

/**
 * Checks whether the pathname starts with a supported lang segment.
 */
function hasLangSegment(pathname: string): boolean {
  const first = pathname.split("/")[1];
  return first === "ar" || first === "en";
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (hasLangSegment(pathname)) {
    return NextResponse.next();
  }

  const lang = getLangFromCookie(request);
  const newPath = pathname === "/" ? `/${lang}` : `/${lang}${pathname}`;
  const newUrl = new URL(newPath, request.url);
  newUrl.search = request.nextUrl.search;
  return NextResponse.redirect(newUrl);
}

// Skip middleware for static files
export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|images|icons|sitemap.xml|sitemap|sitemap-0.xml|robots|favicon.ico).*)",
  ],
};
