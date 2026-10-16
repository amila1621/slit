import { NextRequest, NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';

// Edge-level protection for the admin area. Client-side `useSession` redirects
// are not enough on their own — they still ship admin markup/JS to anonymous
// visitors. This blocks unauthenticated requests before the page renders.
const LOGIN_PATH = '/admin/kirjaudu';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow the login page itself through so users can authenticate.
  if (pathname === LOGIN_PATH || pathname.startsWith(`${LOGIN_PATH}/`)) {
    return NextResponse.next();
  }

  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });

  const role = token?.role;
  const isAuthorized = role === 'ADMIN' || role === 'EDITOR';

  if (!isAuthorized) {
    const loginUrl = new URL(LOGIN_PATH, request.url);
    loginUrl.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
