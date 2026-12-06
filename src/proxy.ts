import { getSessionCookie } from 'better-auth/cookies'
import { NextResponse, type NextRequest } from 'next/server'
import { AUTH_COOKIE_PREFIX } from '@/constants/auth'
import { AdminRoute } from '@/enums/admin'

/** Admin screens reachable without a session. */
const PUBLIC_ADMIN_ROUTES = new Set<string>([
  AdminRoute.Login,
  AdminRoute.AcceptInvite,
  AdminRoute.ForgotPassword,
  AdminRoute.ResetPassword,
  AdminRoute.TwoFactor,
])

/**
 * Sends visitors without a session cookie to the sign-in page before any admin screen renders. Only a quick
 * redirect: the cookie isn't verified here — every page and server action checks the session itself.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  if (PUBLIC_ADMIN_ROUTES.has(pathname)) return NextResponse.next()
  if (getSessionCookie(request, { cookiePrefix: AUTH_COOKIE_PREFIX })) return NextResponse.next()
  return NextResponse.redirect(new URL(AdminRoute.Login, request.url))
}

export const config = {
  matcher: ['/admin', '/admin/:path*', '/preview', '/preview/:path*'],
}
