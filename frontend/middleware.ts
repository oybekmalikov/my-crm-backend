import { NextRequest, NextResponse } from 'next/server';

const protectedRoutes = [
  '/admin',
  '/teacher',
  '/student',
  '/parent',
  '/manager',
  '/dashboard',
  '/branches',
  '/finance',
  '/groups',
  '/leads',
  '/marketing',
  '/schedule',
  '/settings',
  '/staff',
  '/students',
];

const roleRoutes: Record<string, string> = {
  SUPERADMIN: '/admin',
  ADMIN: '/admin',
  STAFF: '/admin',
  TEACHER: '/teacher',
  STUDENT: '/student',
  PARENT: '/parent',
};

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Check if route is protected
  const isProtectedRoute = protectedRoutes.some((route) =>
    pathname === route || pathname.startsWith(`${route}/`)
  );
  
  // Get token and role from cookies
  const token = request.cookies.get('accessToken')?.value;
  const role = request.cookies.get('role')?.value?.toUpperCase();

  // If protected route and no token, redirect to sign-in
  if (isProtectedRoute && !token) {
    const signInUrl = new URL('/sign-in', request.url);
    return NextResponse.redirect(signInUrl);
  }

  // If on sign-in page and already authenticated, redirect to appropriate role dashboard
  if (pathname === '/sign-in' && token) {
    const targetUrl = (role && roleRoutes[role]) || '/dashboard';
    return NextResponse.redirect(new URL(targetUrl, request.url));
  }

  // Role-based route guard
  if (token && role) {
    if (pathname.startsWith('/admin') && !['SUPERADMIN', 'ADMIN', 'STAFF'].includes(role)) {
      const targetUrl = roleRoutes[role] || '/dashboard';
      return NextResponse.redirect(new URL(targetUrl, request.url));
    }
    if (pathname.startsWith('/teacher') && role !== 'TEACHER' && !['SUPERADMIN', 'ADMIN'].includes(role)) {
      const targetUrl = roleRoutes[role] || '/dashboard';
      return NextResponse.redirect(new URL(targetUrl, request.url));
    }
    if (pathname.startsWith('/student') && role !== 'STUDENT' && !['SUPERADMIN', 'ADMIN'].includes(role)) {
      const targetUrl = roleRoutes[role] || '/dashboard';
      return NextResponse.redirect(new URL(targetUrl, request.url));
    }
    if (pathname.startsWith('/parent') && role !== 'PARENT' && !['SUPERADMIN', 'ADMIN'].includes(role)) {
      const targetUrl = roleRoutes[role] || '/dashboard';
      return NextResponse.redirect(new URL(targetUrl, request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};

