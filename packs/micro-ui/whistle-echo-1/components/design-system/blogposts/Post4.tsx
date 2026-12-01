/* Artifact: Structured Tree Nation Annual Audit Report | Echo: Microfibre Fold on executive summary slip + Breath of Clearance on audit verification | Interactions: Section jump buttons scroll smoothly between numbered audit sections */
'use client';

import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BreathButton, MicrofibreFoldCorner } from '../echo/EchoPrimitives';

const REPORT_SECTIONS = [
  {
    num: '01',
    head: 'Automatic Visit-to-Sapling Logging',
    body: 'Every time a dedicated Whistle Clean team completes a scheduled office, medical, or childcare clean across Greater Melbourne, one verified sapling is logged in the client’s Tree Nation ledger. Rather than treating reforestation as a once-a-year marketing donation, planting scales linearly with real workplace hygiene visits.',
  },
  {
    num: '02',
    head: 'Cumulative Footprint: 18,200+ Trees & 12.95 Hectares',
    body: 'Between 2014 and 2026, routine morning and evening cleans funded over 18,200 trees spanning 12.95 reforested hectares across 11 countries. Clients such as Cambridge University Press, Annexa, and inner-city studios receive cumulative impact summaries during their quarterly check-ins with Ambassador Ivan.',
  },
  {
    num: '03',
    head: 'Eliminating Downstream Synthetic Chemical Runoff',
    body: 'Planting canopy above ground means little if harsh quaternary surfactants wash down drains below ground. All Whistle Clean vehicles carry 90% Australian eucalyptus oil formulations and 100% biodegradable bin liners, closing the loop between indoor respiratory clarity and watershed health.',
  },
  {
    num: '04',
    head: 'Laundry Separation & Zero Waste Transport at Truganina HQ',
    body: 'Microfibre cloths return daily to Truganina for thermal batch laundering sorted by colour zone—cobalt, green, amber, and terracotta—extending cloth lifespan well beyond disposable paper wiping rolls.',
  },
  {
    num: '05',
    head: 'Transparent Annual Ledger Verification for ESG Reporting',
    body: 'Facility leads preparing annual sustainability disclosures receive exact tree counts tied cleanly to invoice visit dates, giving Melbourne tenants audited ecological proof without extra admin effort.',
  },
] as const;

export function Post4() {
  const [activeSec, setActiveSec] = useState('01');

  return (
    <article className="rounded-3xl border border-[#DCE5E2] bg-[#F7F9F8] p-6 md:p-10">
      {/* Artifact: Structured Tree Nation Audit Report | Echo: Microfibre Fold + Breath of Clearance | Interactions: Numbered section index focuses active audit finding */}
      <header className="flex flex-col justify-between gap-6 border-b border-[#DCE5E2] pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
            AUDIT REPORT · WCA-ED-039 · 28 SEP 2026
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#14201E] md:text-3xl">
            18,200 Trees Planted: Auditing 12.95 Hectares Across Eleven Countries
          </h2>
          <p className="mt-2 text-xs text-[#526460]">
            Compiled by Sofia N. · Verified Tree Nation Partner Ledger
          </p>
        </div>

        <BreathButton href="#tree-nation">
          <span>View Impact Ledger</span>
          <ArrowUpRight className="h-4 w-4 text-[#166F64]" aria-hidden="true" />
        </BreathButton>
      </header>

      {/* Executive Summary Box */}
      <div className="group relative mt-7 overflow-hidden rounded-2xl border border-[#DCE5E2] bg-white p-6 pb-9">
        <p className="text-xs font-semibold text-[#166F64]">EXECUTIVE SUMMARY</p>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <p className="text-2xl font-semibold tabular-nums text-[#14201E]">18,200+</p>
            <p className="text-xs text-[#526460]">Trees planted (1 visit = 1 tree)</p>
          </div>
          <div>
            <p className="text-2xl font-semibold tabular-nums text-[#14201E]">12.95 ha</p>
            <p className="text-xs text-[#526460]">Total reforested land</p>
          </div>
          <div>
            <p className="text-2xl font-semibold tabular-nums text-[#14201E]">11 Nations</p>
            <p className="text-xs text-[#526460]">Verified Tree Nation sites</p>
          </div>
        </div>
        <MicrofibreFoldCorner />
      </div>

      {/* Numbered Section Navigation */}
      <div className="mt-6 flex flex-wrap gap-2">
        {REPORT_SECTIONS.map((s) => (
          <button
            key={s.num}
            type="button"
            onClick={() => setActiveSec(s.num)}
            className={`rounded-xl px-3 py-1.5 text-xs font-semibold tabular-nums cursor-pointer ${
              activeSec === s.num
                ? 'bg-[#166F64] text-white'
                : 'border border-[#DCE5E2] bg-white text-[#526460]'
            }`}
          >
            Sec {s.num}
          </button>
        ))}
      </div>

      <div className="mt-6 space-y-5">
        {REPORT_SECTIONS.map((sec) => (
          <section
            key={sec.num}
            className={`rounded-2xl border p-5 transition-colors ${
              activeSec === sec.num
                ? 'border-[#166F64] bg-white'
                : 'border-[#E6ECEA] bg-white/70'
            }`}
          >
            <h3 className="text-base font-semibold text-[#14201E]">
              <span className="mr-2 tabular-nums text-[#166F64]">{sec.num}.</span>
              {sec.head}
            </h3>
            <p className="mt-2 text-sm leading-[1.7] text-[#526460]">{sec.body}</p>
          </section>
        ))}
      </div>

      <footer className="mt-8 flex flex-wrap justify-between gap-3 border-t border-[#DCE5E2] pt-5 text-xs text-[#526460]">
        <span>Next Report: Quarterly Client Retention &amp; 90-Day Check-In Audit</span>
        <span className="font-medium text-[#14201E]">End of Document · WCA-ED-039</span>
      </footer>
    </article>
  );
}
