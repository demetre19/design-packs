export type EchoId =
  | 'squeegee-pass'
  | 'eucalyptus-plume'
  | 'microfibre-fold'
  | 'ninety-day-calibration'
  | 'sunlit-threshold'
  | 'breath-mark';

export interface EchoCandidate {
  id: EchoId;
  number: string;
  name: string;
  tag: string;
  description: string;
  where: string;
  hoverDescription: string;
  durationMs: number;
  easing: string;
}

export const BRAND_DIRECTION = {
  colorHex: '#166F64',
  colorName: 'Eucalyptus Deep Teal',
  oneWord: 'Clarity',
  worldSentence:
    '7:30 AM in a sun-filled Fitzroy studio before the team arrives — cool eucalyptus in the air, freshly wiped pale timber, spotless glass, and quiet order ready for the day’s work.',
  directionParagraph:
    'This redesign should feel like stepping into a sunlit Melbourne studio just after a morning eco-clean: bright, spacious, and effortlessly orderly, anchored by #166F64 eucalyptus teal against airy mineral whites and soft botanical neutrals. It pairs generous breathing room with quiet precision—soft rounded forms, weightless transitions, and zero harsh borders or visual clutter. It refuses to look like a loud, keyword-stuffed SEO template, a sterile hospital brochure, or a generic dark-teal corporate box—leaving every visitor with one immediate impression: Clarity.',
} as const;

export const ECHO_CANDIDATES: readonly EchoCandidate[] = [
  {
    id: 'squeegee-pass',
    number: '01',
    name: 'The Squeegee Pass',
    tag: 'Literal Direction · Glass & Clear Surface',
    description:
      'A feather-soft 2px #166F64 blade edge rests flush along the left border of an element and wipes smoothly across the surface to leave crisp, unobstructed clarity.',
    where: 'Primary CTAs, featured service cards, and quote-step triggers.',
    hoverDescription:
      'The soft vertical #166F64 blade sweeps left-to-right across the surface over 320ms, clearing a luminous eucalyptus surface underneath.',
    durationMs: 320,
    easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
  },
  {
    id: 'eucalyptus-plume',
    number: '02',
    name: 'The Eucalyptus Plume',
    tag: 'Botanical Eco · Soft Diffusion',
    description:
      'A translucent #166F64 botanical meniscus nestles softly in the top-right corner at rest and diffuses outward without hard edges or rigid boxes.',
    where: 'Tree-Nation sustainability metrics, eco-product callouts, and secondary buttons.',
    hoverDescription:
      'The corner eucalyptus tint blooms concentrically across the rounded surface over 380ms while gently lifting the foreground icon and label.',
    durationMs: 380,
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
  },
  {
    id: 'microfibre-fold',
    number: '03',
    name: 'The Microfibre Fold',
    tag: 'Material Craft · Colour-Coded Cloths',
    description:
      'A softly curved 14px corner fold in tinted #166F64 tucks neatly into the bottom-right corner of rounded cards, echoing Whistle Clean’s colour-coded microfibre system.',
    where: 'Service rows, suburb coverage cards, and medical or childcare compliance tiles.',
    hoverDescription:
      'The tucked corner fold lifts and expands diagonally by 4px over 240ms, revealing a directional cue like turning over a fresh cloth.',
    durationMs: 240,
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
  },
  {
    id: 'ninety-day-calibration',
    number: '04',
    name: 'The 90-Day Calibration',
    tag: 'Spaciousness + Precision · Open Brackets',
    description:
      'Two soft-capped 2.5px #166F64 margin ticks flank the left and right edges of content in open space, creating calibrated precision without enclosing boxes.',
    where: 'Navigation active states, section thresholds, consultation CTAs, and process steps.',
    hoverDescription:
      'Both rounded #166F64 flanking ticks glide outward by 6px each over 260ms, expanding the negative space around the label while washing the centre in soft mist.',
    durationMs: 260,
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
  },
  {
    id: 'sunlit-threshold',
    number: '05',
    name: 'The Sunlit Threshold',
    tag: 'Atmosphere · Light & Harmony',
    description:
      'A soft-edged 18-degree shaft of morning daylight crosses the left third of a pale #166F64-tinted mineral surface at rest with zero hard lines.',
    where: 'Hero callout, client testimonial strips, section transitions, and the Our Why story.',
    hoverDescription:
      'The diagonal shaft of clear light glides smoothly across 130% of the surface width over 420ms while the card floats upward by 2px.',
    durationMs: 420,
    easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
  },
  {
    id: 'breath-mark',
    number: '06',
    name: 'The Breath Mark',
    tag: 'Wild-Card · Whistle & Oxygen',
    description:
      'Two opposing #166F64 curved arcs with open top and bottom apertures frame a leading action glyph, remaining open and breathable rather than closing into a rigid ring.',
    where: 'Interactive buttons, active tab indicators, and video testimonial play triggers.',
    hoverDescription:
      'The twin curved #166F64 arcs expand by 18% and rotate 45 degrees over 280ms as the inner glyph glides 2px forward.',
    durationMs: 280,
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
  },
] as const;

export function getEchoById(id: EchoId | null): EchoCandidate | undefined {
  if (!id) return undefined;
  return ECHO_CANDIDATES.find((candidate) => candidate.id === id);
}

export function buildReplyPrompt(id: EchoId | null): string {
  const match = getEchoById(id);
  if (!match) {
    return 'Reply in chat with the candidate number or name you want to build with (e.g. "01 — The Squeegee Pass"), plus any adjustments.';
  }
  return `Selected for review: ${match.number} — ${match.name}. Reply in chat with "${match.number}" (or tell me how you would like to tweak it) to lock this Echo in and move to building the full site.`;
}
