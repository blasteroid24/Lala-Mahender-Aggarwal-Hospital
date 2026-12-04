/** Cache tags for public content. An admin save revalidates only the tags it touched. */
export enum CacheTag {
  Settings = 'content:settings',
  HeroSlides = 'content:hero-slides',
  Specialities = 'content:specialities',
  Facilities = 'content:facilities',
  Stats = 'content:stats',
  Testimonials = 'content:testimonials',
  Faqs = 'content:faqs',
  QuickLinks = 'content:quick-links',
  AboutValues = 'content:about-values',
  Milestones = 'content:milestones',
  QualityPoints = 'content:quality-points',
  /** Any image change (alt text, replacement) — every loader that resolves images also carries this tag. */
  Media = 'content:media',
}
