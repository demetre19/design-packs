'use client';

import {useState} from 'react';
import {motion} from 'motion/react';
import {ArrowDown, CheckCircle2, Compass, Leaf} from 'lucide-react';
import {
  BRAND_COLOR,
  ECHO_CANDIDATES,
  filterEchoCandidates,
  formatSelectionSummary,
  getCandidateById,
  type EchoCategory,
  type EchoId,
} from '@/lib/echo-candidates';
import {EchoCard} from './EchoCard';

const FILTER_OPTIONS: {value: EchoCategory; label: string}[] = [
  {value: 'all', label: 'All 6 Candidates'},
  {value: 'literal', label: 'Literal Direction'},
  {value: 'ritual', label: 'Brand Rituals & Eco'},
  {value: 'wildcard', label: 'Wild Card'},
];

export function EchoSelectionStudio() {
  const [activeFilter, setActiveFilter] = useState<EchoCategory>('all');
  const [selectedEchoId, setSelectedEchoId] = useState<EchoId | null>(null);

  const visibleCandidates = filterEchoCandidates(ECHO_CANDIDATES, activeFilter);
  const selectedCandidate = getCandidateById(ECHO_CANDIDATES, selectedEchoId);

  const handleToggleSelect = (id: EchoId) => {
    setSelectedEchoId((current) => (current === id ? null : id));
  };

  return (
    <div className="min-h-screen bg-[#F8FBFA] text-[#122623]">
      {/* Strict 3-zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-[#F8FBFA]/90 backdrop-blur-md border-b border-[#166F64]/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-4">
          <a
            href="#discovery"
            className="font-display text-lg font-semibold tracking-tight text-[#166F64] whitespace-nowrap shrink-0"
          >
            Whistle Clean
          </a>

          <nav
            aria-label="Primary sections"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#47615D]"
          >
            <a
              href="#discovery"
              className="hover:text-[#166F64] transition-colors whitespace-nowrap shrink-0"
            >
              Discovery
            </a>
            <a
              href="#direction"
              className="hover:text-[#166F64] transition-colors whitespace-nowrap shrink-0"
            >
              Direction
            </a>
            <a
              href="#echoes"
              className="hover:text-[#166F64] transition-colors whitespace-nowrap shrink-0"
            >
              Echo Candidates
            </a>
            <a
              href="#reply-note"
              className="hover:text-[#166F64] transition-colors whitespace-nowrap shrink-0"
            >
              Selection Note
            </a>
          </nav>

          <a
            href="#echoes"
            className="inline-flex items-center gap-2 rounded-lg bg-[#166F64] px-4 py-2 text-xs font-semibold text-white hover:bg-[#125B52] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Inspect Echoes</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 pb-20 pt-10 md:pt-14">
        {/* Phase 1 & 2 Compact Architectural Brief */}
        <motion.section
          id="discovery"
          initial={{opacity: 0, y: 8}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.32, ease: [0.16, 1, 0.3, 1]}}
          className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch"
        >
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#166F64]">
                Redesign Discovery & Creative Direction · Melbourne
              </p>
              <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.12] tracking-tight text-[#122623] text-balance">
                Six signature Echoes for Whistle Clean Australia.
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#39524E]">
                Founded in 2014 in Truganina with a South Melbourne studio, Whistle Clean delivers
                no-lock-in commercial, medical, childcare, and specialist cleaning using 90%
                eucalyptus-oil biodegradable formulas and colour-coded microfibre systems—planting
                one tree for every visit.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#4C6460]">
              <span className="inline-flex items-center gap-2 whitespace-nowrap">
                <span
                  aria-hidden="true"
                  className="inline-block h-3 w-3 rounded-sm"
                  style={{backgroundColor: BRAND_COLOR}}
                />
                <span>Brand Colour · {BRAND_COLOR}</span>
              </span>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <span className="whitespace-nowrap">18,200+ Trees Planted</span>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <span className="whitespace-nowrap">90-Day Wellbeing Check-ins</span>
            </div>
          </div>

          <aside
            id="direction"
            className="lg:col-span-5 rounded-2xl bg-white p-6 shadow-[0_1px_3px_rgba(18,38,35,0.04),0_10px_28px_rgba(22,111,100,0.04)] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#166F64]">
                <Compass className="h-4 w-4 shrink-0" />
                <span>Phase 2 · Creative Direction</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#2C4541]">
                Light, sunlit, and spacious—anchored by eucalyptus clarity rather than clinical
                sterility. It refuses harsh black boxes, stock-photo clutter, and SEO-stuffed
                templates in favour of soft tonal planes, gentle rounded geometry, and crisp
                typographic precision.
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-[#166F64]/10 pt-4 text-xs text-[#4C6460]">
              <span>One-word essence</span>
              <span className="font-display text-sm font-semibold text-[#166F64]">
                Breathable
              </span>
            </div>
          </aside>
        </motion.section>

        {/* Phase 3 — Echo Selection Screen */}
        <section id="echoes" className="mt-14">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between border-b border-[#166F64]/10 pb-5">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#166F64]">
                <Leaf className="h-4 w-4 shrink-0" />
                <span>Phase 3 · Candidate Echoes</span>
              </div>
              <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-[#122623]">
                Hover each live mockup to feel the signature motion
              </h2>
            </div>

            {/* Interactive Lens Filter */}
            <div
              role="group"
              aria-label="Filter Echo candidates by design lens"
              className="flex flex-wrap items-center gap-1 rounded-xl bg-[#EDF4F2] p-1"
            >
              {FILTER_OPTIONS.map((opt) => {
                const active = activeFilter === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setActiveFilter(opt.value)}
                    aria-pressed={active}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? 'bg-white text-[#166F64] shadow-xs'
                        : 'text-[#4C6460] hover:text-[#122623]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 6 Candidate Cards Grid */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {visibleCandidates.map((candidate) => (
              <EchoCard
                key={candidate.id}
                candidate={candidate}
                isSelected={selectedEchoId === candidate.id}
                onSelect={handleToggleSelect}
              />
            ))}
          </div>
        </section>

        {/* Bottom Reply Note */}
        <section
          id="reply-note"
          className="mt-12 rounded-2xl bg-white px-6 py-6 shadow-[0_1px_3px_rgba(18,38,35,0.04),0_8px_24px_rgba(22,111,100,0.04)] flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-start gap-3.5">
            <CheckCircle2 className="h-5 w-5 text-[#166F64] shrink-0 mt-0.5" />
            <div>
              <h2 className="font-display text-base font-semibold text-[#122623]">
                Next Step · Reply with Your Pick
              </h2>
              <p className="mt-1 text-sm text-[#39524E]" data-testid="selection-summary">
                {formatSelectionSummary(selectedCandidate)}
              </p>
            </div>
          </div>
          {selectedCandidate && (
            <button
              type="button"
              onClick={() => setSelectedEchoId(null)}
              className="self-start sm:self-center rounded-lg px-3.5 py-2 text-xs font-medium text-[#4C6460] hover:bg-[#EDF4F2] hover:text-[#122623] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              Clear Shortlist
            </button>
          )}
        </section>
      </main>
    </div>
  );
}
