import { NextRequest, NextResponse } from 'next/server';
import { checkAuth } from './app/(auth)/sessionMiddleware';

export async function middleware(request: NextRequest) {
  const authResponse = await checkAuth(request);
  if (authResponse) {
    return authResponse;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api/auth|_next/static|_next/image|favicon.ico).*)'],
};
