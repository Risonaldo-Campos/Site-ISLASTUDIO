import createMiddleware from 'next-intl/middleware';
import type { NextRequest } from 'next/server';
import { routing } from './navigation';

const intlMiddleware = createMiddleware(routing);

export function proxy(request: NextRequest) {
  return intlMiddleware(request);
}

export const config = {
  matcher: [
    '/',
    // Match all pathnames except for
    // - /api
    // - /_next
    // - /_vercel
    // - all files in the public folder (e.g. favicon.ico)
    '/((?!api|_next|_vercel|.*\\..*).*)',
    // Match all pathnames within [locale]
    '/(pt|en)/:path*'
  ]
};
