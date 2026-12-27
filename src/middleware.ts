import { NextRequest, NextResponse } from 'next/server';
import { SESSION_COOKIE, verifySessionToken } from './lib/auth';

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';

function stripBasePath(pathname: string) {
  if (BASE_PATH && pathname.startsWith(BASE_PATH)) {
    return pathname.slice(BASE_PATH.length) || '/';
  }
  return pathname;
}

export async function middleware(req: NextRequest) {
  const pathname = stripBasePath(req.nextUrl.pathname);

  if (
    pathname.startsWith('/_next') ||
    pathname === '/favicon.ico' ||
    /\.(svg|png|jpg|jpeg|gif|webp|ico|css|js|map)$/.test(pathname)
  ) {
    return NextResponse.next();
  }

  const isPublic =
    pathname === '/login' ||
    pathname.startsWith('/login/') ||
    pathname === '/api/auth/login' ||
    pathname === '/api/auth/logout';

  if (isPublic) return NextResponse.next();

  const token = req.cookies.get(SESSION_COOKIE)?.value;
  const session = await verifySessionToken(token);

  if (!session) {
    if (pathname.startsWith('/api/')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const loginUrl = new URL(`${BASE_PATH}/login`, req.url);
    const cb = `${pathname}${req.nextUrl.search}`;
    loginUrl.searchParams.set('callbackUrl', cb === '/login' ? '/' : cb);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
