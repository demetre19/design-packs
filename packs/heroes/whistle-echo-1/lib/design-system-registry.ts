export type SystemCategoryId =
  | 'all'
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
  | 'auth'
  | 'content'
  | 'cards'
  | 'ui'
  | 'blogarchives'
  | 'blogposts';

export interface SystemComponentEntry {
  id: string;
  folder: Exclude<SystemCategoryId, 'all'>;
  folderLabel: string;
  echoUsed: string;
  variant: string;
}

export const SYSTEM_CATEGORIES: Array<{
  id: Exclude<SystemCategoryId, 'all'>;
  label: string;
}> = [
  { id: 'heroes', label: 'Heroes' },
  { id: 'features', label: 'Features' },
  { id: 'content', label: 'Content (15)' },
  { id: 'cards', label: 'Cards (15)' },
  { id: 'ui', label: 'UI Atoms (15)' },
  { id: 'navbars', label: 'Navbars & Mega Menus' },
  { id: 'blogarchives', label: 'Blog Archives (10)' },
  { id: 'blogposts', label: 'Blog Posts (10)' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'blogcards', label: 'Blog Cards' },
  { id: 'ctas', label: 'CTAs' },
  { id: 'footers', label: 'Footers' },
  { id: 'contactforms', label: 'Contact Forms' },
  { id: 'faqs', label: 'FAQs' },
  { id: 'stats', label: 'Stats' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'team', label: 'Team' },
  { id: 'logos', label: 'Logo Clouds' },
  { id: 'modal', label: 'Modals' },
  { id: 'auth', label: 'Auth' },
];

export const SYSTEM_COMPONENTS: SystemComponentEntry[] = [
  { id: 'Hero1', folder: 'heroes', folderLabel: 'Heroes', variant: 'Full-Bleed', echoUsed: 'Breath of Clearance + Canopy Arch + Eucalyptus Droplet' },
  { id: 'Hero2', folder: 'heroes', folderLabel: 'Heroes', variant: 'Editorial Split', echoUsed: 'Whistle Curve + Microfibre Fold' },
  { id: 'Hero3', folder: 'heroes', folderLabel: 'Heroes', variant: 'Typographic-Only', echoUsed: 'Breath of Clearance + Microfibre Sweep' },
  { id: 'Hero4', folder: 'heroes', folderLabel: 'Heroes', variant: 'Media-Forward', echoUsed: 'Canopy Arch + Eucalyptus Droplet' },
  { id: 'Hero5', folder: 'heroes', folderLabel: 'Heroes', variant: 'Minimal-Centred', echoUsed: 'Eucalyptus Droplet + Whistle Curve' },

  { id: 'Feature1', folder: 'features', folderLabel: 'Features', variant: 'Editorial Grid', echoUsed: 'Microfibre Fold' },
  { id: 'Feature2', folder: 'features', folderLabel: 'Features', variant: 'Asymmetric Split', echoUsed: 'Breath of Clearance + Microfibre Sweep' },
  { id: 'Feature3', folder: 'features', folderLabel: 'Features', variant: 'Numbered Sequence', echoUsed: 'Eucalyptus Droplet' },
  { id: 'Feature4', folder: 'features', folderLabel: 'Features', variant: 'Comparison Table', echoUsed: 'Canopy Arch + Microfibre Sweep' },
  { id: 'Feature5', folder: 'features', folderLabel: 'Features', variant: 'Annotated Figure', echoUsed: 'Eucalyptus Droplet' },

  { id: 'Content1', folder: 'content', folderLabel: 'Content Sections', variant: 'The Colour-Coded Cloth Rack', echoUsed: 'Microfibre Fold + Microfibre Sweep' },
  { id: 'Content2', folder: 'content', folderLabel: 'Content Sections', variant: 'The Eucalyptus Dilution Formulary', echoUsed: 'Canopy Arch + Eucalyptus Droplet' },
  { id: 'Content3', folder: 'content', folderLabel: 'Content Sections', variant: 'The 6:00 AM Keyholding & Alarm Log', echoUsed: 'Eucalyptus Droplet + Breath of Clearance' },
  { id: 'Content4', folder: 'content', folderLabel: 'Content Sections', variant: 'The 90-Day Wellbeing Check-In Dossier', echoUsed: 'Microfibre Fold + Whistle Curve' },
  { id: 'Content5', folder: 'content', folderLabel: 'Content Sections', variant: 'The Tree Nation Planting Ledger', echoUsed: 'Microfibre Sweep + Canopy Arch' },
  { id: 'Content6', folder: 'content', folderLabel: 'Content Sections', variant: 'The Floorplan Sanitisation Blueprint', echoUsed: 'Eucalyptus Droplet + Breath of Clearance' },
  { id: 'Content7', folder: 'content', folderLabel: 'Content Sections', variant: 'The No Lock-In Pledge Certificate', echoUsed: 'Whistle Curve + Breath of Clearance' },
  { id: 'Content8', folder: 'content', folderLabel: 'Content Sections', variant: 'The Police-Check & Induction Passport', echoUsed: 'Canopy Arch + Microfibre Fold' },
  { id: 'Content9', folder: 'content', folderLabel: 'Content Sections', variant: 'The End-of-Lease Handover Checklist', echoUsed: 'Microfibre Sweep + Eucalyptus Droplet' },
  { id: 'Content10', folder: 'content', folderLabel: 'Content Sections', variant: 'The Suburb Dispatch Manifest', echoUsed: 'Whistle Curve + Breath of Clearance' },
  { id: 'Content11', folder: 'content', folderLabel: 'Content Sections', variant: 'The Carpet & Fibre Restoration Log', echoUsed: 'Canopy Arch + Microfibre Sweep' },
  { id: 'Content12', folder: 'content', folderLabel: 'Content Sections', variant: 'The Childcare Mat & Toy Protocol', echoUsed: 'Eucalyptus Droplet + Microfibre Fold' },
  { id: 'Content13', folder: 'content', folderLabel: 'Content Sections', variant: 'The After-Hours Request Slip', echoUsed: 'Microfibre Fold + Whistle Curve' },
  { id: 'Content14', folder: 'content', folderLabel: 'Content Sections', variant: 'The Pure-Water Glass Spec Plate', echoUsed: 'Microfibre Sweep + Breath of Clearance' },
  { id: 'Content15', folder: 'content', folderLabel: 'Content Sections', variant: 'The Founder Morning Letter (2014–2026)', echoUsed: 'Eucalyptus Droplet + Whistle Curve' },

  { id: 'Card1', folder: 'cards', folderLabel: 'Cards', variant: 'Eucalyptus Dilution Batch Slip', echoUsed: 'Eucalyptus Droplet' },
  { id: 'Card2', folder: 'cards', folderLabel: 'Cards', variant: 'Keyholder Clearance Strip (Horizontal)', echoUsed: 'Microfibre Sweep' },
  { id: 'Card3', folder: 'cards', folderLabel: 'Cards', variant: 'Bio-Quarantine Card (Inverted Ink)', echoUsed: 'Microfibre Fold' },
  { id: 'Card4', folder: 'cards', folderLabel: 'Cards', variant: 'One-Line Pledge Card (Typographic)', echoUsed: 'Whistle Curve' },
  { id: 'Card5', folder: 'cards', folderLabel: 'Cards', variant: 'Suburb Dispatch Ticket (Horizontal)', echoUsed: 'Breath of Clearance' },
  { id: 'Card6', folder: 'cards', folderLabel: 'Cards', variant: 'Sunlit Studio Architectural Plate', echoUsed: 'Canopy Arch' },
  { id: 'Card7', folder: 'cards', folderLabel: 'Cards', variant: 'Tree Nation Seal (Inverted Teal)', echoUsed: 'Canopy Arch' },
  { id: 'Card8', folder: 'cards', folderLabel: 'Cards', variant: 'ISO Clinical Data Slip (Typographic)', echoUsed: 'Eucalyptus Droplet' },
  { id: 'Card9', folder: 'cards', folderLabel: 'Cards', variant: 'Tree Nation Parcel Receipt (Horizontal)', echoUsed: 'Microfibre Fold' },
  { id: 'Card10', folder: 'cards', folderLabel: 'Cards', variant: 'Dedicated Cleaner Placement (Tall-Narrow)', echoUsed: 'Breath of Clearance' },
  { id: 'Card11', folder: 'cards', folderLabel: 'Cards', variant: 'Dawn Alarm Lockup (Inverted Ink)', echoUsed: 'Whistle Curve' },
  { id: 'Card12', folder: 'cards', folderLabel: 'Cards', variant: 'Client Diagnostic Scorecard (Typographic)', echoUsed: 'Canopy Arch' },
  { id: 'Card13', folder: 'cards', folderLabel: 'Cards', variant: 'Pure-Water Window Strip (Horizontal)', echoUsed: 'Microfibre Sweep' },
  { id: 'Card14', folder: 'cards', folderLabel: 'Cards', variant: 'Wellbeing Ambassador Memo', echoUsed: 'Microfibre Fold' },
  { id: 'Card15', folder: 'cards', folderLabel: 'Cards', variant: '24h Quote Turnaround (Inverted Teal)', echoUsed: 'Breath of Clearance' },

  { id: 'Ui1', folder: 'ui', folderLabel: 'UI Atoms', variant: 'Margin Bead Nav Links', echoUsed: 'Eucalyptus Droplet' },
  { id: 'Ui2', folder: 'ui', folderLabel: 'UI Atoms', variant: 'Cloth-Tab Rail Nav Links', echoUsed: 'Microfibre Sweep' },
  { id: 'Ui3', folder: 'ui', folderLabel: 'UI Atoms', variant: 'Primary + Secondary Button Family', echoUsed: 'Breath of Clearance + Whistle Curve' },
  { id: 'Ui4', folder: 'ui', folderLabel: 'UI Atoms', variant: 'Suburb Meniscus Input Field', echoUsed: 'Eucalyptus Droplet' },
  { id: 'Ui5', folder: 'ui', folderLabel: 'UI Atoms', variant: 'Keyholder Disarm Latch Toggle', echoUsed: 'Breath of Clearance' },
  { id: 'Ui6', folder: 'ui', folderLabel: 'UI Atoms', variant: 'Fold-Corner Quality Disclosure', echoUsed: 'Microfibre Fold' },
  { id: 'Ui7', folder: 'ui', folderLabel: 'UI Atoms', variant: 'Onboarding Sequence Stepper', echoUsed: 'Eucalyptus Droplet' },
  { id: 'Ui8', folder: 'ui', folderLabel: 'UI Atoms', variant: 'Four-Zone Cloth Tab Group', echoUsed: 'Eucalyptus Droplet' },
  { id: 'Ui9', folder: 'ui', folderLabel: 'UI Atoms', variant: 'SDS Margin Note Tooltip Trigger', echoUsed: 'Breath of Clearance' },
  { id: 'Ui10', folder: 'ui', folderLabel: 'UI Atoms', variant: 'Eucalyptus Concentration Slider', echoUsed: 'Eucalyptus Droplet' },
  { id: 'Ui11', folder: 'ui', folderLabel: 'UI Atoms', variant: 'Morning Pass Sweep Progress Bar', echoUsed: 'Microfibre Sweep' },
  { id: 'Ui12', folder: 'ui', folderLabel: 'UI Atoms', variant: 'Wildcard: Colour Hamper Tag Selector', echoUsed: 'Eucalyptus Droplet' },
  { id: 'Ui13', folder: 'ui', folderLabel: 'UI Atoms', variant: 'Wildcard: 000 PPM Glass Meter', echoUsed: 'Eucalyptus Droplet' },
  { id: 'Ui14', folder: 'ui', folderLabel: 'UI Atoms', variant: 'Wildcard: Visit-to-Tree Stamp', echoUsed: 'Canopy Arch' },
  { id: 'Ui15', folder: 'ui', folderLabel: 'UI Atoms', variant: 'Wildcard: Desk Request Stamp', echoUsed: 'Microfibre Fold' },

  { id: 'Navbar1', folder: 'navbars', folderLabel: 'Navbars', variant: 'Editorial Three-Zone', echoUsed: 'Eucalyptus Droplet + Breath of Clearance' },
  { id: 'Navbar2', folder: 'navbars', folderLabel: 'Navbars', variant: 'Segmented Service Bar', echoUsed: 'Microfibre Sweep + Whistle Curve' },
  { id: 'Navbar3', folder: 'navbars', folderLabel: 'Navbars', variant: 'Minimal Studio Bar', echoUsed: 'Canopy Arch' },
  { id: 'Navbar4', folder: 'navbars', folderLabel: 'Navbars', variant: 'Mega Menu 1 · Services & Suburbs', echoUsed: 'Eucalyptus Droplet + Microfibre Fold' },
  { id: 'Navbar5', folder: 'navbars', folderLabel: 'Navbars', variant: 'Mega Menu 2 · Eco SDS & Tree Nation', echoUsed: 'Canopy Arch + Microfibre Sweep' },

  { id: 'Archive1', folder: 'blogarchives', folderLabel: 'Blog Archives', variant: 'Chronological Year Register', echoUsed: 'Eucalyptus Droplet' },
  { id: 'Archive2', folder: 'blogarchives', folderLabel: 'Blog Archives', variant: 'Type-Led Specification Index', echoUsed: 'Microfibre Sweep' },
  { id: 'Archive3', folder: 'blogarchives', folderLabel: 'Blog Archives', variant: 'Curated Monograph + Queue', echoUsed: 'Microfibre Fold + Eucalyptus Droplet' },
  { id: 'Archive4', folder: 'blogarchives', folderLabel: 'Blog Archives', variant: 'Daylight Architectural Plates', echoUsed: 'Canopy Arch' },
  { id: 'Archive5', folder: 'blogarchives', folderLabel: 'Blog Archives', variant: 'Seasonal Dispatch Bulletin', echoUsed: 'Breath of Clearance + Whistle Curve' },
  { id: 'Archive6', folder: 'blogarchives', folderLabel: 'Blog Archives', variant: 'Truganina Filing Drawer', echoUsed: 'Eucalyptus Droplet + Microfibre Fold' },
  { id: 'Archive7', folder: 'blogarchives', folderLabel: 'Blog Archives', variant: 'Client Correspondence Bundle', echoUsed: 'Whistle Curve + Microfibre Sweep' },
  { id: 'Archive8', folder: 'blogarchives', folderLabel: 'Blog Archives', variant: 'Annotated Technical Bibliography', echoUsed: 'Eucalyptus Droplet + Breath of Clearance' },
  { id: 'Archive9', folder: 'blogarchives', folderLabel: 'Blog Archives', variant: 'Suburb Precinct Plates', echoUsed: 'Canopy Arch' },
  { id: 'Archive10', folder: 'blogarchives', folderLabel: 'Blog Archives', variant: 'Two-Pane Interactive Binder', echoUsed: 'Microfibre Sweep + Microfibre Fold' },

  { id: 'Post1', folder: 'blogposts', folderLabel: 'Blog Posts', variant: 'Drop-Cap Morning Craft Essay', echoUsed: 'Canopy Arch + Whistle Curve' },
  { id: 'Post2', folder: 'blogposts', folderLabel: 'Blog Posts', variant: 'SDS Footnote Technical Monograph', echoUsed: 'Eucalyptus Droplet' },
  { id: 'Post3', folder: 'blogposts', folderLabel: 'Blog Posts', variant: 'Plate-Led Glass Visual Essay', echoUsed: 'Microfibre Sweep' },
  { id: 'Post4', folder: 'blogposts', folderLabel: 'Blog Posts', variant: 'Tree Nation Numbered Audit Report', echoUsed: 'Microfibre Fold + Breath of Clearance' },
  { id: 'Post5', folder: 'blogposts', folderLabel: 'Blog Posts', variant: '90-Day Correspondence Letter', echoUsed: 'Whistle Curve' },
  { id: 'Post6', folder: 'blogposts', folderLabel: 'Blog Posts', variant: 'Two-Column Folio Essay', echoUsed: 'Breath of Clearance + Microfibre Fold' },
  { id: 'Post7', folder: 'blogposts', folderLabel: 'Blog Posts', variant: 'Thermal Wash Technical Bulletin', echoUsed: 'Microfibre Sweep' },
  { id: 'Post8', folder: 'blogposts', folderLabel: 'Blog Posts', variant: 'Alternating Plate Visual Essay', echoUsed: 'Canopy Arch' },
  { id: 'Post9', folder: 'blogposts', folderLabel: 'Blog Posts', variant: 'End-of-Lease Handover Report', echoUsed: 'Breath of Clearance + Eucalyptus Droplet' },
  { id: 'Post10', folder: 'blogposts', folderLabel: 'Blog Posts', variant: 'Reading-Progress Restoration Chronicle', echoUsed: 'Eucalyptus Droplet + Whistle Curve' },

  { id: 'Pricing1', folder: 'pricing', folderLabel: 'Pricing', variant: 'Three-Tier Matrix', echoUsed: 'Canopy Arch + Breath of Clearance' },
  { id: 'Pricing2', folder: 'pricing', folderLabel: 'Pricing', variant: 'Cadence Estimator', echoUsed: 'Eucalyptus Droplet + Microfibre Sweep' },
  { id: 'Pricing3', folder: 'pricing', folderLabel: 'Pricing', variant: 'Specialist Scope', echoUsed: 'Microfibre Fold + Whistle Curve' },

  { id: 'Testimonial1', folder: 'testimonials', folderLabel: 'Testimonials', variant: 'Three-Column Voices', echoUsed: 'Microfibre Fold' },
  { id: 'Testimonial2', folder: 'testimonials', folderLabel: 'Testimonials', variant: 'Spotlight Switcher', echoUsed: 'Canopy Arch + Eucalyptus Droplet' },
  { id: 'Testimonial3', folder: 'testimonials', folderLabel: 'Testimonials', variant: 'Longform Ledger', echoUsed: 'Microfibre Sweep' },

  { id: 'Blog1', folder: 'blogcards', folderLabel: 'Blog Cards', variant: 'Editorial 2x2 Grid', echoUsed: 'Microfibre Fold' },
  { id: 'Blog2', folder: 'blogcards', folderLabel: 'Blog Cards', variant: 'Lead + Reading List', echoUsed: 'Canopy Arch + Microfibre Sweep' },
  { id: 'Blog3', folder: 'blogcards', folderLabel: 'Blog Cards', variant: 'Archive Index', echoUsed: 'Eucalyptus Droplet' },
  { id: 'Blog4', folder: 'blogcards', folderLabel: 'Blog Cards', variant: 'Featured Essay', echoUsed: 'Breath of Clearance' },

  { id: 'Cta1', folder: 'ctas', folderLabel: 'CTAs', variant: 'Horizontal Banner', echoUsed: 'Breath of Clearance' },
  { id: 'Cta2', folder: 'ctas', folderLabel: 'CTAs', variant: 'Dual Pathways', echoUsed: 'Microfibre Fold' },
  { id: 'Cta3', folder: 'ctas', folderLabel: 'CTAs', variant: 'Eucalyptus Accent Band', echoUsed: 'Whistle Curve' },
  { id: 'Cta4', folder: 'ctas', folderLabel: 'CTAs', variant: 'Reforestation Pledge', echoUsed: 'Canopy Arch' },

  { id: 'Footer1', folder: 'footers', folderLabel: 'Footers', variant: 'Directory Columns', echoUsed: 'Eucalyptus Droplet' },
  { id: 'Footer2', folder: 'footers', folderLabel: 'Footers', variant: 'Suburb Grid Footer', echoUsed: 'Breath of Clearance + Microfibre Sweep' },
  { id: 'Footer3', folder: 'footers', folderLabel: 'Footers', variant: 'Minimal Bar Footer', echoUsed: 'Whistle Curve' },

  { id: 'Form1', folder: 'contactforms', folderLabel: 'Contact Forms', variant: 'Split Quote Form', echoUsed: 'Breath of Clearance' },
  { id: 'Form2', folder: 'contactforms', folderLabel: 'Contact Forms', variant: 'Callback Selector', echoUsed: 'Eucalyptus Droplet + Whistle Curve' },
  { id: 'Form3', folder: 'contactforms', folderLabel: 'Contact Forms', variant: 'Site Walk Brief', echoUsed: 'Canopy Arch + Microfibre Fold' },

  { id: 'Faq1', folder: 'faqs', folderLabel: 'FAQs', variant: 'Interactive Accordion', echoUsed: 'Eucalyptus Droplet' },
  { id: 'Faq2', folder: 'faqs', folderLabel: 'FAQs', variant: 'Split Grid Answers', echoUsed: 'Breath of Clearance + Microfibre Sweep' },
  { id: 'Faq3', folder: 'faqs', folderLabel: 'FAQs', variant: 'Topic Filtered Cards', echoUsed: 'Microfibre Fold' },

  { id: 'Stats1', folder: 'stats', folderLabel: 'Stats', variant: 'Four-Column Canopy', echoUsed: 'Canopy Arch' },
  { id: 'Stats2', folder: 'stats', folderLabel: 'Stats', variant: 'Tree Nation Ledger', echoUsed: 'Microfibre Sweep' },
  { id: 'Stats3', folder: 'stats', folderLabel: 'Stats', variant: 'Client Diagnostic', echoUsed: 'Eucalyptus Droplet' },

  { id: 'Gallery1', folder: 'gallery', folderLabel: 'Gallery', variant: 'Morning Spaces Grid', echoUsed: 'Microfibre Fold' },
  { id: 'Gallery2', folder: 'gallery', folderLabel: 'Gallery', variant: 'Suburb Precinct Plate', echoUsed: 'Canopy Arch' },
  { id: 'Gallery3', folder: 'gallery', folderLabel: 'Gallery', variant: 'Surface Checklist Strip', echoUsed: 'Microfibre Sweep' },

  { id: 'Team1', folder: 'team', folderLabel: 'Team', variant: 'Leadership Grid', echoUsed: 'Canopy Arch' },
  { id: 'Team2', folder: 'team', folderLabel: 'Team', variant: 'Ambassador & Values', echoUsed: 'Breath of Clearance + Eucalyptus Droplet' },

  { id: 'LogoCloud1', folder: 'logos', folderLabel: 'Logo Clouds', variant: 'Partner Tile Grid', echoUsed: 'Microfibre Sweep' },
  { id: 'LogoCloud2', folder: 'logos', folderLabel: 'Logo Clouds', variant: 'Inline Proof Strip', echoUsed: 'Eucalyptus Droplet' },

  { id: 'Modal1', folder: 'modal', folderLabel: 'Modals', variant: 'Site Walk Dialog', echoUsed: 'Breath of Clearance + Microfibre Fold' },
  { id: 'Modal2', folder: 'modal', folderLabel: 'Modals', variant: 'Eco Impact Sheet', echoUsed: 'Canopy Arch + Whistle Curve' },

  { id: 'Auth1', folder: 'auth', folderLabel: 'Auth', variant: 'Client Magic Link', echoUsed: 'Breath of Clearance' },
  { id: 'Auth2', folder: 'auth', folderLabel: 'Auth', variant: 'Role Roster Sign-In', echoUsed: 'Eucalyptus Droplet + Microfibre Fold' },
];

export function filterSystemComponents(category: SystemCategoryId): SystemComponentEntry[] {
  if (category === 'all') return SYSTEM_COMPONENTS;
  return SYSTEM_COMPONENTS.filter((item) => item.folder === category);
}
