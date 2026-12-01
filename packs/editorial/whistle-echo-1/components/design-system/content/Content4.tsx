/* Artifact: 90-Day Wellbeing Check-In Dossier | Echo: Microfibre Fold on active report slip + Whistle Curve along ambassador sign-off | Interactions: Switching dossier index tabs flips forward the active check-in slip */
'use client';

import React, { useState } from 'react';
import { ClipboardCheck } from 'lucide-react';
import { MicrofibreFoldCorner, WhistleCurveMark } from '../echo/EchoPrimitives';

const CHECKINS = [
  {
    day: 'Day 07',
    title: 'First-Week Dust & Access Calibration',
    suburb: 'South Melbourne · Suite 4',
    score: '98 / 100',
    notes:
      'Adjusted early-morning swipe-card timing for basement bin access and swapped reception counter spray to lighter 1:25 eucalyptus dilution.',
    action: 'Resolved same afternoon by Ivan',
  },
  {
    day: 'Day 30',
    title: 'High-Touch Surface & Microfibre Audit',
    suburb: 'Melbourne CBD · Collins St',
    score: '100 / 100',
    notes:
      'Verified blue and green cloth separation in Level 4 tea room; scheduled bonus glass buff ahead of quarterly board review.',
    action: 'Signed off with Office Manager Leanne',
  },
  {
    day: 'Day 90',
    title: 'Seasonal Glass & Carpet Preventive Walk',
    suburb: 'Fitzroy · Clinical & Studio',
    score: '99 / 100',
    notes:
      'Flagged entry runner wear ahead of winter rain and booked pre-emptive hot-water steam pass before client ever needed to ask.',
    action: 'Proactive check-in logged · Zero lock-in',
  },
] as const;

export function Content4() {
  const [tabIdx, setTabIdx] = useState(2);
  const active = CHECKINS[tabIdx] ?? CHECKINS[0];

  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-[#F7F9F8] p-6 md:p-10">
      {/* Artifact: 90-Day Wellbeing Check-In Dossier | Echo: Microfibre Fold on layered check-in slip + Whistle Curve beside Ambassador Ivan sign-off | Interactions: Selecting dossier tabs elevates the matching slip */}
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
              ARTIFACT 04 · PROACTIVE ACCOUNTABILITY FOLDER
            </p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
              The 90-Day Wellbeing Check-In Dossier
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#526460]">
            <ClipboardCheck className="h-4 w-4 text-[#166F64]" aria-hidden="true" />
            Led by Client Wellbeing Ambassador Ivan
          </span>
        </div>

        {/* Folder index tabs */}
        <div role="tablist" aria-label="Check-in milestone" className="mt-7 flex flex-wrap gap-2 pl-2">
          {CHECKINS.map((slip, i) => {
            const selected = i === tabIdx;
            return (
              <button
                key={slip.day}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setTabIdx(i)}
                className={`rounded-t-xl border border-b-0 px-4 py-2 text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                  selected
                    ? 'relative z-20 border-[#DCE5E2] bg-white text-[#166F64]'
                    : 'border-transparent bg-[#E6ECEA]/70 text-[#526460] hover:bg-white/70 hover:text-[#14201E]'
                }`}
              >
                {slip.day} Slip
              </button>
            );
          })}
        </div>

        {/* Z-layered back sleeve + elevated front report slip */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden sm:block absolute inset-x-4 -bottom-2.5 top-3 rounded-2xl border border-[#DCE5E2] bg-[#E6F0EC]"
          />

          <article className="group relative z-10 overflow-hidden rounded-2xl border border-[#DCE5E2] bg-white p-6 pb-10 md:p-8 md:pb-12">
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#E6ECEA] pb-4">
              <div>
                <p className="text-xs font-medium text-[#166F64]">{active.suburb}</p>
                <h3 className="mt-1 text-xl font-semibold text-[#14201E]">{active.title}</h3>
              </div>
              <p className="text-2xl font-semibold tabular-nums text-[#14201E]">
                {active.score}
              </p>
            </div>

            <p className="mt-5 max-w-2xl text-sm leading-[1.7] text-[#526460]">
              {active.notes}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E6ECEA] pt-4">
              <div className="group/sign inline-flex items-center gap-3 text-xs font-medium text-[#14201E]">
                <WhistleCurveMark />
                <span>{active.action}</span>
              </div>
              <span className="text-xs text-[#526460]">
                Solves the top 30% communication &amp; 20% proactive gap
              </span>
            </div>

            <MicrofibreFoldCorner />
          </article>
        </div>
      </div>
    </section>
  );
}
