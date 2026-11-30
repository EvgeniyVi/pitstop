import { NextRequest, NextResponse } from 'next/server';
import { getSessionCookie } from 'better-auth/cookies';

const PUBLIC_PATHS = ['/login', '/register'];

export async function checkAuth(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const sessionCookie = getSessionCookie(request);
  const isPublicPath = PUBLIC_PATHS.some((path) => pathname.startsWith(path));


  if (!sessionCookie && !isPublicPath) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  if (sessionCookie && isPublicPath) {
    return NextResponse.redirect(new URL('/garage', request.url));
  }

  return null; 
}