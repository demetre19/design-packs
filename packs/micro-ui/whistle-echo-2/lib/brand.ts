export const WHISTLE_BRAND = {
  name: 'Whistle Clean Australia',
  shortName: 'Whistle Clean',
  tagline: 'Cleaning with love and integrity',
  manifesto:
    'Cleaners bring light, oxygen, clarity and harmony into each space we enter, leaving behind clear energy for people to create from a fresh perspective.',
  founded: 2014,
  founder: 'Ivan Tan',
  operationsLead: 'Katrina',
  hq: 'Truganina, Victoria',
  officeAddress: 'Suite 65, Level 4/80 Market St, South Melbourne VIC 3205',
  phones: ['(03) 7003 2223', '(03) 8007 3133'],
  email: 'hello@whistlecleanaustralia.com.au',
  website: 'whistlecleanaustralia.com.au',
  colors: {
    ground: '#F6F9F8',
    surface: '#FFFFFF',
    mist: '#EBF2F0',
    ink: '#132A26',
    mutedInk: '#4B6762',
    accent: '#166F64',
    hairline: '#D9E6E3',
  },
  suburbs: [
    'Melbourne CBD',
    'South Melbourne',
    'Richmond',
    'Collingwood',
    'Southbank',
    'Abbotsford',
    'Fitzroy',
    'Footscray',
    'Hawthorn',
    'Docklands',
    'Cremorne',
    'Carlton',
    'Brunswick',
    'Albert Park',
    'Yarraville',
  ],
} as const;

export const SERVICES = [
  {
    code: '01',
    slug: 'office-cleaning',
    title: 'Office & Commercial Cleaning',
    short: 'Daily & scheduled care',
    summary:
      'Tailored routines for corporate studios, co-working spaces, and offices across Melbourne with dedicated cleaners and no lock-in contracts.',
    cta: 'Book Your Office Clean',
  },
  {
    code: '02',
    slug: 'medical-cleaning',
    title: 'Medical & Clinic Cleaning',
    short: 'ISO-compliant hygiene',
    summary:
      'Hospital-grade, eco-conscious sanitisation for surgeries, dental practices, and healthcare clinics delivered by police-checked staff.',
    cta: 'Order Medical Clean',
  },
  {
    code: '03',
    slug: 'childcare-cleaning',
    title: 'Childcare & School Care',
    short: 'Child-safe botanical formulas',
    summary:
      'Thorough, non-toxic sanitisation using 90% eucalyptus oil-based products so early learning spaces stay safe for children and trusted by parents.',
    cta: 'Protect Your Centre',
  },
  {
    code: '04',
    slug: 'end-of-lease',
    title: 'End-of-Lease Cleaning',
    short: 'Bond-ready inspection standard',
    summary:
      'Meticulous exit cleans for commercial tenancies and Melbourne residences designed to satisfy strict property manager checklists.',
    cta: 'Secure Your Bond Clean',
  },
  {
    code: '05',
    slug: 'carpet-steam',
    title: 'Carpet Steam Cleaning',
    short: 'Deep fibre restoration',
    summary:
      'Certified technicians using advanced thermal steam extraction to lift embedded allergens, extend carpet life, and freshen indoor air.',
    cta: 'Book Carpet Steam Clean',
  },
  {
    code: '06',
    slug: 'window-cleaning',
    title: 'Commercial Window Cleaning',
    short: 'Streak-free clarity',
    summary:
      'Fully insured interior and exterior glazing care across inner Melbourne, bringing unobstructed natural daylight back into work areas.',
    cta: 'Schedule Window Clean',
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Share Your Space',
    detail: 'Tell us your suburb, floor area, and preferred frequency in under two minutes.',
  },
  {
    step: '02',
    title: '10-Minute Discovery Call',
    detail: 'Speak directly with our Melbourne team to confirm security, access, and hygiene priorities.',
  },
  {
    step: '03',
    title: 'On-Site Walkthrough',
    detail: 'We inspect surfaces, glazing, and high-touch zones in person to map colour-coded microfibre routines.',
  },
  {
    step: '04',
    title: 'Tailored Quote in 24 Hours',
    detail: 'Receive a clear, itemised schedule with zero lock-in contracts and dedicated cleaner allocation.',
  },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      'The team at Whistle Clean are incredible. We have been using their services for approximately a year and they have consistently provided excellent service. They are always accommodating of extra requests.',
    author: 'Jillian H.',
    role: 'Facility Lead',
    company: 'Mercer School of Design',
  },
  {
    quote:
      'Whistle Clean is probably the most professional company we have dealt with, not only with their approach to their work, but in the manner in which they deal with their business. They really pay attention to detail.',
    author: 'Leanne H.',
    role: 'Operations',
    company: 'Annexa',
  },
  {
    quote:
      'Whistle Clean Australia have been our cleaning company for the past two years. Ivan is very diligent and a great point of contact. The cleaning is consistently of a high standard.',
    author: 'Catherine J.',
    role: 'Workplace Coordinator',
    company: 'Cambridge University Press',
  },
  {
    quote:
      'Whistle Clean Australia cleaned our premises three times a week. Their work and staff were first rate—honest, friendly, and prompt whenever we needed adjustments.',
    author: 'Bob G.',
    role: 'Head of Content Production',
    company: 'Atomos',
  },
  {
    quote:
      'Whistle Clean has been cleaning Yellow Desk for six months and I could not be more pleased. I particularly appreciate the virtual check-ins every 60 to 90 days with my account manager.',
    author: 'Steven Gringlas',
    role: 'Founder',
    company: 'Yellow Desk Coworking',
  },
] as const;

export const STATS_DATA = [
  { value: '18,200+', label: 'Trees planted via Tree-Nation', note: '1 cleaning visit = 1 tree' },
  { value: '12.95 ha', label: 'Hectares reforested', note: 'Across 11 countries' },
  { value: '90%', label: 'Eucalyptus oil formulas', note: 'Biodegradable bags & solutions' },
  { value: '60–90 d', label: 'Proactive check-in cycle', note: 'Zero lock-in contracts' },
] as const;

export const CLIENT_SURVEY_STATS = [
  { metric: '30%', issue: 'Wish communication from cleaners was clearer', resolution: 'Direct Wellbeing Ambassador liaison' },
  { metric: '25%', issue: 'Worry about reliability and building trust', resolution: 'Dedicated police-checked staff' },
  { metric: '20%', issue: 'Need a more proactive maintenance approach', resolution: 'Scheduled 90-day site reviews' },
] as const;

export const NATURAL_GUIDES = [
  {
    slug: 'essential-oils',
    category: 'Botanical Care',
    readTime: '5 min read',
    title: 'Essential Oils for Cleaning: Eucalyptus & Natural Workplace Hygiene',
    excerpt:
      'Why pure Australian eucalyptus oil cuts through grease and airborne bacteria without synthetic fragrance headaches.',
  },
  {
    slug: 'castile-soap',
    category: 'Surface Care',
    readTime: '4 min read',
    title: 'The Complete Guide to Castile Soap for Timber and Stone Surfaces',
    excerpt:
      'How pH-balanced plant-oil surfactants lift daily residue from pale oak desks and reception stone without dulling.',
  },
  {
    slug: 'cleaning-vinegar',
    category: 'Glass & Chrome',
    readTime: '4 min read',
    title: 'Streak-Free Glazing with Distilled Water and Cleaning Vinegar',
    excerpt:
      'Mineral-free dilution ratios for interior glass partitions, mirrors, and kitchen chrome fixtures.',
  },
  {
    slug: 'hydrogen-peroxide',
    category: 'Clinical Hygiene',
    readTime: '6 min read',
    title: 'Oxygen-Based Sanitising with Food-Grade Hydrogen Peroxide',
    excerpt:
      'Breaking down into pure water and oxygen after disinfecting high-touch door handles and childcare benches.',
  },
] as const;

export const CLIENT_LOGOS = [
  { name: 'Cambridge University Press', sector: 'Publishing & Education' },
  { name: 'Bega', sector: 'Food & Enterprise' },
  { name: 'TBWA', sector: 'Creative Agency' },
  { name: 'Atomos', sector: 'Video Technology' },
  { name: 'Specialized', sector: 'Retail & Showroom' },
  { name: 'Maven Dental', sector: 'Healthcare Clinic' },
  { name: 'City Kids Early Learning', sector: 'Childcare Centre' },
  { name: 'Annexa', sector: 'Software & Consulting' },
  { name: 'Kathmandu', sector: 'Apparel & Workplace' },
  { name: 'Mercer School of Design', sector: 'Education' },
] as const;

export const FAQ_ITEMS = [
  {
    category: 'Contracts',
    q: 'Do you require lock-in cleaning contracts?',
    a: 'No. Every commercial and specialist arrangement runs with zero lock-in contracts—we earn retention through consistent care and proactive 60–90 day check-ins.',
  },
  {
    category: 'Products',
    q: 'What cleaning products do your Melbourne teams use?',
    a: '90% of our formulas are eucalyptus oil-based and biodegradable, paired with biodegradable bin liners and colour-coded microfibre cloths to prevent cross-contamination.',
  },
  {
    category: 'Trust',
    q: 'Will we have the same dedicated cleaner each visit?',
    a: 'Yes. We assign dedicated, police-checked and fully insured cleaners who learn your building layout, alarm protocols, and specific preferences.',
  },
  {
    category: 'Medical',
    q: 'Are your medical and childcare cleans ISO-compliant?',
    a: 'Yes. Our clinical and early-learning teams follow strict ISO-aligned sanitation checklists and child-safe, non-toxic product protocols.',
  },
  {
    category: 'Sustainability',
    q: 'How does the 1 visit = 1 tree planted program work?',
    a: 'Through our verified Tree-Nation partnership, every completed cleaning visit funds one planted tree—contributing over 18,200 trees across 12.95 reforested hectares.',
  },
  {
    category: 'Pricing',
    q: 'How quickly can we receive a tailored quote?',
    a: 'After a 10-minute discovery call and brief on-site walkthrough in Melbourne, we deliver an itemised quote within 24 hours.',
  },
] as const;

export const TEAM_MEMBERS = [
  {
    initials: 'IT',
    name: 'Ivan Tan',
    role: 'Founder & Managing Director',
    bio: 'Founded Whistle Clean Australia in 2014 to bring transparency, eco-conscious formulas, and genuine dignity to commercial cleaning.',
  },
  {
    initials: 'KT',
    name: 'Katrina',
    role: 'Client Operations & Wellbeing Lead',
    bio: 'Coordinates scheduling, rapid extra requests, and 60–90 day check-in calls across Melbourne CBD and inner suburbs.',
  },
  {
    initials: 'MC',
    name: 'Melbourne Care Teams',
    role: 'Dedicated Police-Checked Specialists',
    bio: 'Uniformed, insured specialists trained in colour-coded microfibre hygiene for corporate studios, clinics, and childcare centres.',
  },
] as const;

export const CORE_VALUES = [
  { title: 'Love', detail: 'Connecting and caring thoughtfully for clients and cleaners alike.' },
  { title: 'Trust', detail: 'Truthful communication and full accountability on every key-hold.' },
  { title: 'Growth', detail: 'Refining eco methods and service standards every single week.' },
  { title: 'Integrity', detail: 'Doing the thorough work even when nobody is watching.' },
  { title: 'Contribution', detail: 'Empowering cleaners and planting one tree on every visit.' },
] as const;
