export type EchoCategory = 'all' | 'literal' | 'ritual' | 'wildcard';

export type EchoId =
  | 'squeegee-pass'
  | 'microfibre-fold'
  | 'eucalyptus-vapor'
  | 'checklist-notch'
  | 'sapling-ring'
  | 'parting-horizon';

export interface EchoCandidate {
  id: EchoId;
  number: string;
  name: string;
  lens: Exclude<EchoCategory, 'all'>;
  lensLabel: string;
  description: string;
  where: string;
  hover: string;
  durationMs: number;
  mockupSurfaceLabel: string;
  mockupActionLabel: string;
  mockupMeta: string;
}

export const BRAND_COLOR = '#166F64';

export const ECHO_CANDIDATES: EchoCandidate[] = [
  {
    id: 'squeegee-pass',
    number: '01',
    name: 'The Squeegee Pass',
    lens: 'literal',
    lensLabel: 'Literal Direction',
    description:
      'A 14-degree soft-edged diagonal refraction band resting quietly at the trailing edge of a surface, evoking morning light across freshly wiped glass.',
    where:
      'Primary CTAs, service overview panels, and window or glass-care feature bands.',
    hover:
      'A 14-degree luminous refraction band glides horizontally across the button face via translateX in 220ms, leaving the eucalyptus teal surface brighter and crisper.',
    durationMs: 220,
    mockupSurfaceLabel: 'Primary CTA Button',
    mockupActionLabel: 'Request a Site Walkthrough',
    mockupMeta: '24-hour quote turnaround · No lock-in',
  },
  {
    id: 'microfibre-fold',
    number: '02',
    name: 'The Microfibre Fold',
    lens: 'ritual',
    lensLabel: 'Brand Material',
    description:
      'A crisp 10px geometric folded corner at the upper-right vertex of a surface, revealing a pale eucalyptus-mineral underside tucked behind the main plane.',
    where:
      'Service cards, active booking steps, and compliance document downloads.',
    hover:
      'The upper-right folded corner peels open 1.35x while the card elevates -2px with a soft diffused shadow in 180ms.',
    durationMs: 180,
    mockupSurfaceLabel: 'Service Card Corner',
    mockupActionLabel: 'Medical & Clinic Sanitisation',
    mockupMeta: 'ISO-compliant · Colour-coded',
  },
  {
    id: 'eucalyptus-vapor',
    number: '03',
    name: 'The Eucalyptus Vapor',
    lens: 'literal',
    lensLabel: 'Literal Direction',
    description:
      'Twin curved open brackets flanking only the left and right sides of an element with zero hard top or bottom borders, framing copy with breathable space.',
    where:
      'Active navigation tabs, eco-impact callouts, and value pillars.',
    hover:
      'Both curved flanks breathe outward by 5px and deepen from 35% to 100% brand teal as a soft botanical mist fades in behind the text in 200ms.',
    durationMs: 200,
    mockupSurfaceLabel: 'Open Tab Control',
    mockupActionLabel: '90% Eucalyptus Oil Standard',
    mockupMeta: 'Biodegradable · Child & clinic safe',
  },
  {
    id: 'checklist-notch',
    number: '04',
    name: 'The Checklist Notch',
    lens: 'ritual',
    lensLabel: 'Inspection Ritual',
    description:
      'A precision 2px architectural registration tick anchored at the leading edge of a row, referencing 90-day wellbeing check-ins and white-glove sign-offs.',
    where:
      'Service directory rows, Melbourne suburb selectors, and form field confirmations.',
    hover:
      'The leading registration tick pivots smoothly into an open check angle while the row shifts 5px right onto a tinted mineral plane in 180ms.',
    durationMs: 180,
    mockupSurfaceLabel: 'Service Directory Row',
    mockupActionLabel: 'Commercial & Office Cleaning',
    mockupMeta: 'Melbourne CBD & Inner Suburbs',
  },
  {
    id: 'sapling-ring',
    number: '05',
    name: 'The Sapling Ring',
    lens: 'ritual',
    lensLabel: 'Eco Footprint',
    description:
      'An open-arc growth ring with a 60-degree breathing gap orbiting a central seed dot, uniting their 1-visit-equals-1-tree pledge with zero lock-in contracts.',
    where:
      'Discovery call CTAs, Tree-Nation reforestation counters, and onboarding steps.',
    hover:
      'The broken outer growth ring rotates 60 degrees while the central eucalyptus seed core scales 1.25x and the surface warms softly in 220ms.',
    durationMs: 220,
    mockupSurfaceLabel: 'Secondary Action',
    mockupActionLabel: 'Book 10-Min Discovery Call',
    mockupMeta: '1 cleaning visit = 1 tree planted',
  },
  {
    id: 'parting-horizon',
    number: '06',
    name: 'The Parting Horizon',
    lens: 'wildcard',
    lensLabel: 'Wild Card',
    description:
      'A whisper-thin horizontal hairline divided by a 14px center clearing along the lower threshold, expressing cleanliness by opening uninterrupted space rather than adding ink.',
    where:
      'Section thresholds, hero headlines, editorial service strips, and footer conversions.',
    hover:
      'Twin horizon hairlines glide outward 10px in opposite directions to widen the center clearing while the strip floats -2px in 200ms.',
    durationMs: 200,
    mockupSurfaceLabel: 'Section Threshold Strip',
    mockupActionLabel: 'Childcare & Early Learning Care',
    mockupMeta: 'Earth-friendly · Police-checked',
  },
];

export function filterEchoCandidates(
  candidates: EchoCandidate[],
  category: EchoCategory
): EchoCandidate[] {
  if (category === 'all') {
    return candidates;
  }
  return candidates.filter((item) => item.lens === category);
}

export function getCandidateById(
  candidates: EchoCandidate[],
  id: EchoId | null
): EchoCandidate | null {
  if (!id) return null;
  return candidates.find((item) => item.id === id) ?? null;
}

export function formatSelectionSummary(candidate: EchoCandidate | null): string {
  if (!candidate) {
    return 'No candidate shortlisted yet. Hover any live mockup above to test its motion, then reply with your pick (01–06).';
  }
  return `Shortlisted: ${candidate.number} · ${candidate.name} (${candidate.durationMs}ms). Reply with "${candidate.number}" — or describe any adjustments — to build the full design system.`;
}
