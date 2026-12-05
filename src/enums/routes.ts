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
  Help = 'help',
  Centres = 'centres',
  Numbers = 'numbers',
  Facilities = 'facilities',
  Stories = 'stories',
  Faq = 'faq',
  Quality = 'quality',
  Contact = 'contact',
}

/** In-page anchors on the About page. */
export enum AboutSection {
  Mission = 'mission',
  Values = 'values',
  Journey = 'journey',
}
