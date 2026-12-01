export interface EditorialEntry {
  id: string;
  code: string;
  title: string;
  series: string;
  category: 'Botanical Care' | 'Surface Care' | 'Glass & Chrome' | 'Clinical Hygiene' | 'Operations';
  date: string;
  season: 'Spring 2026' | 'Winter 2026' | 'Autumn 2026' | 'Summer 2025';
  readTime: string;
  format: string;
  author: string;
  role: string;
  summary: string;
  plateTone: string;
}

export const ARCHIVE_ENTRIES: readonly EditorialEntry[] = [
  {
    id: 'eucalyptus-hygiene',
    code: 'WC-01',
    title: 'Essential Oils for Workplace Care: Why 90% Eucalyptus Outperforms Synthetic Fragrances',
    series: 'Natural Cleaning Guides',
    category: 'Botanical Care',
    date: '14 Nov 2026',
    season: 'Spring 2026',
    readTime: '6 min read',
    format: 'Field Monograph',
    author: 'Ivan Tan',
    role: 'Founder & Managing Director',
    summary:
      'How cold-pressed Australian eucalyptus oil cuts workplace biofilm and leaves genuine fresh air instead of petrochemical masking agents.',
    plateTone: 'from-[#FFFFFF] via-[#EFF6F4] to-[#D4E6E1]',
  },
  {
    id: 'castile-timber',
    code: 'WC-02',
    title: 'The Complete Guide to Castile Soap on Pale Victorian Ash and Sealed Stone',
    series: 'Surface Care',
    category: 'Surface Care',
    date: '28 Oct 2026',
    season: 'Spring 2026',
    readTime: '5 min read',
    format: 'Technical Note',
    author: 'Katrina',
    role: 'Client Operations & Wellbeing Lead',
    summary:
      'Dilution ratios and microfibre buffing steps that preserve matte architectural timber desks across Fitzroy and Cremorne studios.',
    plateTone: 'from-[#F6F9F8] via-[#E8F1EE] to-[#CFE2DD]',
  },
  {
    id: 'distilled-vinegar-glass',
    code: 'WC-03',
    title: 'Streak-Free Glazing: Distilled Water, Cleaning Vinegar, and Rubber Blade Geometry',
    series: 'Natural Cleaning Guides',
    category: 'Glass & Chrome',
    date: '09 Oct 2026',
    season: 'Spring 2026',
    readTime: '4 min read',
    format: 'Workshop Guide',
    author: 'Ivan Tan',
    role: 'Founder & Managing Director',
    summary:
      'Why tap minerals leave ghost streaks on boardroom glass partitions—and how a single 35cm squeegee pass eliminates haze.',
    plateTone: 'from-[#FFFFFF] via-[#F2F7F6] to-[#DCEBE7]',
  },
  {
    id: 'hydrogen-peroxide-iso',
    code: 'WC-04',
    title: 'Oxygen-Based Sanitising with Food-Grade Hydrogen Peroxide in Clinics and Childcare',
    series: 'Clinical Hygiene',
    category: 'Clinical Hygiene',
    date: '19 Aug 2026',
    season: 'Winter 2026',
    readTime: '7 min read',
    format: 'Compliance Report',
    author: 'Katrina',
    role: 'Client Operations & Wellbeing Lead',
    summary:
      'Achieving ISO-aligned surface disinfection that breaks down cleanly into water and oxygen without chlorine fumes.',
    plateTone: 'from-[#EFF6F4] via-[#E1EEEB] to-[#C8DFDA]',
  },
  {
    id: 'colour-coded-cloths',
    code: 'WC-05',
    title: 'Four Cloths, Zero Cross-Over: Inside Our Colour-Coded Microfibre Protocol',
    series: 'Operations',
    category: 'Operations',
    date: '02 Jul 2026',
    season: 'Winter 2026',
    readTime: '5 min read',
    format: 'Protocol Sheet',
    author: 'Ivan Tan',
    role: 'Founder & Managing Director',
    summary:
      'Dedicated laundry separation and textile coding across desks, interior glass, kitchenettes, and clinical restrooms.',
    plateTone: 'from-[#FFFFFF] via-[#EAF3F0] to-[#D2E4DF]',
  },
  {
    id: 'ninety-day-wellbeing',
    code: 'WC-06',
    title: 'Why We Audit Every Site at 60 and 90 Days Without Lock-In Contracts',
    series: 'Operations',
    category: 'Operations',
    date: '18 May 2026',
    season: 'Autumn 2026',
    readTime: '6 min read',
    format: 'Founder Essay',
    author: 'Ivan Tan',
    role: 'Founder & Managing Director',
    summary:
      'Replacing passive annual contract renewals with proactive walkthroughs and direct Wellbeing Ambassador accountability.',
    plateTone: 'from-[#F6F9F8] via-[#E5F0ED] to-[#CCE0DC]',
  },
  {
    id: 'lemon-juice-chrome',
    code: 'WC-07',
    title: 'Natural Citric Descaling for Kitchenette Tapware and Stainless Sinks',
    series: 'Natural Cleaning Guides',
    category: 'Glass & Chrome',
    date: '04 Apr 2026',
    season: 'Autumn 2026',
    readTime: '4 min read',
    format: 'Surface Recipe',
    author: 'Katrina',
    role: 'Client Operations & Wellbeing Lead',
    summary:
      'Dissolving hard-water mineral rings around office tea points using pure lemon acid and soft microfibre buffs.',
    plateTone: 'from-[#FFFFFF] via-[#EEF5F3] to-[#D8EAE5]',
  },
  {
    id: 'soap-nuts-textiles',
    code: 'WC-08',
    title: 'Washing with Soap Nuts and Washing Soda: Soft-Water Care for Microfibre Kits',
    series: 'Natural Cleaning Guides',
    category: 'Botanical Care',
    date: '12 Dec 2025',
    season: 'Summer 2025',
    readTime: '5 min read',
    format: 'Laundry Note',
    author: 'Katrina',
    role: 'Client Operations & Wellbeing Lead',
    summary:
      'Keeping microfibre split-fibres open and absorbent without fabric softeners or synthetic optical brighteners.',
    plateTone: 'from-[#F4F9F7] via-[#E5F0ED] to-[#D0E3DE]',
  },
] as const;

export const ARTICLE_BODIES = {
  eucalyptus: [
    'Step into an inner-Melbourne studio at 7:30 AM after a conventional night clean and the first thing you notice is artificial pine or harsh ammonium solvent hanging in the air. Employees mistake that chemical bite for hygiene, even as it triggers headaches and leaves microscopic surfactant film across pale timber desks.',
    'At Whistle Clean Australia, 90% of our working formulations rely on pure Australian eucalyptus oil paired with plant-derived surfactants and biodegradable bin liners. Eucalyptus contains natural 1,8-cineole, which lifts skin oils from desk edges and door push-plates while evaporating cleanly without sticky synthetic residue.',
    'Crucially, dilution accuracy matters as much as the botanical ingredient itself. Over-concentrated essential oils streak glass and dull waxed timber; properly calibrated 1:20 daily misting solutions lift dust and fingerprints in a single microfibre pass while preserving matte architectural finishes.',
    'Our Truganina dispatch hub prepares pre-measured concentrates for every Melbourne route—from Fitzroy and Collingwood design offices to medical practices in Hawthorn and South Melbourne—ensuring consistent strength across every morning shift.',
    'When cleaning brings genuine oxygen and clarity into a room rather than masking odours behind perfume, teams arrive to a calmer, healthier space—and every visit plants one native tree through our Tree-Nation partnership.',
  ],
  protocol: [
    'Cross-contamination rarely happens because a cleaner works slowly; it happens when a single cloth travels from a washroom basin to a kitchenette bench or reception desk. Even thorough rinsing cannot isolate bacteria between wet zones.',
    'Every Whistle Clean kit operates on four strictly colour-coded microfibre zones: Eucalyptus Green for general workstations and timber joinery, Mineral Blue for interior glazing and mirrors, Warm Neutral for tea points and food prep counters, and Clinical Slate reserved exclusively for sanitary and medical suites.',
    'After each morning route, cloths are bagged by colour and washed separately using soap-nut and washing-soda cycles—never fabric softeners, which coat microfibre split-filaments and ruin their streak-free capillary pick-up.',
    'For ISO-compliant medical clinics and early learning centres, this textile discipline is paired with food-grade hydrogen peroxide mists that break down completely into pure water and oxygen after disinfecting high-touch handles and play mats.',
    'Client Wellbeing Ambassadors audit cloth kits and colour compliance during scheduled 60-to-90-day site check-ins, keeping standards transparent without ever locking clients into rigid annual contracts.',
  ],
} as const;
