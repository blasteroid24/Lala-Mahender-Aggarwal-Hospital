/** Public site routes. Add a route here first, then create its folder under src/app/(site)/. */
export enum AppRoute {
  Home = '/',
  About = '/about',
  Specialities = '/specialities',
  Contact = '/contact',
  Doctors = '/doctors',
}

/** In-page anchors on the homepage (the `id` of each section). */
export enum HomeSection {
  Centres = 'centres',
  Facilities = 'facilities',
  Stories = 'stories',
  Faq = 'faq',
  Contact = 'contact',
}
