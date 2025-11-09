export { default } from 'next-auth/middleware';

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/quotes/:path*',
    '/scheduler/:path*',
    '/notifications/:path*',
    '/users/:path*',
    '/analytics/:path*',
    '/settings/:path*',
    '/api/admin/:path*',
  ],
};
