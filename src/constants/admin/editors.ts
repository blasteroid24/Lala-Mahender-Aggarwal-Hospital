import { HOME_TESTIMONIAL_COUNT } from '@/constants/content'
import { AboutIntroPart } from '@/enums/editor'

/** Copy of each content editor: card titles, field labels and hints saying where each value shows on the site. */

export const FAQS_EDITOR = {
  title: 'Questions & answers',
  description: 'Shown in the FAQ section near the bottom of the homepage, in this order.',
  question: 'Question',
  questionHint: 'Write it the way a patient would ask it.',
  answer: 'Answer',
  answerHint: 'Plain text. Keep it short — two or three sentences.',
} as const

export const TESTIMONIALS_EDITOR = {
  title: 'Patient stories',
  description: 'Shown in “What our patients say” on the homepage.',
  footer: `The homepage shows the first ${HOME_TESTIMONIAL_COUNT} visible stories.`,
  quote: 'Quote',
  quoteHint: 'The patient’s own words, without quotation marks.',
  name: 'Name',
  nameHint: 'As the patient agreed to be named, e.g. “Rakesh S.”.',
  role: 'Who they are',
  roleHint: 'Shown under the name, e.g. “Cardiac patient” or “Daughter of a patient”.',
} as const

export const HERO_EDITOR = {
  title: 'Slides',
  description: 'The banner at the top of the homepage. Slides change every 5 seconds, in this order.',
  variant: 'Layout',
  label: 'Short name',
  labelHint: 'Read out by screen readers (“1 of 3: …”) and shown in this list.',
  eyebrow: 'Small heading',
  eyebrowHint: 'The line above the title. Leave blank to use the hospital tagline (or the emergency hours).',
  title_: 'Title',
  titleHint: 'The big heading. The first slide’s title is the page’s main heading for search engines.',
  titleAccent: 'Highlighted words',
  titleAccentHint: 'Optional: the last words of the title, shown in the accent colour.',
  body: 'Text',
  bodyHint: 'One or two sentences under the title.',
  image: 'Photo',
  imageHint: 'A wide photo, at least 1600 pixels across.',
  buttons: 'Buttons',
  buttonsHint: 'Up to two. Phone, WhatsApp, maps and email buttons use the numbers from Contact & hours.',
  buttonLabel: 'Button text',
  buttonAction: 'What it does',
  buttonHref: 'Page',
  buttonHrefHint: 'A page on this site, e.g. /about or /#facilities.',
} as const

export const SPECIALITIES_EDITOR = {
  title: 'Specialities',
  description: 'The homepage “Centres of Excellence” tabs, the footer list and the Specialities page, in this order.',
  name: 'Name',
  slug: 'Web address',
  slugHint: 'Used in links like /specialities#heart-care. Changing it breaks links people saved.',
  icon: 'Icon',
  group: 'Homepage tab',
  summary: 'Summary',
  summaryHint: 'One sentence for the homepage card and search.',
  descriptionField: 'Description',
  descriptionHint: 'Shown on the Specialities page. Bold, italic, lists and links only.',
  highlights: 'Highlights',
  highlightsHint: 'Short points shown as ticks on the Specialities page.',
} as const

export const PAGE_HERO_FIELDS = {
  title: 'Heading',
  titleHint: 'The large heading at the top of the page.',
  accent: 'Highlighted words',
  accentHint: 'Words of the heading shown in the accent style. They must appear in the heading exactly.',
  description: 'Intro',
  descriptionHint: 'One or two sentences under the heading.',
} as const

export const PAGE_INTRO_CARD = {
  title: 'Page heading',
  description: 'The heading at the top of the page. The intro is also what Google shows for this page.',
} as const

export const SECTION_HEADING_FIELDS = {
  eyebrow: 'Small heading',
  title: 'Title',
  description: 'Intro',
} as const

export const HOME_EDITOR = {
  heading: {
    title: 'Section heading',
    description: 'The small heading, title and intro above this part of the homepage.',
  },
  quickLinks: {
    title: 'Help card links',
    description: 'The contact shortcuts in the “How can we help” card under the slider.',
    label: 'Label',
    description_: 'Second line',
    descriptionHint: 'Leave blank on a call link to show the main phone number.',
    action: 'What it does',
    href: 'Page',
    hrefHint: 'Only for “Go to a page on this site”, e.g. /contact.',
  },
  stats: {
    title: 'Numbers',
    description: 'The navy band of figures on the homepage; the first four also show on the About page.',
    value: 'Number',
    suffix: 'After the number',
    suffixHint: 'e.g. “+” or “%”. Leave blank for none.',
    label: 'Label',
  },
  facilities: {
    title: 'Facilities',
    description: 'The first three show as large cards on the homepage, the rest as smaller cards.',
    tag: 'Tag',
    tagHint: 'Small label above the title, e.g. “Surgery”.',
    title_: 'Title',
    description_: 'Description',
    image: 'Photo',
  },
  specialitiesNote:
    'The specialities shown here — names, icons, summaries and the order of the tabs — are edited on the Specialities page.',
  quality: {
    title: 'Quality & safety points',
    description: 'The row of standards under the facilities on the homepage.',
  },
} as const

export const ICON_CARD_FIELDS = {
  icon: 'Icon',
  title: 'Title',
  description: 'Description',
} as const

export const ABOUT_EDITOR = {
  parts: {
    [AboutIntroPart.Top]: {
      title: 'Heading & mission',
      description: 'The heading at the top of /about, the mission text and its two photos.',
    },
    [AboutIntroPart.Values]: { title: 'Values heading', description: 'The heading above the value cards.' },
    [AboutIntroPart.Journey]: { title: 'Timeline heading', description: 'The heading beside the timeline.' },
  },
  intro: {
    hero: 'Page intro',
    mission: 'Mission',
    missionTitle: 'Mission title',
    missionAccent: 'Highlighted words',
    missionAccentHint: 'Shown after the title in the accent style.',
    missionBody: 'Mission text',
    primaryImage: 'Main photo',
    secondaryImage: 'Small photo',
    secondaryImageHint: 'Overlaps the corner of the main photo on larger screens.',
  },
  values: { title: 'Core values', description: 'The cards under “Our core values”.' },
  milestones: {
    title: 'Timeline',
    description: 'The milestones on the About page, in this order.',
    year: 'Year',
    yearHint: 'e.g. 1994, or “Today”.',
    text: 'What happened',
  },
} as const

export const BRANDING_EDITOR = {
  branding: {
    title: 'Hospital name & logo',
    description: 'Used in the header, footer, page titles and emails.',
    name: 'Full name',
    nameHint: 'Header, footer, page titles and the About page.',
    shortName: 'Short name',
    shortNameHint: 'Mobile header, buttons and anywhere space is tight.',
    tagline: 'Tagline',
    taglineHint: 'Shown with the year on the first homepage slide.',
    established: 'Established',
    logo: 'Logo emblem',
    logoHint:
      'A square image. The browser-tab icon and the phone home-screen icon are made from it when you save. Leave empty for the built-in logo.',
  },
  seo: {
    title: 'Search & sharing',
    description: 'What Google and link previews (WhatsApp, Facebook) show for the homepage.',
    defaultTitle: 'Page title',
    defaultTitleHint: 'Around 60 characters.',
    defaultDescription: 'Description',
    defaultDescriptionHint: 'Around 155 characters.',
    ogImage: 'Sharing image',
    ogImageHint: 'Shown when a link to the site is shared. A wide photo works best (1200 × 630).',
  },
} as const

export const CONTACT_EDITOR = {
  contact: {
    title: 'Phones, email & address',
    description: 'Used on every page — header, footer, buttons and the Contact page.',
    phone: 'Main phone',
    phoneHint: 'Call buttons and the help card. Any format works; it’s saved as +91 xxxxx xxxxx.',
    emergencyPhone: 'Emergency phone',
    emergencyPhoneHint: 'The red emergency buttons.',
    whatsapp: 'WhatsApp number',
    whatsappHint: 'The number patients message on WhatsApp.',
    email: 'Email',
    address: 'Address',
    mapsUrl: 'Google Maps link',
    mapsUrlHint: 'Open the hospital in Google Maps, choose Share and paste the link here.',
  },
  hours: {
    title: 'Opening hours',
    description: 'Shown in the footer and on the Contact page.',
    opd: 'OPD hours',
    emergency: 'Emergency hours',
    emergencyHint: 'Also the small heading of the emergency slide.',
  },
  socials: {
    title: 'Social links',
    description: 'Footer icons. Leave a field blank to hide that icon.',
    facebook: 'Facebook page',
    instagram: 'Instagram profile',
    linkedin: 'LinkedIn page',
    youtube: 'YouTube channel',
  },
} as const
