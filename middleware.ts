import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

import { PASS_THROUGH_PATHS } from './lib/guitar-services-pages';

/** IndexNow key shared across the Suede AI estate; public/<key>.txt holds it. */
export const INDEXNOW_KEY = '4c265a375effa42521f5b88bb3c28501';

/**
 * guitar.services gets its own landing page instead of mirroring the guides
 * site. `/` rewrites to the dedicated page; `/sitemap.xml`, `/robots.txt` and
 * `/llms.txt` rewrite to versions that speak for this host instead of
 * strumly.suedeai.ai's; `/about` and the reference pages listed in
 * lib/guitar-services-pages.ts pass through to their own real routes; and
 * every other path rewrites to a dedicated 404 response so stale or mistyped
 * URLs cannot be mistaken for a migrated guide.
 *
 * The other hosts on this project (guides.guitar.solutions, plus the Vercel
 * deployment aliases) form a retired redirect shell. The URLs that site actually
 * published are listed in next.config.mjs and redirect to their Strumly
 * equivalents, permanently and path-preserving. A request that reaches this
 * file asked for something the site did not have, so it gets a real 404
 * instead of a redirect flattening it onto the guides index, which search
 * engines read as a soft 404.
 *
 * Coupling: next.config.mjs redirects run BEFORE this middleware. The `/`,
 * `/sitemap.xml`, `/robots.txt`, and `/llms.txt` entries there carry a
 * `missing: [guitarServicesHost]` condition so requests on that host fall
 * through to the rewrites below. Removing those conditions silently turns
 * the guitar.services half of this file back into dead code.
 */
export function middleware(request: NextRequest) {
  const host = (request.headers.get('host') ?? '')
    .replace(/^www\./, '')
    .split(':')[0]
    .toLowerCase();

  if (host === 'guitar.services') {
    if (request.nextUrl.pathname === '/email-signup.js') {
      return NextResponse.next();
    }
    if (request.nextUrl.pathname === '/ai-instructions') {
      return NextResponse.rewrite(new URL('/ai-instructions.html', request.url));
    }
    if (request.nextUrl.pathname === '/ai-instructions.html' || request.nextUrl.pathname === '/ai-instructions-sitemap.xml') {
      return NextResponse.next();
    }
    if (request.nextUrl.pathname === '/') {
      return NextResponse.rewrite(new URL('/guitar-services', request.url));
    }
    if (request.nextUrl.pathname === '/sitemap.xml') {
      return NextResponse.rewrite(new URL('/guitar-services-sitemap.xml', request.url));
    }
    if (request.nextUrl.pathname === '/robots.txt') {
      return NextResponse.rewrite(new URL('/guitar-services-robots.txt', request.url));
    }
    if (request.nextUrl.pathname === '/llms.txt') {
      return NextResponse.rewrite(new URL('/guitar-services-llms.txt', request.url));
    }
    if (request.nextUrl.pathname === '/agents.md' || request.nextUrl.pathname === '/AGENTS.md') {
      return NextResponse.rewrite(new URL('/guitar-services-agents.md', request.url));
    }
    if (request.nextUrl.pathname === '/llms-full.txt') {
      return NextResponse.rewrite(new URL('/guitar-services-llms-full.txt', request.url));
    }
    if (request.nextUrl.pathname === `/${INDEXNOW_KEY}.txt`) {
      // The IndexNow key file in public/, served as-is on this host.
      return NextResponse.next();
    }
    if (request.nextUrl.pathname === '/guitar-workbench.webp' || request.nextUrl.pathname === '/guitar-services-social-card.webp') {
      return NextResponse.next();
    }
    if (PASS_THROUGH_PATHS.has(request.nextUrl.pathname)) {
      // Real local routes (app/about/page.tsx and the reference pages): let
      // them through instead of falling into the catch-all 404 below. Exact
      // matches only, so /about/anything still 404s.
      return NextResponse.next();
    }
    if (request.nextUrl.pathname === '/guitar-services-not-found') {
      return NextResponse.next();
    }
    return NextResponse.rewrite(new URL('/guitar-services-not-found', request.url));
  }

  if (request.nextUrl.pathname === '/guides-not-found') {
    return NextResponse.next();
  }
  return NextResponse.rewrite(new URL('/guides-not-found', request.url));
}

// google4b0bcf0a4950299c.html is the Search Console HTML file token
// (public/, added in ae44eb0). Search Console reads it by fetching it, so it
// has to answer 200 on the hosts whose ownership it proves. Excluding it here
// keeps middleware off it on both: no config redirect matches the path, so the
// static file is served directly.
//
// It was reachable for four days. The 2026-07-14 catch-all redirected it away
// on every host, the 2026-07-17 host scoping gave it back to guitar.services,
// and the 2026-07-24 unmatched-path 404 on that host closed it again. Since
// then it answered on neither, which left guides.guitar.solutions with no way
// to prove ownership at all: every path there redirects or hits the 404 route
// handler, and that handler returns a raw Response, so the root layout's
// verification meta tags never render on it.
// The token's alternative escapes its dots and ends with `$`, so it excludes
// that exact path and nothing else. Without the anchor the entry is a prefix:
// /google4b0bcf0a4950299c.html/extra would skip middleware too, and an
// unescaped dot matches any character, so /google4b0bcf0a4950299cXhtml would
// as well. Both would land on Next's own 404 rather than the noindex one this
// file serves.
export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|icon|opengraph-image|google4b0bcf0a4950299c\\.html$).*)',
  ],
};
