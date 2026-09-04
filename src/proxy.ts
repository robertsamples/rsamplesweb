import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * The antiSMASH tool's page submits to a relative `api/table`, so it only
 * resolves correctly when the page is served from a trailing-slash URL.
 * `skipTrailingSlashRedirect` in next.config.ts turns off Next's built-in
 * normalisation (which would strip that slash); this adds it back for the one
 * path that needs it.
 *
 * A `redirects()` entry cannot do this: its source matches the slashed and
 * unslashed forms alike, so it redirects the target to itself.
 */
export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname !== "/antismashtableconverter") {
    return NextResponse.next();
  }

  // Deliberately a plain URL, not request.nextUrl.clone(): NextURL
  // re-normalises its pathname and strips the trailing slash straight back off,
  // which redirects this path to itself.
  const url = new URL(request.url);
  url.pathname = "/antismashtableconverter/";
  return NextResponse.redirect(url, 308);
}

export const config = {
  matcher: "/antismashtableconverter",
};
