import { auth } from './auth';
import { NextResponse } from 'next/server';

export default auth((req) => {
  const { nextUrl } = req;
  const isLoggedIn = !!req.auth;

  // Check if user is trying to access dashboard
  if (nextUrl.pathname.startsWith('/dashboard')) {
    if (!isLoggedIn) {
      // Redirect to login if not authenticated
      return NextResponse.redirect(new URL('/login', nextUrl));
    }
  }

  // If logged in and trying to access login page, redirect to dashboard
  if (isLoggedIn && nextUrl.pathname === '/login') {
    return NextResponse.redirect(new URL('/dashboard', nextUrl));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
  runtime: 'nodejs',
};