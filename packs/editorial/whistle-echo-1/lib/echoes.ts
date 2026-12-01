export type EchoLens = 'all' | 'kept' | 'new';

export interface EchoCandidate {
  id: string;
  number: string;
  name: string;
  lens: Exclude<EchoLens, 'all'>;
  lensLabel: string;
  origin: string;
  description: string;
  where: string;
  hoverDescription: string;
  durationMs: number;
  easing: string;
}

export const BRAND_ACCENT = '#166F64';

export const ECHO_CANDIDATES: EchoCandidate[] = [
  {
    id: 'breath-of-clearance',
    number: '01',
    name: 'The Breath of Clearance',
    lens: 'kept',
    lensLabel: 'Kept Pick · Spatial',
    origin: 'Fresh air and light opening a tight margin without hard lines',
    description:
      'A pair of soft, rounded-cap 1.5px corner apertures in muted eucalyptus teal that frame an action with generous breathing room rather than enclosing it in a rigid box.',
    where: 'Primary CTAs, hero headlines, and section header thresholds',
    hoverDescription:
      'The surrounding hairline apertures part 4px outward as a whisper-light eucalyptus wash fills the surface and the arrow glides forward in 220ms.',
    durationMs: 220,
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
  },
  {
    id: 'microfibre-sweep',
    number: '02',
    name: 'The Microfibre Sweep',
    lens: 'kept',
    lensLabel: 'Kept Pick · Tool',
    origin: 'A single, streak-free pass of colour-coded microfibre cloth',
    description:
      'A compact 6px vertical cloth-tab anchored cleanly inside the leading edge of a row or button, paired with an angled 12-degree dry-sheen plane.',
    where: 'Service catalogue rows, interactive cards, and primary buttons',
    hoverDescription:
      'A single 12-degree translucent sheen passes cleanly left-to-right across the surface once while the leading cloth-tab locks into full #166F64 focus in 260ms.',
    durationMs: 260,
    easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
  },
  {
    id: 'microfibre-fold',
    number: '03',
    name: 'The Microfibre Fold',
    lens: 'new',
    lensLabel: 'New · Material Craft',
    origin: 'Neatly folded colour-coded microfibre cloths tucked at the corner',
    description:
      'A softly curved 14px corner fold in tinted #166F64 tucked neatly into the bottom-right corner of rounded cards, echoing Whistle Clean’s colour-coded microfibre system.',
    where: 'Service cards, medical & childcare standards, and secondary CTAs',
    hoverDescription:
      'The softly curved bottom-right corner fold swells smoothly into solid #166F64 while the tucked arrow shifts cleanly upward and right in 220ms.',
    durationMs: 220,
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
  },
  {
    id: 'eucalyptus-droplet',
    number: '04',
    name: 'The Eucalyptus Droplet',
    lens: 'kept',
    lensLabel: 'Kept Pick · Material',
    origin: '90% eucalyptus oil disinfectant meeting clear water surface tension',
    description:
      'A quiet 6px organic eucalyptus bead seated inline beside active labels and navigation markers, completely still at rest with zero pulsing.',
    where: 'Active category tabs, Tree Nation impact counters, and inline links',
    hoverDescription:
      'The eucalyptus bead settles into a soft horizontal meniscus while a single hairline surface-tension ring expands outward to 22px and fades in 240ms.',
    durationMs: 240,
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
  },
  {
    id: 'canopy-arch',
    number: '05',
    name: 'The Canopy Arch',
    lens: 'new',
    lensLabel: 'New · Tree Nation',
    origin: 'One tree planted per visit expressed as a soft arched canopy crest',
    description:
      'A gentle, softly curved eucalyptus canopy crest resting cleanly along the top crown of impact cards and trust blocks without hard edges.',
    where: 'Tree Nation counters, sustainability credentials, and testimonial proofs',
    hoverDescription:
      'The soft top canopy arc widens smoothly outward into a light eucalyptus tint while the Tree Nation metric shifts into crisp #166F64 focus in 230ms.',
    durationMs: 230,
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
  },
  {
    id: 'whistle-curve',
    number: '06',
    name: 'The Whistle Curve',
    lens: 'new',
    lensLabel: 'New · Wild-Card',
    origin: 'Clean as a whistle — a smooth, friendly breeze wave beside direct actions',
    description:
      'A rounded double-curve air stroke in soft #166F64 tucked quietly beside discovery call actions and inline invitations, completely still at rest.',
    where: 'Discovery call CTAs, direct phone actions, and booking step transitions',
    hoverDescription:
      'The primary breeze curve glides 4px forward as a soft secondary harmonic curve fades cleanly alongside it in 240ms.',
    durationMs: 240,
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
  },
];

export function filterEchoCandidates(
  candidates: EchoCandidate[],
  lens: EchoLens
): EchoCandidate[] {
  if (lens === 'all') {
    return candidates;
  }
  return candidates.filter((item) => item.lens === lens);
}

export function getEchoById(
  candidates: EchoCandidate[],
  id: string | null
): EchoCandidate | null {
  if (!id) return null;
  return candidates.find((item) => item.id === id) ?? null;
}

export function formatPickReplyPrompt(selected: EchoCandidate | null): string {
  if (!selected) {
    return 'Reply in chat with the number or name of the Echo you want to build the Whistle Clean Australia design system around (or note any refinements to timing, weight, or placement).';
  }
  return `Selected Echo: ${selected.number}. ${selected.name} (${selected.durationMs}ms). Reply with "${selected.number}" or "${selected.name}" in chat to lock this Echo in and proceed to building the design system.`;
}
