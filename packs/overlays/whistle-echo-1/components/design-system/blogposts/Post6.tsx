/* Artifact: Founding Philosophy Two-Column Folio Essay | Echo: Breath of Clearance on essay opening CTA + Microfibre Fold on closing folio card | Interactions: Hovering folio summary reveals founding 2014 core values breakdown */
import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { LONGFORM_PARAGRAPHS } from '@/lib/editorial-data';
import { BreathButton, MicrofibreFoldCorner } from '../echo/EchoPrimitives';

export function Post6() {
  return (
    <article className="rounded-3xl border border-[#DCE5E2] bg-[#F7F9F8] p-6 md:p-14">
      {/* Artifact: Two-Column Founding Folio Essay | Echo: Breath of Clearance + Microfibre Fold | Interactions: Hovering closing folio corner illuminates founding commitment */}
      <header className="border-b border-[#DCE5E2] pb-8">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#526460]">
          <span className="font-semibold tracking-[0.06em] text-[#166F64]">
            FOLIO ESSAY · CLIENT CARE · 04 MAY 2025
          </span>
          <span>Liam K. · 6 min read · Melbourne</span>
        </div>

        <h2 className="mt-4 max-w-3xl text-[clamp(1.85rem,3.4vw,2.85rem)] leading-[1.1] font-semibold tracking-[-0.025em] text-[#14201E] text-balance">
          Why We Refused Lock-In Contracts Since Day One in 2014
        </h2>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#526460]">
          An essay on mutual trust, transparent pricing, and why clean Melbourne workplaces
          never need 36-month penalty clauses to stay loyal.
        </p>
      </header>

      <div className="mt-8 gap-10 space-y-5 text-sm leading-[1.8] text-[#526460] md:columns-2">
        {LONGFORM_PARAGRAPHS.clientCare.map((para, i) => (
          <p key={i} className="break-inside-avoid">
            {para}
          </p>
        ))}
      </div>

      <footer className="group relative mt-10 flex flex-col justify-between gap-5 overflow-hidden rounded-2xl border border-[#DCE5E2] bg-white p-6 pb-9 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold text-[#166F64]">
            SERIES NAVIGATION · CLIENT CARE FOLIO
          </p>
          <p className="mt-1 text-sm font-semibold text-[#14201E]">
            Read next: End-of-Lease Commercial Handover Checklist
          </p>
          <p className="text-xs text-[#526460]">
            Five Core Values: Love · Trust · Growth · Integrity · Contribution
          </p>
        </div>

        <BreathButton href="#agreement">
          <span>Read Our 14-Day Terms</span>
          <ArrowUpRight className="h-4 w-4 text-[#166F64]" aria-hidden="true" />
        </BreathButton>

        <MicrofibreFoldCorner />
      </footer>
    </article>
  );
}
