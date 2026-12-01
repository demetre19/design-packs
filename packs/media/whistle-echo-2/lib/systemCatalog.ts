import type { EchoId } from './echoes';

export type PromptGroupId =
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

export interface SystemGroupMeta {
  id: PromptGroupId;
  prompt:
    | 'Prompt 1 · Base System'
    | 'Prompt 2 · Content Sections'
    | 'Prompt 3 · Cards'
    | 'Prompt 4 · Interactive UI'
    | 'Prompt 5 · Editorial Publishing';
  folder: string;
  label: string;
  count: number;
  componentNames: readonly string[];
}

export const FOUNDATION_SPEC = {
  brandWorld:
    '7:30 AM in a sun-filled Fitzroy studio before the team arrives — cool eucalyptus in the air, freshly wiped pale timber, spotless glass, and quiet order ready for the day’s work.',
  oneWord: 'Clarity',
  directionSummary:
    'This system feels like stepping into a sunlit Melbourne studio just after a morning eco-clean: bright, spacious, and effortlessly orderly, anchored by #166F64 eucalyptus teal against airy mineral whites and soft botanical neutrals. It pairs generous breathing room with quiet precision—soft rounded forms, weightless transitions, and zero harsh borders or clutter—leaving every visitor with one immediate impression: Clarity.',
  echoSystemSummary:
    'Instead of forcing a single repetitive motif onto every element, Whistle Clean distributes all six signature Echoes from Phase 3 by purpose across the 115 components—preserving the bright, clean, tactile studio feel across every surface.',
  echoName: 'Six-Echo Clarity System',
  echoDescription:
    'Six coordinated brand devices (#166F64): 01 The Squeegee Pass (lateral clear sweep), 02 The Eucalyptus Plume (soft botanical corner bloom), 03 The Microfibre Fold (tucked bottom-right cloth fold), 04 The 90-Day Calibration (flanking open-air margin brackets), 05 The Sunlit Threshold (18-degree morning light shaft), and 06 The Breath Mark (twin open arcs).',
  palette: [
    { role: 'Ground', name: 'Morning Mineral White', hex: '#F6F9F8' },
    { role: 'Surface', name: 'Crisp Studio White', hex: '#FFFFFF' },
    { role: 'Sunlit Wash', name: 'Eucalyptus Morning Tint', hex: '#E1EEEC' },
    { role: 'Ink', name: 'Deep Eucalyptus Charcoal', hex: '#132A26' },
    { role: 'Accent', name: 'Whistle Clean Eucalyptus', hex: '#166F64' },
  ],
  typography: {
    family: 'Plus Jakarta Sans',
    voices: [
      'Display: clamp(2rem, 4vw, 3.5rem) · weight 600 · tracking -0.025em · sentence case',
      'Editorial Index / Label: 11–12px · weight 600 · tracking +0.14em · uppercase · tabular-nums',
      'Body Prose: 15–16px · weight 400 · tracking 0em · leading 1.65',
    ],
  },
  motionLanguage:
    'Each Echo obeys its tuned studio cadence (240–420ms, cubic-bezier(0.16, 1, 0.3, 1) or cubic-bezier(0.22, 1, 0.36, 1)). Strictly one effect at a time per DOM element—never stacking multiple simultaneous transitions on one node.',
} as const;

export const COMPONENT_ECHO_MAP: Record<string, EchoId> = {
  // Prompt 1 · Base System (50)
  Hero1: 'sunlit-threshold',
  Hero2: 'microfibre-fold',
  Hero3: 'ninety-day-calibration',
  Hero4: 'eucalyptus-plume',
  Hero5: 'squeegee-pass',
  Feature1: 'microfibre-fold',
  Feature2: 'eucalyptus-plume',
  Feature3: 'squeegee-pass',
  Feature4: 'ninety-day-calibration',
  Feature5: 'sunlit-threshold',
  Pricing1: 'ninety-day-calibration',
  Pricing2: 'squeegee-pass',
  Pricing3: 'microfibre-fold',
  Testimonial1: 'sunlit-threshold',
  Testimonial2: 'breath-mark',
  Testimonial3: 'eucalyptus-plume',
  Blog1: 'eucalyptus-plume',
  Blog2: 'microfibre-fold',
  Blog3: 'sunlit-threshold',
  Blog4: 'breath-mark',
  Cta1: 'squeegee-pass',
  Cta2: 'microfibre-fold',
  Cta3: 'ninety-day-calibration',
  Cta4: 'eucalyptus-plume',
  Footer1: 'microfibre-fold',
  Footer2: 'ninety-day-calibration',
  Footer3: 'eucalyptus-plume',
  Navbar1: 'squeegee-pass',
  Navbar2: 'ninety-day-calibration',
  Navbar3: 'breath-mark',
  Form1: 'squeegee-pass',
  Form2: 'ninety-day-calibration',
  Form3: 'microfibre-fold',
  Faq1: 'ninety-day-calibration',
  Faq2: 'breath-mark',
  Faq3: 'microfibre-fold',
  Stats1: 'ninety-day-calibration',
  Stats2: 'eucalyptus-plume',
  Stats3: 'sunlit-threshold',
  Gallery1: 'sunlit-threshold',
  Gallery2: 'breath-mark',
  Gallery3: 'microfibre-fold',
  Team1: 'sunlit-threshold',
  Team2: 'eucalyptus-plume',
  LogoCloud1: 'eucalyptus-plume',
  LogoCloud2: 'ninety-day-calibration',
  Modal1: 'squeegee-pass',
  Modal2: 'microfibre-fold',
  Auth1: 'breath-mark',
  Auth2: 'microfibre-fold',

  // Prompt 2 · Content Sections (15)
  Content1: 'sunlit-threshold',
  Content2: 'microfibre-fold',
  Content3: 'ninety-day-calibration',
  Content4: 'eucalyptus-plume',
  Content5: 'breath-mark',
  Content6: 'eucalyptus-plume',
  Content7: 'microfibre-fold',
  Content8: 'squeegee-pass',
  Content9: 'sunlit-threshold',
  Content10: 'ninety-day-calibration',
  Content11: 'eucalyptus-plume',
  Content12: 'squeegee-pass',
  Content13: 'sunlit-threshold',
  Content14: 'breath-mark',
  Content15: 'ninety-day-calibration',

  // Prompt 3 · Record Cards (15)
  Card1: 'squeegee-pass',
  Card2: 'microfibre-fold',
  Card3: 'eucalyptus-plume',
  Card4: 'sunlit-threshold',
  Card5: 'ninety-day-calibration',
  Card6: 'sunlit-threshold',
  Card7: 'eucalyptus-plume',
  Card8: 'microfibre-fold',
  Card9: 'breath-mark',
  Card10: 'microfibre-fold',
  Card11: 'squeegee-pass',
  Card12: 'ninety-day-calibration',
  Card13: 'eucalyptus-plume',
  Card14: 'breath-mark',
  Card15: 'sunlit-threshold',

  // Prompt 4 · Interactive UI Atoms (15)
  Ui1: 'ninety-day-calibration',
  Ui2: 'squeegee-pass',
  Ui3: 'squeegee-pass',
  Ui4: 'eucalyptus-plume',
  Ui5: 'squeegee-pass',
  Ui6: 'sunlit-threshold',
  Ui7: 'microfibre-fold',
  Ui8: 'ninety-day-calibration',
  Ui9: 'breath-mark',
  Ui10: 'eucalyptus-plume',
  Ui11: 'ninety-day-calibration',
  Ui12: 'squeegee-pass',
  Ui13: 'microfibre-fold',
  Ui14: 'eucalyptus-plume',
  Ui15: 'breath-mark',

  // Prompt 5 · Editorial Publishing (20)
  Archive1: 'ninety-day-calibration',
  Archive2: 'breath-mark',
  Archive3: 'squeegee-pass',
  Archive4: 'microfibre-fold',
  Archive5: 'eucalyptus-plume',
  Archive6: 'sunlit-threshold',
  Archive7: 'squeegee-pass',
  Archive8: 'sunlit-threshold',
  Archive9: 'microfibre-fold',
  Archive10: 'eucalyptus-plume',
  Post1: 'squeegee-pass',
  Post2: 'ninety-day-calibration',
  Post3: 'eucalyptus-plume',
  Post4: 'microfibre-fold',
  Post5: 'sunlit-threshold',
  Post6: 'sunlit-threshold',
  Post7: 'squeegee-pass',
  Post8: 'ninety-day-calibration',
  Post9: 'breath-mark',
  Post10: 'microfibre-fold',
};

export const SYSTEM_GROUPS: readonly SystemGroupMeta[] = [
  { id: 'heroes', prompt: 'Prompt 1 · Base System', folder: 'heroes', label: 'Heroes', count: 5, componentNames: ['Hero1', 'Hero2', 'Hero3', 'Hero4', 'Hero5'] },
  { id: 'features', prompt: 'Prompt 1 · Base System', folder: 'features', label: 'Features', count: 5, componentNames: ['Feature1', 'Feature2', 'Feature3', 'Feature4', 'Feature5'] },
  { id: 'pricing', prompt: 'Prompt 1 · Base System', folder: 'pricing', label: 'Pricing', count: 3, componentNames: ['Pricing1', 'Pricing2', 'Pricing3'] },
  { id: 'testimonials', prompt: 'Prompt 1 · Base System', folder: 'testimonials', label: 'Testimonials', count: 3, componentNames: ['Testimonial1', 'Testimonial2', 'Testimonial3'] },
  { id: 'blogcards', prompt: 'Prompt 1 · Base System', folder: 'blogcards', label: 'Blog Cards', count: 4, componentNames: ['Blog1', 'Blog2', 'Blog3', 'Blog4'] },
  { id: 'ctas', prompt: 'Prompt 1 · Base System', folder: 'ctas', label: 'CTAs', count: 4, componentNames: ['Cta1', 'Cta2', 'Cta3', 'Cta4'] },
  { id: 'footers', prompt: 'Prompt 1 · Base System', folder: 'footers', label: 'Footers', count: 3, componentNames: ['Footer1', 'Footer2', 'Footer3'] },
  { id: 'navbars', prompt: 'Prompt 1 · Base System', folder: 'navbars', label: 'Navbars', count: 3, componentNames: ['Navbar1', 'Navbar2', 'Navbar3'] },
  { id: 'contactforms', prompt: 'Prompt 1 · Base System', folder: 'contactforms', label: 'Contact Forms', count: 3, componentNames: ['Form1', 'Form2', 'Form3'] },
  { id: 'faqs', prompt: 'Prompt 1 · Base System', folder: 'faqs', label: 'FAQs', count: 3, componentNames: ['Faq1', 'Faq2', 'Faq3'] },
  { id: 'stats', prompt: 'Prompt 1 · Base System', folder: 'stats', label: 'Stats', count: 3, componentNames: ['Stats1', 'Stats2', 'Stats3'] },
  { id: 'gallery', prompt: 'Prompt 1 · Base System', folder: 'gallery', label: 'Gallery', count: 3, componentNames: ['Gallery1', 'Gallery2', 'Gallery3'] },
  { id: 'team', prompt: 'Prompt 1 · Base System', folder: 'team', label: 'Team', count: 2, componentNames: ['Team1', 'Team2'] },
  { id: 'logos', prompt: 'Prompt 1 · Base System', folder: 'logos', label: 'Logo Clouds', count: 2, componentNames: ['LogoCloud1', 'LogoCloud2'] },
  { id: 'modal', prompt: 'Prompt 1 · Base System', folder: 'modal', label: 'Modals', count: 2, componentNames: ['Modal1', 'Modal2'] },
  { id: 'auth', prompt: 'Prompt 1 · Base System', folder: 'auth', label: 'Auth', count: 2, componentNames: ['Auth1', 'Auth2'] },
  { id: 'content', prompt: 'Prompt 2 · Content Sections', folder: 'content', label: 'Content Artifacts', count: 15, componentNames: Array.from({ length: 15 }, (_, i) => `Content${i + 1}`) },
  { id: 'cards', prompt: 'Prompt 3 · Cards', folder: 'cards', label: 'Record Cards', count: 15, componentNames: Array.from({ length: 15 }, (_, i) => `Card${i + 1}`) },
  { id: 'ui', prompt: 'Prompt 4 · Interactive UI', folder: 'ui', label: 'Interactive Atoms', count: 15, componentNames: Array.from({ length: 15 }, (_, i) => `Ui${i + 1}`) },
  { id: 'blogarchives', prompt: 'Prompt 5 · Editorial Publishing', folder: 'blogarchives', label: 'Blog Archives', count: 10, componentNames: Array.from({ length: 10 }, (_, i) => `Archive${i + 1}`) },
  { id: 'blogposts', prompt: 'Prompt 5 · Editorial Publishing', folder: 'blogposts', label: 'Blog Posts', count: 10, componentNames: Array.from({ length: 10 }, (_, i) => `Post${i + 1}`) },
] as const;

export function getTotalComponentCount(): number {
  return SYSTEM_GROUPS.reduce((sum, group) => sum + group.count, 0);
}
