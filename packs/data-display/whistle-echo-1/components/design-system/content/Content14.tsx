/* Artifact: Pure-Water Glass Spec Plate | Echo: Microfibre Sweep light pass across glass panes + Breath of Clearance on inspection trigger | Interactions: Hovering or switching glass elevation tiers glides clarity sheen across layered panes */
'use client';

import React, { useState } from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { BreathButton, SweepSheenOverlay } from '../echo/EchoPrimitives';

const GLASS_TIERS = [
  {
    id: 'ground',
    label: 'Street-Level Storefronts',
    ppm: '000 PPM Deionised',
    clarity: '99.4% Light Pass',
    spec: 'Morning squeegee & microfibre edge dry for Fitzroy, South Melbourne & CBD foyers.',
  },
  {
    id: 'atrium',
    label: 'Double-Height Partition & Atrium Glass',
    ppm: '000 PPM Pure Pole',
    clarity: 'Zero Mineral Rings',
    spec: 'Carbon-fibre water-fed pole eliminates ladders indoors and evaporates spot-free.',
  },
  {
    id: 'external',
    label: 'Multi-Storey Facade Panes',
    ppm: 'Insured High-Access',
    clarity: 'Quarterly Program',
    spec: 'Scheduled outside office hours with full public liability and strata sign-off.',
  },
] as const;

export function Content14() {
  const [activeGlass, setActiveGlass] = useState<string>(GLASS_TIERS[1].id);
  const current = GLASS_TIERS.find((g) => g.id === activeGlass) ?? GLASS_TIERS[1];

  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-10">
      {/* Artifact: Pure-Water Glass Spec Plate | Echo: Microfibre Sweep gliding across overlapping translucent panes + Breath of Clearance CTA | Interactions: Selecting pane layers reveals pure-water PPM rating */}
      <div className="flex flex-col gap-8 lg:flex-row lg:items-center">
        {/* Stacked translucent glass panes */}
        <div className="relative min-w-0 flex-[1.05] pt-6 pl-2">
          <div
            aria-hidden="true"
            className="absolute top-0 right-6 left-10 h-52 rounded-2xl border border-[#DCE5E2] bg-[#E6F0EC]/45"
          />
          <div
            tabIndex={0}
            className="group relative z-10 overflow-hidden rounded-2xl border border-[#DCE5E2] bg-[#F7F9F8]/95 p-6 backdrop-blur-sm focus-visible:outline-2 focus-visible:outline-[#166F64]"
          >
            <SweepSheenOverlay />
            <div className="relative z-10 flex items-center justify-between text-xs text-[#166F64]">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {current.ppm}
              </span>
              <span className="tabular-nums font-medium">{current.clarity}</span>
            </div>

            <div className="relative z-10 mt-6 border-y border-dashed border-[#DCE5E2] py-6">
              <p className="text-xl font-semibold tracking-[-0.02em] text-[#14201E]">
                {current.label}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#526460]">
                {current.spec}
              </p>
            </div>

            <div className="relative z-10 mt-4 flex items-center justify-between text-[11px] tabular-nums text-[#526460]">
              <span>TAP WATER: ~180 PPM</span>
              <span className="font-semibold text-[#166F64]">WHISTLE PURE: 000 PPM</span>
            </div>
          </div>
        </div>

        {/* Right glass spec selector & CTA */}
        <div className="min-w-0 flex-[0.95]">
          <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
            ARTIFACT 14 · COMMERCIAL GLAZING SPEC
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
            The Pure-Water Glass Spec Plate
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#526460]">
            Deionised filtration removes dissolved calcium and chlorine before droplets touch
            architectural glass—leaving zero streaks as Melbourne sunlight hits.
          </p>

          <div className="mt-5 space-y-2">
            {GLASS_TIERS.map((tier) => (
              <button
                key={tier.id}
                type="button"
                onClick={() => setActiveGlass(tier.id)}
                className={`flex w-full items-center justify-between rounded-xl border px-4 py-2.5 text-left text-xs font-medium transition-colors cursor-pointer ${
                  tier.id === activeGlass
                    ? 'border-[#166F64] bg-[#F4F8F6] text-[#14201E]'
                    : 'border-[#E6ECEA] bg-white text-[#526460] hover:text-[#14201E]'
                }`}
              >
                <span>{tier.label}</span>
                <span className="tabular-nums text-[#166F64]">{tier.ppm}</span>
              </button>
            ))}
          </div>

          <div className="mt-6">
            <BreathButton href="#windows">
              <span>Request Glass Audit</span>
              <ArrowUpRight className="h-4 w-4 text-[#166F64]" aria-hidden="true" />
            </BreathButton>
          </div>
        </div>
      </div>
    </section>
  );
}
