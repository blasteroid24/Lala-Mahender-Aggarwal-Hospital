import { lazyRoute } from '@/lib/lazy-route'

// Inner pages are split into their own chunks so the homepage loads fast
export const About = lazyRoute(() => import('@/pages/About'))
export const Doctors = lazyRoute(() => import('@/pages/Doctors'))
export const Specialities = lazyRoute(() => import('@/pages/Specialities'))
export const Contact = lazyRoute(() => import('@/pages/Contact'))
export const NotFound = lazyRoute(() => import('@/pages/NotFound'))

/** Loads the chunk for a URL path before hydration (see main.tsx). */
export function preloadRoute(pathname: string): Promise<void> {
  const routes: Record<string, { preload: () => Promise<void> }> = {
    '/about': About,
    '/doctors': Doctors,
    '/specialities': Specialities,
    '/contact': Contact,
  }
  return routes[pathname]?.preload() ?? Promise.resolve()
}
