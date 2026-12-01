/* Artifact: Founder's Morning Letter (2014–2026) | Echo: Eucalyptus Droplet beside core values + Whistle Curve on letter signature | Interactions: Selecting any core value bead highlights how it shapes daily Melbourne cleaning practice */
'use client';

import React, { useState } from 'react';
import { BRAND } from '@/lib/whistle-brand';
import { EucalyptusDroplet, WhistleCurveMark } from '../echo/EchoPrimitives';

const VALUES = [
  {
    name: 'Love',
    practice: 'Care applied to the quiet corners no one checks—behind espresso machines and clinic skirting.',
  },
  {
    name: 'Trust',
    practice: 'Police-checked dedicated cleaners holding keys and alarm codes with long-term consistency.',
  },
  {
    name: 'Growth',
    practice: 'Continuous training in Truganina so cleaners build pride, mastery, and stable careers.',
  },
  {
    name: 'Integrity',
    practice: 'Zero lock-in contracts—if you ever ask for a change, we step up rather than point to fine print.',
  },
  {
    name: 'Contribution',
    practice: '18,200+ trees planted with Tree Nation so every workplace clean restores land beyond our walls.',
  },
] as const;

export function Content15() {
  const [valueName, setValueName] = useState<string>(VALUES[3].name);
  const active = VALUES.find((v) => v.name === valueName) ?? VALUES[3];

  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-[#F7F9F8] p-6 md:p-12">
      {/* Artifact: Founder's Morning Letter | Echo: Eucalyptus Droplet beside interactive values + Whistle Curve on sign-off | Interactions: Clicking any of the five founding values inspects its operational meaning */}
      <div className="mx-auto flex max-w-5xl flex-col gap-10 lg:flex-row lg:items-start">
        {/* Left narrow marginalia rail */}
        <aside className="min-w-0 flex-[0.45] border-b border-[#DCE5E2] pb-6 lg:border-r lg:border-b-0 lg:pr-8 lg:pb-0">
          <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
            ARTIFACT 15 · FOUNDED {BRAND.founded}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[#526460]">
            Truganina HQ · South Melbourne Studio
          </p>

          <p className="mt-6 text-[11px] font-semibold tracking-[0.04em] text-[#14201E]">
            FIVE VALUES IN PRACTICE
          </p>
          <div className="mt-2.5 space-y-1.5">
            {VALUES.map((val) => {
              const selected = val.name === valueName;
              return (
                <button
                  key={val.name}
                  type="button"
                  onClick={() => setValueName(val.name)}
                  className={`group flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${
                    selected
                      ? 'bg-white text-[#166F64] font-semibold'
                      : 'text-[#526460] hover:bg-white/70 hover:text-[#14201E]'
                  }`}
                >
                  <EucalyptusDroplet active={selected} />
                  <span>{val.name}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 rounded-xl border border-[#DCE5E2] bg-white p-3.5 text-xs text-[#526460]">
            <p className="font-semibold text-[#166F64]">{active.name}</p>
            <p className="mt-1 leading-relaxed">{active.practice}</p>
          </div>
        </aside>

        {/* Right two-column editorial prose letter */}
        <article className="min-w-0 flex-1">
          <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
            The Founder&apos;s Morning Letter (2014–2026)
          </h2>

          <div className="mt-5 gap-8 text-sm leading-[1.75] text-[#526460] md:columns-2">
            <p className="mb-4">
              When we started Whistle Clean Australia in 2014, Melbourne workplaces told a
              remarkably consistent story. Thirty percent wished their cleaners communicated
              openly, twenty-five percent worried about who held their keys, and twenty percent
              wanted someone proactive instead of reactive.
            </p>
            <p className="mb-4">
              We decided early that we would never trap a client inside a 36-month contract,
              and we would never leave synthetic chemical haze on a timber desk or childcare
              play mat. Ninety percent eucalyptus oil blends and biodegradable bags became our
              baseline—not an optional upgrade.
            </p>
            <p className="mb-4">
              That decision also meant looking after the people holding the cloths. Dedicated
              local teams, clear colour-coded training, and 90-day check-ins with Ivan let our
              clients walk in at 8:00 AM to sunlit clarity—while planting one tree per visit
              through Tree Nation.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#DCE5E2] pt-5">
            <div className="group inline-flex items-center gap-3 text-xs font-semibold text-[#14201E]">
              <WhistleCurveMark />
              <span>Whistle Clean Australia · Clean Spaces, Empowered People</span>
            </div>
            <span className="text-xs tabular-nums text-[#526460]">
              {BRAND.officeAddress}
            </span>
          </div>
        </article>
      </div>
    </section>
  );
}
