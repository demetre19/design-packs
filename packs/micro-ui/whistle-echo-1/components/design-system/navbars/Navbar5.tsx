/* Echo: Canopy Arch on Sustainability Mega Menu panel, Microfibre Sweep on compliance rows */
'use client';

import React, { useState } from 'react';
import { ChevronDown, Leaf, ShieldCheck, Trees } from 'lucide-react';
import { BRAND } from '@/lib/whistle-brand';
import {
  CanopyArchCrown,
  SweepSheenOverlay,
  SweepTab,
  WhistleCurveMark,
} from '../echo/EchoPrimitives';

export function Navbar5() {
  const [ecoOpen, setEcoOpen] = useState(true);

  return (
    <div className="rounded-3xl border border-[#DCE5E2] bg-[#F7F9F8]">
      {/* Echo: Mega Menu 2 — Sustainability, Compliance & Publishing Mega Panel */}
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DCE5E2] bg-white px-6 py-4 rounded-t-3xl">
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold text-[#14201E]">{BRAND.name}</span>
          <span className="hidden sm:inline text-xs text-[#526460]">·</span>
          <span className="hidden sm:inline text-xs text-[#166F64]">Zero Lock-In Contracts</span>
        </div>

        <nav aria-label="Mega menu navigation 2" className="flex flex-wrap items-center gap-6 text-xs font-semibold">
          <button
            type="button"
            aria-expanded={ecoOpen}
            onClick={() => setEcoOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 text-[#166F64] cursor-pointer"
          >
            <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Eco Standards &amp; Documents</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-[220ms] ${
                ecoOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>
          <a href="#archive" className="text-[#526460] hover:text-[#14201E] transition-colors">
            Editorial Archive
          </a>
        </nav>

        <a
          href={`mailto:${BRAND.email}`}
          className="group inline-flex items-center gap-2 text-xs font-semibold text-[#166F64]"
        >
          <span>{BRAND.email}</span>
          <WhistleCurveMark />
        </a>
      </header>

      {ecoOpen && (
        <div
          aria-label="Sustainability and compliance mega menu"
          className="grid grid-cols-1 gap-5 p-6 lg:grid-cols-12"
        >
          <div className="space-y-2.5 lg:col-span-5">
            <p className="text-[11px] font-semibold tracking-[0.06em] text-[#166F64]">
              PROTOCOLS &amp; FORMULARIES
            </p>
            {[
              { title: '90% Eucalyptus Oil SDS', sub: 'Biodegradable & child-safe plant dilution' },
              { title: 'Four-Cloth Isolation Matrix', sub: 'Cobalt, Green, Amber & Terracotta separation' },
              { title: 'Police & WWCC Vetting', sub: 'Verified keyholder clearances before day one' },
            ].map((item) => (
              <a
                key={item.title}
                href="#docs"
                className="group relative flex items-center gap-3 overflow-hidden rounded-xl border border-[#DCE5E2] bg-white px-4 py-3"
              >
                <SweepSheenOverlay />
                <SweepTab />
                <div className="relative z-10 min-w-0">
                  <p className="text-xs font-semibold text-[#14201E]">{item.title}</p>
                  <p className="truncate text-[11px] text-[#526460]">{item.sub}</p>
                </div>
              </a>
            ))}
          </div>

          <div className="rounded-2xl border border-[#DCE5E2] bg-white p-5 lg:col-span-4">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.06em] text-[#166F64]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              CLIENT ASSURANCE
            </p>
            <ul className="mt-3 space-y-2.5 text-xs text-[#526460]">
              <li className="flex justify-between border-b border-[#E6ECEA] pb-2">
                <span>Contract Term</span>
                <span className="font-semibold text-[#14201E]">No Lock-In</span>
              </li>
              <li className="flex justify-between border-b border-[#E6ECEA] pb-2">
                <span>Wellbeing Reviews</span>
                <span className="font-semibold text-[#14201E]">Every 60–90 Days</span>
              </li>
              <li className="flex justify-between">
                <span>Quote SLA</span>
                <span className="font-semibold text-[#14201E]">Within 24 Hours</span>
              </li>
            </ul>
          </div>

          <div className="group relative overflow-hidden rounded-2xl border border-[#166F64]/30 bg-[#F4F8F6] p-5 lg:col-span-3">
            <CanopyArchCrown />
            <Trees className="h-5 w-5 text-[#166F64]" aria-hidden="true" />
            <p className="mt-3 text-2xl font-semibold tabular-nums text-[#14201E]">
              18,200+
            </p>
            <p className="text-xs font-medium text-[#166F64]">
              Trees planted via Tree Nation
            </p>
            <p className="mt-2 text-[11px] leading-relaxed text-[#526460]">
              12.95 ha reforested across 11 countries—one sapling logged per completed clean.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
