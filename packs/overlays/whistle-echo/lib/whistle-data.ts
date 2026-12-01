export type EchoType =
  | 'squeegee-pass'
  | 'microfibre-fold'
  | 'eucalyptus-vapor'
  | 'checklist-notch'
  | 'sapling-ring'
  | 'parting-horizon';

export type ComponentFolder =
  | 'heroes'
  | 'features'
  | 'pricing'
  | 'testimonials'
  | 'blogcards'
  | 'ctas'
  | 'footers'
  | 'navbars'
  | 'contactforms'
  | 'faqs'
  | 'stats'
  | 'gallery'
  | 'team'
  | 'logos'
  | 'modal'
  | 'auth';

export const SYSTEM_TOKENS = {
  ground: '#F8FBFA',
  ink: '#122623',
  accent: '#166F64',
  secondary: '#E6F1EE',
  fontFamily: 'Plus Jakarta Sans',
} as const;

export const WHISTLE_FACTS = {
  brandName: 'Whistle Clean Australia',
  shortName: 'Whistle Clean',
  founded: 2014,
  hq: 'Truganina, Victoria',
  studioAddress: 'Suite 65, Level 4 / 80 Market St, South Melbourne VIC 3205',
  phonePrimary: '(03) 7003 2223',
  phoneSecondary: '(03) 8007 3133',
  email: 'hello@whistlecleanaustralia.com.au',
  website: 'whistlecleanaustralia.com.au',
  treesPlanted: '18,200+',
  hectaresReforested: '12.95 ha',
  countriesImpacted: 11,
  eucalyptusRatio: '90%',
  checkInCadence: '60–90 day',
  quoteTurnaround: '24 hours',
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
  clients: [
    'Cambridge University Press',
    'Mercer School of Design',
    'Atomos',
    'Specialized',
    'Bega',
    'TBWA',
    'Kathmandu',
    'Speedo',
    'Lacoste',
    'Ford',
    'Annexa',
    'Yellow Desk',
  ],
  values: [
    {
      name: 'Love',
      detail: 'Connecting and caring for every workplace team and cleaner.',
    },
    {
      name: 'Trust',
      detail: 'Police-checked, dedicated faces accountable for every visit.',
    },
    {
      name: 'Growth',
      detail: 'Proactive 60–90 day check-ins to sharpen standards continuously.',
    },
    {
      name: 'Integrity',
      detail: 'Doing the right thing in every room even when nobody is watching.',
    },
    {
      name: 'Contribution',
      detail: 'One tree planted through Tree-Nation for every cleaning visit.',
    },
  ],
} as const;

export interface SystemComponentEntry {
  id: string;
  folder: ComponentFolder;
  echo: EchoType;
  label: string;
}

export const SYSTEM_REGISTRY: SystemComponentEntry[] = [
  // heroes (5)
  {id: 'Hero1', folder: 'heroes', echo: 'squeegee-pass', label: 'Full-Bleed Sunlit Architectural Hero'},
  {id: 'Hero2', folder: 'heroes', echo: 'microfibre-fold', label: 'Editorial Split Hero'},
  {id: 'Hero3', folder: 'heroes', echo: 'parting-horizon', label: 'Typographic-Only Clarity Hero'},
  {id: 'Hero4', folder: 'heroes', echo: 'sapling-ring', label: 'Media-Forward Eco Impact Hero'},
  {id: 'Hero5', folder: 'heroes', echo: 'eucalyptus-vapor', label: 'Minimal-Centred Hero'},
  // features (5)
  {id: 'Feature1', folder: 'features', echo: 'microfibre-fold', label: 'Editorial Service Grid'},
  {id: 'Feature2', folder: 'features', echo: 'checklist-notch', label: 'Asymmetric Wellbeing Split'},
  {id: 'Feature3', folder: 'features', echo: 'sapling-ring', label: 'Numbered Booking Sequence'},
  {id: 'Feature4', folder: 'features', echo: 'parting-horizon', label: 'Standards Comparison Table'},
  {id: 'Feature5', folder: 'features', echo: 'eucalyptus-vapor', label: 'Annotated Eco Formula Figure'},
  // pricing (3)
  {id: 'Pricing1', folder: 'pricing', echo: 'microfibre-fold', label: 'No-Lock-In Commercial Tiers'},
  {id: 'Pricing2', folder: 'pricing', echo: 'checklist-notch', label: 'Specialist Clean Scope Matrix'},
  {id: 'Pricing3', folder: 'pricing', echo: 'squeegee-pass', label: 'Tailored 24-Hour Quote Builder'},
  // testimonials (3)
  {id: 'Testimonial1', folder: 'testimonials', echo: 'parting-horizon', label: 'Executive Editorial Quote Grid'},
  {id: 'Testimonial2', folder: 'testimonials', echo: 'sapling-ring', label: 'Featured Client Spotlight'},
  {id: 'Testimonial3', folder: 'testimonials', echo: 'eucalyptus-vapor', label: 'Filterable Sector Endorsements'},
  // blogcards (4)
  {id: 'Blog1', folder: 'blogcards', echo: 'microfibre-fold', label: 'Natural Cleaning Guides Grid'},
  {id: 'Blog2', folder: 'blogcards', echo: 'checklist-notch', label: 'Compact Field Notes List'},
  {id: 'Blog3', folder: 'blogcards', echo: 'parting-horizon', label: 'Featured Formulation Essay'},
  {id: 'Blog4', folder: 'blogcards', echo: 'eucalyptus-vapor', label: 'Topic-Filtered Guide Index'},
  // ctas (4)
  {id: 'Cta1', folder: 'ctas', echo: 'squeegee-pass', label: 'Primary Site Walkthrough Band'},
  {id: 'Cta2', folder: 'ctas', echo: 'sapling-ring', label: '10-Min Discovery Call Split'},
  {id: 'Cta3', folder: 'ctas', echo: 'parting-horizon', label: 'Quiet Threshold Conversion'},
  {id: 'Cta4', folder: 'ctas', echo: 'eucalyptus-vapor', label: 'Eco Pledge Dual Action'},
  // footers (3)
  {id: 'Footer1', folder: 'footers', echo: 'parting-horizon', label: 'Multi-Column Melbourne Directory'},
  {id: 'Footer2', folder: 'footers', echo: 'eucalyptus-vapor', label: 'Minimalist Studio Footer'},
  {id: 'Footer3', folder: 'footers', echo: 'sapling-ring', label: 'Sustainability Ledger Footer'},
  // navbars (5)
  {id: 'Navbar1', folder: 'navbars', echo: 'eucalyptus-vapor', label: 'Clean 3-Zone Top Bar'},
  {id: 'Navbar2', folder: 'navbars', echo: 'squeegee-pass', label: 'Commercial & Specialist Header'},
  {id: 'Navbar3', folder: 'navbars', echo: 'parting-horizon', label: 'Editorial Studio Navigation'},
  {id: 'Navbar4', folder: 'navbars', echo: 'checklist-notch', label: 'Mega Menu · Sector & Zone Matrix'},
  {id: 'Navbar5', folder: 'navbars', echo: 'microfibre-fold', label: 'Mega Menu · Inverted Editorial Drawer'},
  // contactforms (3)
  {id: 'Form1', folder: 'contactforms', echo: 'checklist-notch', label: '24-Hour Quote Request Form'},
  {id: 'Form2', folder: 'contactforms', echo: 'squeegee-pass', label: 'Callback & Suburb Selector'},
  {id: 'Form3', folder: 'contactforms', echo: 'microfibre-fold', label: 'Medical & Childcare Audit Form'},
  // faqs (3)
  {id: 'Faq1', folder: 'faqs', echo: 'checklist-notch', label: 'No-Lock-In & Security Accordion'},
  {id: 'Faq2', folder: 'faqs', echo: 'parting-horizon', label: 'Two-Column Operations FAQ'},
  {id: 'Faq3', folder: 'faqs', echo: 'eucalyptus-vapor', label: 'Category-Filtered Eco FAQ'},
  // stats (3)
  {id: 'Stats1', folder: 'stats', echo: 'sapling-ring', label: 'Tree-Nation Reforestation Strip'},
  {id: 'Stats2', folder: 'stats', echo: 'parting-horizon', label: 'Client Satisfaction Benchmark Row'},
  {id: 'Stats3', folder: 'stats', echo: 'checklist-notch', label: 'Melbourne Coverage Ledger'},
  // gallery (3)
  {id: 'Gallery1', folder: 'gallery', echo: 'microfibre-fold', label: 'Colour-Coded Zone Plates'},
  {id: 'Gallery2', folder: 'gallery', echo: 'squeegee-pass', label: 'Glass & Daylight Clarity Showcase'},
  {id: 'Gallery3', folder: 'gallery', echo: 'parting-horizon', label: 'Workplace Calm Triptych'},
  // team (2)
  {id: 'Team1', folder: 'team', echo: 'checklist-notch', label: 'Wellbeing Ambassadors Roster'},
  {id: 'Team2', folder: 'team', echo: 'microfibre-fold', label: 'Police-Checked Leadership Cards'},
  // logos (2)
  {id: 'LogoCloud1', folder: 'logos', echo: 'eucalyptus-vapor', label: 'Melbourne Enterprise Roster'},
  {id: 'LogoCloud2', folder: 'logos', echo: 'parting-horizon', label: 'Sector Partner Ledger'},
  // modal (2)
  {id: 'Modal1', folder: 'modal', echo: 'microfibre-fold', label: 'Site Walkthrough Scheduler Modal'},
  {id: 'Modal2', folder: 'modal', echo: 'sapling-ring', label: 'Tree-Nation Impact Certificate Modal'},
  // auth (2)
  {id: 'Auth1', folder: 'auth', echo: 'checklist-notch', label: 'Client Wellbeing Portal Sign-In'},
  {id: 'Auth2', folder: 'auth', echo: 'squeegee-pass', label: 'Team Member Onboarding Access'},
];

export type ExtendedFolder =
  | ComponentFolder
  | 'content'
  | 'cards'
  | 'ui'
  | 'blogarchives'
  | 'blogposts';

export interface ExtendedComponentEntry {
  id: string;
  folder: ExtendedFolder;
  echo: EchoType;
  label: string;
}

export const EXTENDED_REGISTRY: ExtendedComponentEntry[] = [
  // content (15)
  {id: 'Content1', folder: 'content', echo: 'checklist-notch', label: 'The Morning Keyholder Handoff'},
  {id: 'Content2', folder: 'content', echo: 'microfibre-fold', label: 'The Colour-Coded Trolley Manifest'},
  {id: 'Content3', folder: 'content', echo: 'parting-horizon', label: 'The 90-Day Wellbeing Audit Ledger'},
  {id: 'Content4', folder: 'content', echo: 'eucalyptus-vapor', label: 'The Eucalyptus Dilution Protocol'},
  {id: 'Content5', folder: 'content', echo: 'sapling-ring', label: 'The Tree-Nation Planting Dispatch'},
  {id: 'Content6', folder: 'content', echo: 'parting-horizon', label: 'The Cleaner Charter & Definition'},
  {id: 'Content7', folder: 'content', echo: 'checklist-notch', label: 'The ISO Clinical Zone Blueprint'},
  {id: 'Content8', folder: 'content', echo: 'microfibre-fold', label: 'The Childcare Cot & Toy Sanitisation Sheet'},
  {id: 'Content9', folder: 'content', echo: 'checklist-notch', label: 'The Bond-Return Inspection Dossier'},
  {id: 'Content10', folder: 'content', echo: 'squeegee-pass', label: 'The Inner-Suburb Route Schedule'},
  {id: 'Content11', folder: 'content', echo: 'checklist-notch', label: 'The Client Communication Escalation Log'},
  {id: 'Content12', folder: 'content', echo: 'squeegee-pass', label: 'The Carpet Steam Extraction Thermal Log'},
  {id: 'Content13', folder: 'content', echo: 'eucalyptus-vapor', label: 'The Five Core Values Pledge'},
  {id: 'Content14', folder: 'content', echo: 'squeegee-pass', label: 'The Window & Glazing Pure-Water Spec'},
  {id: 'Content15', folder: 'content', echo: 'sapling-ring', label: 'The No-Lock-In Exit & Flexibility Clause'},
  // cards (15)
  {id: 'Card1', folder: 'cards', echo: 'microfibre-fold', label: 'Keyholder Site Pass'},
  {id: 'Card2', folder: 'cards', echo: 'checklist-notch', label: 'Suburb Dispatch Strip'},
  {id: 'Card3', folder: 'cards', echo: 'eucalyptus-vapor', label: 'Chemical Formulation Slip'},
  {id: 'Card4', folder: 'cards', echo: 'sapling-ring', label: 'Tree-Nation Visit Certificate'},
  {id: 'Card5', folder: 'cards', echo: 'squeegee-pass', label: 'Glazing Clarity Ticket'},
  {id: 'Card6', folder: 'cards', echo: 'parting-horizon', label: '90-Day Wellbeing Index Line'},
  {id: 'Card7', folder: 'cards', echo: 'microfibre-fold', label: 'Medical ISO Compliance Card'},
  {id: 'Card8', folder: 'cards', echo: 'eucalyptus-vapor', label: 'Client Endorsement Ribbon'},
  {id: 'Card9', folder: 'cards', echo: 'checklist-notch', label: 'One-Line Contact Datum'},
  {id: 'Card10', folder: 'cards', echo: 'squeegee-pass', label: 'Night Shift Security Card'},
  {id: 'Card11', folder: 'cards', echo: 'parting-horizon', label: 'Steam Extraction Spec Row'},
  {id: 'Card12', folder: 'cards', echo: 'sapling-ring', label: '24-Hour Quote Slip'},
  {id: 'Card13', folder: 'cards', echo: 'eucalyptus-vapor', label: 'Inverted Brand Manifesto Plate'},
  {id: 'Card14', folder: 'cards', echo: 'microfibre-fold', label: 'Childcare Safety Dossier'},
  {id: 'Card15', folder: 'cards', echo: 'checklist-notch', label: 'Inverted Bond Guarantee Card'},
  // ui (15)
  {id: 'Ui1', folder: 'ui', echo: 'eucalyptus-vapor', label: 'Nav Link · Eucalyptus Mist Vent'},
  {id: 'Ui2', folder: 'ui', echo: 'parting-horizon', label: 'Nav Link · Clear Desk Horizon'},
  {id: 'Ui3', folder: 'ui', echo: 'squeegee-pass', label: 'Primary Button · Window Squeegee Blade'},
  {id: 'Ui4', folder: 'ui', echo: 'sapling-ring', label: 'Secondary Button · Sapling Growth Ring'},
  {id: 'Ui5', folder: 'ui', echo: 'checklist-notch', label: 'Text Input · Inspector Registration Tick'},
  {id: 'Ui6', folder: 'ui', echo: 'checklist-notch', label: 'Toggle Switch · Eucalyptus Valve'},
  {id: 'Ui7', folder: 'ui', echo: 'checklist-notch', label: 'Accordion · Checklist Inspection Flap'},
  {id: 'Ui8', folder: 'ui', echo: 'sapling-ring', label: 'Stepper · Sapling Milestone Dial'},
  {id: 'Ui9', folder: 'ui', echo: 'eucalyptus-vapor', label: 'Tabs · Botanical Sector Tabs'},
  {id: 'Ui10', folder: 'ui', echo: 'microfibre-fold', label: 'Tooltip · Folded Cloth Margin Note'},
  {id: 'Ui11', folder: 'ui', echo: 'squeegee-pass', label: 'Slider · Weekly Cadence Gauge'},
  {id: 'Ui12', folder: 'ui', echo: 'squeegee-pass', label: 'Progress · Squeegee Clarity Pass'},
  {id: 'Ui13', folder: 'ui', echo: 'microfibre-fold', label: 'Wildcard · 4-Colour Microfibre Swatch Picker'},
  {id: 'Ui14', folder: 'ui', echo: 'sapling-ring', label: 'Wildcard · 1-Visit-1-Tree Sapling Tap'},
  {id: 'Ui15', folder: 'ui', echo: 'checklist-notch', label: 'Wildcard · Suburb Route Verifier'},
  // blogarchives (10)
  {id: 'Archive1', folder: 'blogarchives', echo: 'parting-horizon', label: 'Seasonal Melbourne Bulletin Timeline'},
  {id: 'Archive2', folder: 'blogarchives', echo: 'checklist-notch', label: 'Reverse-Chronological Field Dispatch Ledger'},
  {id: 'Archive3', folder: 'blogarchives', echo: 'parting-horizon', label: 'Dense Tabular Natural Cleaning Index'},
  {id: 'Archive4', folder: 'blogarchives', echo: 'eucalyptus-vapor', label: 'Numbered Formulation Register'},
  {id: 'Archive5', folder: 'blogarchives', echo: 'microfibre-fold', label: 'Curated Lead Monograph Broadside'},
  {id: 'Archive6', folder: 'blogarchives', echo: 'squeegee-pass', label: "Editor's Seasonal Selection Broadside"},
  {id: 'Archive7', folder: 'blogarchives', echo: 'microfibre-fold', label: 'Botanical Surface Specimen Plates'},
  {id: 'Archive8', folder: 'blogarchives', echo: 'squeegee-pass', label: 'Glazing & Daylight Folio Plates'},
  {id: 'Archive9', folder: 'blogarchives', echo: 'sapling-ring', label: 'Tree-Nation & Botanical Volume Archive'},
  {id: 'Archive10', folder: 'blogarchives', echo: 'checklist-notch', label: 'Facility Field-Guide Filing Drawer'},
  // blogposts (10)
  {id: 'Post1', folder: 'blogposts', echo: 'parting-horizon', label: 'Long-Form 65ch Essay + Drop Cap'},
  {id: 'Post2', folder: 'blogposts', echo: 'eucalyptus-vapor', label: 'Wide Literary Folio + Margin Rail'},
  {id: 'Post3', folder: 'blogposts', echo: 'checklist-notch', label: 'Numbered ISO Spec + Footnote Previews'},
  {id: 'Post4', folder: 'blogposts', echo: 'microfibre-fold', label: 'Laboratory Dilution & pH Data Ledger'},
  {id: 'Post5', folder: 'blogposts', echo: 'squeegee-pass', label: 'Full-Width Glazing Visual Essay'},
  {id: 'Post6', folder: 'blogposts', echo: 'microfibre-fold', label: 'Split Four-Colour Zone Plate Study'},
  {id: 'Post7', folder: 'blogposts', echo: 'checklist-notch', label: '90-Day Wellbeing Audit Field Report'},
  {id: 'Post8', folder: 'blogposts', echo: 'sapling-ring', label: 'Tree-Nation Annual Canopy Report'},
  {id: 'Post9', folder: 'blogposts', echo: 'parting-horizon', label: 'Signed Ambassador Correspondence Memo'},
  {id: 'Post10', folder: 'blogposts', echo: 'eucalyptus-vapor', label: 'Two-Column Broadsheet Chemistry Feature'},
];

export const ALL_SYSTEM_REGISTRY: ExtendedComponentEntry[] = [
  ...SYSTEM_REGISTRY,
  ...EXTENDED_REGISTRY,
];

