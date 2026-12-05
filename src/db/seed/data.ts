/**
 * First content for the database — moved here from the old src/data/site.ts and inline component arrays.
 * PLACEHOLDER: names, figures and testimonials must be verified by the client before launch.
 */
import { ContentIcon, HeroSlideVariant, LinkAction, SettingKey, SpecialityGroup } from '@/enums/content'
import { HomeSection } from '@/enums/routes'
import { homeSectionHref } from '@/constants/site'
import { richTextFromParagraphs } from '@/lib/rich-text'
import { SeedImage } from '@/enums/seed'

/** Headings and page intros that used to be typed into components. Migration 0003 inserts the same values. */
export const HOME_HEADINGS = {
  centres: {
    eyebrow: 'Our specialities',
    title: 'Centres of Excellence',
    description: 'Specialist teams working together, so every patient gets coordinated, complete care.',
  },
  facilities: {
    eyebrow: 'Infrastructure',
    title: 'World-class facilities',
    description: 'Modern equipment and purpose-built spaces that support safer, faster care.',
  },
  quality: { title: 'Quality & Safety', description: 'The everyday standards behind every treatment.' },
  stories: {
    eyebrow: 'Patient stories',
    title: 'What our patients say',
    description: 'Words from patients and families we have had the privilege to care for.',
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Frequently asked questions',
    description: 'Can’t find what you’re looking for? Our front desk is happy to help.',
  },
}

export const SPECIALITIES_HERO = {
  title: 'Centres of excellence',
  accent: 'excellence',
  description: 'Integrated departments where specialists, nurses and technology work together around you.',
}

export const CONTACT_HERO = {
  title: 'We’re here for you',
  accent: 'for you',
  description: 'Reach our team any time — for appointments, reports, insurance or just a question.',
}

export const ABOUT_HERO = {
  title: 'Healing with heart since 1994',
  accent: 'heart',
  description:
    'Lala Mahendra Aggarwal Hospital was founded with a single mission: world-class medicine with a human touch that reaches every patient.',
}

export const seedSettings = {
  [SettingKey.Branding]: {
    name: 'Lala Mahendra Aggarwal Hospital',
    shortName: 'LMAH Hospital',
    tagline: 'Multi-speciality Hospital',
    established: 1994,
    logoImageId: null,
    icons: null,
  },
  [SettingKey.Contact]: {
    phone: '+91 93552 65757',
    emergencyPhone: '+91 97182 65757',
    whatsapp: '919355265757',
    email: 'care@lmahospital.com',
    address: 'Gla Badi, Nagla Baheri, Uttar Pradesh 250101',
    mapsUrl: 'https://maps.google.com/?q=Nagla+Baheri+Uttar+Pradesh+250101',
  },
  [SettingKey.Hours]: { opd: 'Mon – Sat · 9:00 AM – 8:00 PM', emergency: 'Open 24 × 7 × 365' },
  // PLACEHOLDER: real profile links to come from the client
  [SettingKey.Socials]: { facebook: '#', instagram: '#', linkedin: '#', youtube: '#' },
  [SettingKey.Seo]: {
    defaultTitle: 'Lala Mahendra Aggarwal Hospital — Multi-speciality Care',
    defaultDescription:
      'Lala Mahendra Aggarwal Hospital: 30+ years of compassionate, multi-speciality care with 24/7 emergency, expert doctors and advanced diagnostics.',
    ogImage: SeedImage.Banner,
  },
  [SettingKey.AboutIntro]: {
    hero: ABOUT_HERO,
    values: { eyebrow: 'What guides us', title: 'Our core values', accent: 'values' },
    journey: { eyebrow: 'Our journey', title: 'Milestones that shaped us', accent: 'shaped' },
    missionTitle: 'Leading through clinical excellence',
    missionAccent: 'and empathy.',
    missionBody:
      'For over three decades we have been at the forefront of medical care in the region. But we’ve always believed a hospital is more than buildings and machines — it’s the thousands of families we’ve served, and the lives transformed through dedicated, honest care.',
    primaryImage: SeedImage.CriticalCare,
    secondaryImage: SeedImage.Cardiology,
  },
  [SettingKey.HomeHeadings]: HOME_HEADINGS,
  [SettingKey.SpecialitiesHero]: SPECIALITIES_HERO,
  [SettingKey.ContactHero]: CONTACT_HERO,
} as const

export const seedHeroSlides = [
  {
    variant: HeroSlideVariant.Banner,
    label: 'Care you can count on',
    eyebrow: null,
    title: 'Care you can count on. Every single day.',
    titleAccent: null,
    body: 'Experienced specialists, modern facilities and an emergency team that never closes — all under one roof, close to home.',
    image: SeedImage.Banner,
    // Top-right corner stays in view (keeps the photo's watermark cropped out)
    imageFocusX: 100,
    imageFocusY: 0,
    ctas: [
      { label: 'Call us', action: LinkAction.Call },
      { label: 'Emergency', action: LinkAction.Emergency },
    ],
  },
  {
    variant: HeroSlideVariant.Feature,
    label: 'Advanced technology',
    eyebrow: 'Technology',
    title: 'Advanced technology. Human attention.',
    titleAccent: null,
    body: '3T MRI and 128-slice CT, a 24/7 cath lab and fully equipped ICUs — with specialists who take the time to explain every result.',
    image: SeedImage.Technology,
    ctas: [
      {
        label: 'Explore our facilities',
        action: LinkAction.InternalLink,
        href: homeSectionHref(HomeSection.Facilities),
      },
      { label: 'Call us', action: LinkAction.Call },
    ],
  },
  {
    variant: HeroSlideVariant.Emergency,
    label: '24 × 7 Emergency',
    eyebrow: null,
    title: '24 × 7 Emergency & Trauma —',
    titleAccent: 'we’re ready when you need us most.',
    body: 'Emergency physicians, an ICU and life-support ambulances on standby, every hour of every day.',
    image: SeedImage.Friendly,
    ctas: [],
  },
]

export const seedQuickLinks = [
  { label: 'Call us', description: null, action: LinkAction.Call },
  { label: 'WhatsApp', description: 'Chat with our desk', action: LinkAction.WhatsApp },
  { label: 'Directions', description: 'Find the hospital', action: LinkAction.Directions },
]

const speciality = (
  slug: string,
  name: string,
  icon: ContentIcon,
  group: SpecialityGroup,
  summary: string,
  description: string,
  highlights: string[],
) => ({ slug, name, icon, group, summary, description: richTextFromParagraphs(description), highlights })

export const seedSpecialities = [
  speciality(
    'cardiology',
    'Cardiology & Cardiac Surgery',
    ContentIcon.HeartPulse,
    SpecialityGroup.HeartBrain,
    'Heart screenings, interventions and bypass surgery.',
    'Comprehensive heart care from preventive screening and 24/7 cath-lab interventions to complex bypass and valve surgery, followed by structured cardiac rehabilitation.',
    ['Cath lab & angioplasty', 'CABG & valve surgery', 'Cardiac rehab'],
  ),
  speciality(
    'neurosciences',
    'Neurosciences',
    ContentIcon.Brain,
    SpecialityGroup.HeartBrain,
    'Stroke, epilepsy, spine and brain surgery.',
    'An integrated neurology and neurosurgery team treating stroke, epilepsy, movement disorders, brain tumours and spine conditions with 3T MRI-guided precision.',
    ['Stroke unit', 'Navigation-guided surgery', 'Spine care'],
  ),
  speciality(
    'oncology',
    'Cancer Care',
    ContentIcon.Ribbon,
    SpecialityGroup.SurgeryCancer,
    'Medical, surgical and radiation oncology.',
    'Tumour-board led treatment plans combining surgical oncology, chemotherapy, immunotherapy and advanced procedures like HIPEC, with dedicated counselling support.',
    ['Tumour board', 'HIPEC', 'Day-care chemotherapy'],
  ),
  speciality(
    'orthopaedics',
    'Orthopaedics & Joint Replacement',
    ContentIcon.Bone,
    SpecialityGroup.SurgeryCancer,
    'Joint replacement, sports injuries and trauma.',
    'Minimally invasive knee and hip replacement, arthroscopy, sports medicine and trauma surgery with a focus on early mobilisation and faster recovery.',
    ['Knee & hip replacement', 'Arthroscopy', 'Physiotherapy'],
  ),
  speciality(
    'paediatrics',
    'Paediatrics & Neonatology',
    ContentIcon.Baby,
    SpecialityGroup.WomenChildren,
    'Child health, vaccination and NICU.',
    'Child-friendly care from newborn to adolescence, including a Level III NICU, vaccinations, developmental assessments and paediatric emergencies.',
    ['Level III NICU', 'Vaccination clinic', 'Child development'],
  ),
  speciality(
    'gynaecology',
    'Obstetrics & Women’s Health',
    ContentIcon.Stethoscope,
    SpecialityGroup.WomenChildren,
    'Pregnancy care, birthing and gynaecology.',
    'Personalised maternity care, high-risk pregnancy management, laparoscopic gynaecology and fertility counselling in a warm, private setting.',
    ['High-risk pregnancy', 'Painless delivery', 'Laparoscopy'],
  ),
  speciality(
    'radiology',
    'Radiology & Imaging',
    ContentIcon.ScanLine,
    SpecialityGroup.Diagnostics,
    '3T MRI, CT, ultrasound and digital X-ray.',
    'High-precision diagnostic imaging including 3T MRI, multi-slice CT, Doppler and digital X-ray with fast, specialist-reported results.',
    ['3T MRI', '128-slice CT', 'Same-day reports'],
  ),
  speciality(
    'laboratory',
    'Laboratory Medicine',
    ContentIcon.FlaskConical,
    SpecialityGroup.Diagnostics,
    'Pathology, microbiology and blood bank.',
    'A fully automated, round-the-clock laboratory and blood centre supporting every clinical department with accurate, timely results.',
    ['24/7 lab', 'Blood centre', 'Home sample collection'],
  ),
  speciality(
    'nephrology',
    'Nephrology & Urology',
    ContentIcon.Droplet,
    SpecialityGroup.Diagnostics,
    'Dialysis, kidney stones and prostate care.',
    'Complete kidney and urinary care including haemodialysis, laser stone removal and minimally invasive prostate procedures.',
    ['Dialysis unit', 'Laser lithotripsy', 'Prostate care'],
  ),
  speciality(
    'gastro',
    'Gastroenterology',
    ContentIcon.Microscope,
    SpecialityGroup.SurgeryCancer,
    'Endoscopy, liver and digestive care.',
    'Diagnostic and therapeutic endoscopy, liver disease management and GI surgery under one coordinated team.',
    ['Endoscopy & ERCP', 'Liver clinic', 'GI surgery'],
  ),
  speciality(
    'ent-eye',
    'ENT & Ophthalmology',
    ContentIcon.Eye,
    SpecialityGroup.Diagnostics,
    'Ear, nose, throat and eye care.',
    'Modern ENT and eye care including cataract surgery, sinus endoscopy and hearing assessments.',
    ['Phaco cataract surgery', 'Sinus endoscopy', 'Audiology'],
  ),
  speciality(
    'emergency',
    'Emergency & Trauma',
    ContentIcon.Siren,
    SpecialityGroup.Diagnostics,
    'Round-the-clock emergency and critical care.',
    'A rapid-response emergency department with dedicated physicians, advanced life-support ambulances and a fully equipped ICU — open every hour of every day.',
    ['24/7 ER', 'ICU & HDU', 'ALS ambulances'],
  ),
]

// PLACEHOLDER figures
export const seedStats = [
  { value: 30, suffix: '+', label: 'Years of trusted care' },
  { value: 250, suffix: '+', label: 'Specialist doctors' },
  { value: 100, suffix: 'K+', label: 'Patients treated' },
  { value: 98, suffix: '%', label: 'Patient satisfaction' },
]

export const seedFacilities = [
  {
    title: 'Robotic & Minimally Invasive Surgery',
    description: 'Next-generation surgical platforms for smaller incisions, less pain and faster recovery.',
    tag: 'Surgery',
    image: SeedImage.RoboticSurgery,
  },
  {
    title: 'Advanced Critical Care',
    description: 'Glass-walled ICUs with central monitoring and intensivists on site around the clock.',
    tag: 'ICU',
    image: SeedImage.CriticalCare,
  },
  {
    title: '3T MRI & Precision Diagnostics',
    description: 'High-resolution imaging with specialist reporting, often available the same day.',
    tag: 'Imaging',
    image: SeedImage.Technology,
  },
  {
    title: '24/7 Emergency & Trauma',
    description: 'A rapid-response trauma bay with dedicated emergency physicians and ALS ambulances.',
    tag: 'Emergency',
    image: SeedImage.Trauma,
  },
  {
    title: 'Digital Command Centre',
    description: 'Connected records and real-time monitoring that keep every care team in sync.',
    tag: 'Digital',
    image: SeedImage.CommandCentre,
  },
]

// PLACEHOLDER wording, to be confirmed by the hospital
export const seedQualityPoints = [
  {
    icon: ContentIcon.ShieldCheck,
    title: 'NABH-aligned protocols',
    description: 'Clinical processes built around national quality standards.',
  },
  {
    icon: ContentIcon.SprayCan,
    title: 'Infection control',
    description: 'Strict sterilisation and hygiene routines across every ward.',
  },
  { icon: ContentIcon.Pill, title: '24×7 pharmacy', description: 'In-house pharmacy, open round the clock.' },
  {
    icon: ContentIcon.FileCheck,
    title: 'Cashless insurance desk',
    description: 'Help with insurers, TPAs and pre-authorisation.',
  },
  {
    icon: ContentIcon.Droplet,
    title: 'Blood centre',
    description: 'On-site blood centre supporting every department.',
  },
]

// PLACEHOLDER testimonials
export const seedTestimonials = [
  {
    name: 'Ramesh Gupta',
    role: 'Cardiac patient',
    quote: 'The cardiac team explained every step and treated me like family. I was back home sooner than I expected.',
  },
  {
    name: 'Pooja Sharma',
    role: 'New mother',
    quote: 'From the first scan to delivery, the maternity team was calm, kind and always available. Truly grateful.',
  },
  {
    name: 'Suresh Yadav',
    role: 'Knee replacement',
    quote: 'My knee surgery went smoother than I imagined. Two months later I am walking every morning again.',
  },
  {
    name: 'Sunita Rawat',
    role: 'Daughter of patient',
    quote: 'The ICU doctors updated us twice a day. That honesty and care meant everything to our family.',
  },
  {
    name: 'Deepak Malhotra',
    role: 'Neurology',
    quote: 'The precision of the neurosurgical team is remarkable. I owe my recovery to them.',
  },
  {
    name: 'Kavita Joshi',
    role: 'Oncology',
    quote: 'Compassionate care that goes beyond medicine. They supported me at every single step.',
  },
  {
    name: 'Mohit Aggarwal',
    role: 'Emergency',
    quote: 'Incredible response time at 2 AM. The emergency team was ready the moment we arrived.',
  },
  {
    name: 'Sneha Tyagi',
    role: 'Paediatrics',
    quote: 'The children’s ward is so welcoming. My kids actually look forward to their check-ups now.',
  },
  {
    name: 'Anita Desai',
    role: 'Gastroenterology',
    quote: 'Clear communication and an accurate diagnosis after months of uncertainty elsewhere.',
  },
  {
    name: 'Harish Bansal',
    role: 'Dialysis',
    quote: 'Clean, punctual and caring. The dialysis staff know me by name and it makes a difference.',
  },
]

export const seedFaqs = [
  {
    question: 'How do I get an appointment?',
    answer:
      'Call our front desk or message us on WhatsApp — our team will find a suitable time with the right specialist and confirm your visit.',
    // Hidden while booking isn't offered on the site
    isActive: false,
  },
  {
    question: 'Which specialities are available at LMAH Hospital?',
    answer:
      'We offer care across cardiology, neurosciences, oncology, orthopaedics, paediatrics, women’s health, nephrology, gastroenterology, ENT, ophthalmology and more — supported by 24/7 emergency and critical care.',
  },
  {
    question: 'Can I consult a doctor from home?',
    answer:
      'Yes. Secure video consultations are available for follow-ups and non-emergency concerns. Ask our front desk to arrange one.',
  },
  {
    question: 'Are lab and imaging services available 24/7?',
    answer:
      'Our laboratory, CT and emergency imaging operate round the clock. MRI and other planned scans are scheduled with same-day reporting wherever possible.',
  },
  {
    question: 'Do you accept health insurance and cashless claims?',
    answer:
      'We work with most major insurers and TPAs for cashless treatment. Our insurance desk will help you with pre-authorisation and paperwork.',
  },
  {
    question: 'Is the pharmacy open all day?',
    answer: 'Yes, our in-house pharmacy is fully stocked and open 24/7 so prescribed medicines are always available.',
  },
]

export const seedAboutValues = [
  {
    icon: ContentIcon.ShieldCheck,
    title: 'Integrity',
    description: 'Transparent advice, honest pricing and the highest ethical standards in every decision.',
  },
  {
    icon: ContentIcon.Lightbulb,
    title: 'Innovation',
    description: 'Continually adopting proven technology that leads to safer, better outcomes.',
  },
  {
    icon: ContentIcon.HandHeart,
    title: 'Empathy',
    description: 'Treating every patient as family — with patience, dignity and warmth.',
  },
  {
    icon: ContentIcon.Award,
    title: 'Excellence',
    description: 'Evidence-based protocols, audited outcomes and a culture of continuous learning.',
  },
]

export const seedMilestones = [
  { year: '1994', text: 'Founded as a 30-bed community hospital with a promise of accessible, quality care.' },
  { year: '2006', text: 'Expanded into a multi-speciality centre with dedicated cardiac and critical care units.' },
  { year: '2015', text: 'Launched advanced imaging with 3T MRI and a fully automated laboratory.' },
  { year: '2022', text: 'Introduced robotic-assisted surgery and a digital command centre.' },
  { year: 'Today', text: '250+ specialists, 200+ beds and more than 100,000 lives touched.' },
]
