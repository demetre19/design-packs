export const BRAND = {
  name: 'Whistle Clean Australia',
  shortName: 'Whistle Clean',
  founded: 2014,
  hq: 'Truganina, Victoria',
  officeAddress: 'Suite 65, Level 4/80 Market St, South Melbourne VIC 3205',
  phones: ['(03) 7003 2223', '(03) 8007 3133'] as const,
  email: 'hello@whistlecleanaustralia.com.au',
  domain: 'whistlecleanaustralia.com.au',
  accent: '#166F64',
  ground: '#F7F9F8',
  ink: '#14201E',
  secondary: '#526460',
  ambassador: 'Ivan',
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
    'Carlton',
    'Yarraville',
  ],
} as const;

export const SERVICES = [
  {
    id: 'office',
    number: '01',
    title: 'Commercial & Office Cleaning',
    summary:
      'Tailored daily or weekly routines for Melbourne studios and corporate offices using 90% eucalyptus oil formulations and dedicated police-checked cleaners.',
    tags: 'CBD & Inner Suburbs · No Lock-In',
  },
  {
    id: 'medical',
    number: '02',
    title: 'Medical & Clinic Facilities',
    summary:
      'ISO-compliant clinical sanitisation for GP practices, dental clinics, and specialist surgeries using strict colour-coded microfibre zones.',
    tags: 'ISO-Compliant · Colour-Coded',
  },
  {
    id: 'childcare',
    number: '03',
    title: 'Childcare & Early Learning',
    summary:
      'Child-safe, plant-based disinfection for kindergartens and learning centres that keeps play surfaces spotless without harsh chemical residue.',
    tags: 'Earth & Child Safe · Biodegradable',
  },
  {
    id: 'end-of-lease',
    number: '04',
    title: 'End-of-Lease & Bond Cleaning',
    summary:
      'Detailed exit cleans for commercial tenancies and residential homes backed by checklist sign-off for property managers.',
    tags: 'Insured · Inspection Ready',
  },
  {
    id: 'carpet',
    number: '05',
    title: 'Carpet Steam Cleaning',
    summary:
      'Hot-water extraction and low-moisture restoration that lifts deep workplace dust, extends fibre life, and freshens indoor air.',
    tags: 'Air Quality · Fast Dry',
  },
  {
    id: 'windows',
    number: '06',
    title: 'Commercial Window Cleaning',
    summary:
      'Streak-free interior and exterior glass care for storefronts, atriums, and multi-storey offices across Greater Melbourne.',
    tags: 'Streak-Free · Fully Insured',
  },
] as const;

export const STATS = [
  { value: '18,200+', label: 'Trees planted via Tree Nation', note: '1 cleaning visit = 1 tree' },
  { value: '12.95 ha', label: 'Total land reforested', note: 'Across 11 countries' },
  { value: '90%', label: 'Eucalyptus oil formulations', note: 'Biodegradable & non-toxic' },
  { value: '90 days', label: 'Proactive quality check-ins', note: 'Led by Wellbeing Ambassador Ivan' },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      'The team at Whistle Clean are incredible. They have consistently provided excellent service for over a year and are always accommodating of extra requests.',
    author: 'Jillian H.',
    role: 'Operations',
    company: 'Mercer School of Design',
  },
  {
    quote:
      'Whistle Clean is the most professional cleaning partner we have dealt with. Their attention to detail and proactive communication are obvious every morning.',
    author: 'Leanne H.',
    role: 'Office Manager',
    company: 'Annexa',
  },
  {
    quote:
      'Ivan is diligent and a great point of contact. After two years together, the cleaning standard remains consistently high across every floor.',
    author: 'Catherine J.',
    role: 'Workplace Lead',
    company: 'Cambridge University Press',
  },
] as const;

export const PRICING_TIERS = [
  {
    name: 'Studio & Boutique Office',
    cadence: '1–2 visits / week',
    priceHint: 'From $165',
    unit: 'per scheduled visit',
    description: 'Ideal for creative studios, consultancies, and coworking floors up to 250 sqm.',
    features: [
      'Dedicated police-checked cleaner',
      '90% eucalyptus oil & colour-coded microfibre',
      '1 tree planted per visit via Tree Nation',
      'No lock-in contract — 14 days notice',
    ],
    featured: false,
  },
  {
    name: 'Full Workplace & Medical',
    cadence: '3–5 visits / week',
    priceHint: 'From $240',
    unit: 'per scheduled visit',
    description: 'Structured daily care for busy CBD offices, medical suites, and childcare centres.',
    features: [
      'ISO-compliant & colour-coded zone protocol',
      '60–90 day check-in with Ambassador Ivan',
      'Biodegradable liners & consumables restock',
      '24-hour response SLA on extra requests',
    ],
    featured: true,
  },
  {
    name: 'Specialist & Exit Clean',
    cadence: 'Once-off tailored scope',
    priceHint: 'Custom 24h quote',
    unit: 'fixed scope pricing',
    description: 'End-of-lease resets, atrium window cleans, and deep carpet steam restoration.',
    features: [
      '10-minute call + same-week site walk',
      'Streak-free glass & hot-water steam extraction',
      'Property manager sign-off checklist',
      'Zero hidden call-out surcharges',
    ],
    featured: false,
  },
] as const;

export const CLIENT_LOGOS = [
  'Cambridge University Press',
  'Annexa',
  'Atomos',
  'TBWA Melbourne',
  'CAPI Sparkling',
  'Bega Group',
  'Maven Dental',
  'City Kids Early Learning',
  'Kathmandu',
  'Specialized Australia',
] as const;

export const TEAM_MEMBERS = [
  {
    name: 'Ivan R.',
    role: 'Client Wellbeing Ambassador',
    location: 'South Melbourne & CBD',
    bio: 'Leads every onboarding walk-through and 90-day quality check-in so clients always have one responsive point of contact.',
  },
  {
    name: 'Maya T.',
    role: 'Medical & Childcare Quality Lead',
    location: 'Fitzroy, Richmond & Hawthorn',
    bio: 'Trains specialist teams on ISO sanitisation zones, colour-coded microfibre discipline, and child-safe plant formulas.',
  },
  {
    name: 'Liam K.',
    role: 'Operations & Rostering Coordinator',
    location: 'Truganina HQ & Inner West',
    bio: 'Matches dedicated local cleaners to every site so the same familiar face cares for your workspace week after week.',
  },
  {
    name: 'Sofia N.',
    role: 'Sustainability & Glass Specialist',
    location: 'Southbank & Docklands',
    bio: 'Oversees biodegradable supply audits, Tree Nation visit logging, and streak-free commercial window programs.',
  },
] as const;

export const BLOG_POSTS = [
  {
    title: 'Why Colour-Coded Microfibre Prevents Cross-Contamination in Clinics',
    category: 'Medical Protocol',
    readTime: '4 min read',
    date: 'Nov 2026',
    excerpt:
      'Separating kitchen, desk, bathroom, and clinical cloths by colour eliminates silent transfer between high-touch surfaces.',
  },
  {
    title: 'Eucalyptus Oil vs Synthetic Quats in Childcare Centres',
    category: 'Eco Formulations',
    readTime: '5 min read',
    date: 'Oct 2026',
    excerpt:
      'How biodegradable Australian eucalyptus blends achieve spotless hygiene without leaving harsh fumes on floors and toys.',
  },
  {
    title: 'Inside Our 90-Day Proactive Check-In Ritual',
    category: 'Client Care',
    readTime: '3 min read',
    date: 'Oct 2026',
    excerpt:
      'Most cleaning failures start with silence. Here is how scheduled walk-throughs keep standards high for years.',
  },
  {
    title: '18,200 Trees Planted: What One Tree Per Clean Looks Like',
    category: 'Sustainability',
    readTime: '4 min read',
    date: 'Sep 2026',
    excerpt:
      'Tracking 12.95 hectares of verified reforestation across 11 countries with our clients at Tree Nation.',
  },
] as const;

export const FAQS = [
  {
    question: 'Do you require lock-in contracts for office cleaning?',
    answer:
      'Never. Whistle Clean Australia operates strictly on no lock-in agreements. We earn every renewal through reliable results and open communication.',
  },
  {
    question: 'What cleaning products do your teams bring on site?',
    answer:
      'We use 90% eucalyptus oil-based, biodegradable products alongside biodegradable bin liners and colour-coded microfibre cloths—safe for staff, patients, and children.',
  },
  {
    question: 'Will the same cleaner look after our Melbourne office?',
    answer:
      'Yes. We assign a dedicated, police-checked cleaner (or consistent small team) to your workplace and pair them with Client Wellbeing Ambassador Ivan.',
  },
  {
    question: 'How fast can we get a quote and start?',
    answer:
      'After a 10-minute discovery call and a brief on-site appointment, we deliver a transparent tailored quote within 24 hours.',
  },
] as const;
