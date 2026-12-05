/** The public pages the admin edits, as they appear in `/admin/pages/<page>`. */
export enum WebsitePage {
  Home = 'home',
  About = 'about',
  Specialities = 'specialities',
  Contact = 'contact',
}

/** A part of a public page with its own editor: `/admin/pages/<page>/<section>`. */
export enum PageSection {
  Banner = 'banner',
  HelpCard = 'help-card',
  Specialities = 'specialities',
  Numbers = 'numbers',
  Facilities = 'facilities',
  Quality = 'quality',
  PatientStories = 'patient-stories',
  Faqs = 'faqs',
  Intro = 'intro',
  Values = 'values',
  Timeline = 'timeline',
  List = 'list',
}

/** Width the preview renders the website at. */
export enum PreviewDevice {
  Desktop = 'desktop',
  Phone = 'phone',
}
