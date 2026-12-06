/** Singleton settings rows — one row per key in the `settings` table. */
export enum SettingKey {
  Branding = 'branding',
  Contact = 'contact',
  Hours = 'hours',
  Socials = 'socials',
  Seo = 'seo',
  AboutIntro = 'about_intro',
  /** Eyebrow, title and intro of each homepage section. */
  HomeHeadings = 'home_headings',
  /** Hero copy of the Specialities page (the About hero is part of AboutIntro). */
  SpecialitiesHero = 'specialities_hero',
  /** Hero copy of the Contact page. */
  ContactHero = 'contact_hero',
}

/** Layout of a hero slide. */
export enum HeroSlideVariant {
  /** Full-bleed photo with copy on a navy wash. */
  Banner = 'banner',
  /** Copy beside a photo on a light background, with up to two buttons. */
  Feature = 'feature',
  /** Copy beside a photo with the large emergency-helpline button. */
  Emergency = 'emergency',
}

/** Tabs of the homepage "Centres of Excellence" section. */
export enum SpecialityGroup {
  HeartBrain = 'heart-brain',
  SurgeryCancer = 'surgery-cancer',
  WomenChildren = 'women-children',
  Diagnostics = 'diagnostics',
}

/** What a content button or quick link does; the href is derived from contact settings except for InternalLink. */
export enum LinkAction {
  Call = 'call',
  Emergency = 'emergency',
  WhatsApp = 'whatsapp',
  Directions = 'directions',
  Email = 'email',
  InternalLink = 'internal_link',
}

/** Icons an editor can pick for specialities, quality points and values (mapped to lucide in constants/icons). */
export enum ContentIcon {
  Award = 'award',
  Baby = 'baby',
  Bone = 'bone',
  Brain = 'brain',
  Droplet = 'droplet',
  Eye = 'eye',
  FileCheck = 'file-check',
  FlaskConical = 'flask-conical',
  HandHeart = 'hand-heart',
  HeartPulse = 'heart-pulse',
  Lightbulb = 'lightbulb',
  Microscope = 'microscope',
  Pill = 'pill',
  Ribbon = 'ribbon',
  ScanLine = 'scan-line',
  ShieldCheck = 'shield-check',
  Siren = 'siren',
  SprayCan = 'spray-can',
  Stethoscope = 'stethoscope',
}

/** Everything that can have version history (`content_versions.entity`). */
export enum ContentEntity {
  Setting = 'setting',
  HeroSlide = 'hero_slide',
  Speciality = 'speciality',
  Facility = 'facility',
  Stat = 'stat',
  Testimonial = 'testimonial',
  Faq = 'faq',
  QuickLink = 'quick_link',
  AboutValue = 'about_value',
  Milestone = 'milestone',
  QualityPoint = 'quality_point',
}

/** What an unpublished change does (stage 8, D-050). Showing / hiding an item is part of `Save`. */
export enum DraftOp {
  /** New values and/or visibility for an item or setting — or a new item. */
  Save = 'save',
  Delete = 'delete',
  /** A new order for a whole list. */
  Reorder = 'reorder',
}
