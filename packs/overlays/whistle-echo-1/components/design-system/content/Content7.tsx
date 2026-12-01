/* Artifact: No Lock-In Pledge Certificate | Echo: Whistle Curve along founder pledge + Breath of Clearance on agreement request | Interactions: Clicking seal toggles mutual notice-clause annotations */
'use client';

import React, { useState } from 'react';
import { ArrowUpRight, FileCheck2 } from 'lucide-react';
import { BreathButton, WhistleCurveMark } from '../echo/EchoPrimitives';

export function Content7() {
  const [expandedClause, setExpandedClause] = useState<'notice' | 'standards'>('notice');

  return (
    <section className="relative overflow-hidden rounded-3xl border border-[#DCE5E2] bg-[#F7F9F8] p-6 md:p-12">
      {/* Artifact: No Lock-In Pledge Certificate | Echo: Whistle Curve on director sign-off + Breath of Clearance on agreement download | Interactions: Toggling marginalia tabs flips between notice freedom and SLA accountability */}
      <div className="mx-auto flex max-w-5xl flex-col gap-8 lg:flex-row lg:items-start">
        {/* Main offset certificate sheet */}
        <article className="relative z-10 min-w-0 flex-[1.3] rounded-2xl border border-[#DCE5E2] bg-white p-7 md:p-10">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6ECEA] pb-4 text-xs">
            <span className="font-semibold tracking-[0.06em] text-[#166F64]">
              ARTIFACT 07 · MUTUAL SERVICE PLEDGE
            </span>
            <span className="tabular-nums text-[#526460]">EST. 2014 · MELBOURNE</span>
          </div>

          <h2 className="mt-5 text-[clamp(1.65rem,2.6vw,2.25rem)] leading-[1.15] font-semibold tracking-[-0.02em] text-[#14201E]">
            The No Lock-In Pledge Certificate
          </h2>

          <p className="mt-4 text-sm leading-[1.75] text-[#526460]">
            Traditional cleaning contracts rely on 24- or 36-month penalty clauses to hide
            inconsistent mornings. Whistle Clean Australia replaces handcuffs with open
            communication, a dedicated local cleaner, and Ivan&apos;s proactive 90-day check-in.
          </p>

          <div className="mt-6 rounded-xl border border-[#E6ECEA] bg-[#F4F8F6] p-5">
            <p className="text-xs font-semibold text-[#166F64]">
              {expandedClause === 'notice'
                ? 'Clause 01 · Mutual 14-Day Flexibility'
                : 'Clause 02 · Earned Renewal Standard'}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#14201E]">
              {expandedClause === 'notice'
                ? 'Scale visits up during busy quarters, pause across December closures, or step away with clean 14-day written notice—zero exit fees or hidden equipment buy-outs.'
                : 'If any detail misses the mark, tell Ivan directly and it is corrected before your next morning start—never passed to an anonymous call queue.'}
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#E6ECEA] pt-5">
            <div className="group inline-flex items-center gap-3 text-xs font-semibold text-[#14201E]">
              <WhistleCurveMark />
              <span>Whistle Clean Australia · South Melbourne &amp; Truganina</span>
            </div>

            <BreathButton href="#sample-agreement">
              <span>Inspect Sample Terms</span>
              <ArrowUpRight className="h-4 w-4 text-[#166F64]" aria-hidden="true" />
            </BreathButton>
          </div>
        </article>

        {/* Offset rotated seal plate + marginalia switches */}
        <aside className="min-w-0 flex-[0.7] space-y-4 lg:mt-10 lg:-ml-6 lg:z-20">
          <div className="-rotate-[1.4deg] rounded-2xl border border-[#166F64]/35 bg-[#166F64] p-6 text-white transition-transform duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:rotate-0">
            <FileCheck2 className="h-5 w-5 text-white/80" aria-hidden="true" />
            <p className="mt-3 text-xs font-medium text-white/80">LOCK-IN TERM</p>
            <p className="mt-1 text-3xl font-semibold tabular-nums">0 Months</p>
            <p className="mt-2 text-xs leading-relaxed text-white/85">
              Every Cambridge University Press, Annexa, and Fitzroy clinic morning is earned on merit.
            </p>
          </div>

          <div className="rounded-2xl border border-[#DCE5E2] bg-white p-4">
            <p className="text-[11px] font-medium tracking-[0.04em] text-[#526460]">
              READ CLAUSE MARGINALIA
            </p>
            <div className="mt-2.5 flex flex-col gap-1.5">
              <button
                type="button"
                onClick={() => setExpandedClause('notice')}
                className={`rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${
                  expandedClause === 'notice'
                    ? 'bg-[#E6F0EC] text-[#166F64]'
                    : 'text-[#526460] hover:bg-[#F7F9F8]'
                }`}
              >
                01 · 14-Day Notice &amp; Pause Freedom
              </button>
              <button
                type="button"
                onClick={() => setExpandedClause('standards')}
                className={`rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${
                  expandedClause === 'standards'
                    ? 'bg-[#E6F0EC] text-[#166F64]'
                    : 'text-[#526460] hover:bg-[#F7F9F8]'
                }`}
              >
                02 · Next-Morning Rectification SLA
              </button>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
