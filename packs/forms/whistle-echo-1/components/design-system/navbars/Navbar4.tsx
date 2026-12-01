/* Echo: Eucalyptus Droplet on mega-menu trigger, Microfibre Fold on service tiles inside openable Mega Menu 1 */
'use client';

import React, { useState } from 'react';
import { ArrowUpRight, ChevronDown, MapPin } from 'lucide-react';
import { BRAND, SERVICES } from '@/lib/whistle-brand';
import {
  BreathButton,
  EucalyptusDroplet,
  MicrofibreFoldCorner,
} from '../echo/EchoPrimitives';

export function Navbar4() {
  const [megaOpen, setMegaOpen] = useState(true);

  return (
    <div className="rounded-3xl border border-[#DCE5E2] bg-white">
      {/* Echo: Mega Menu 1 — Service Scopes & Suburb Precinct Drawer */}
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6ECEA] px-6 py-4">
        <a
          href="#home"
          className="text-base font-semibold tracking-[-0.02em] text-[#14201E]"
        >
          {BRAND.name}
        </a>

        <nav aria-label="Mega menu navigation 1" className="flex flex-wrap items-center gap-6 text-sm font-medium">
          <button
            type="button"
            aria-expanded={megaOpen}
            onClick={() => setMegaOpen((o) => !o)}
            className="group inline-flex items-center gap-2 text-[#166F64] cursor-pointer"
          >
            <EucalyptusDroplet active={megaOpen} />
            <span>Services &amp; Suburbs</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-[220ms] ${
                megaOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>
          <a href="#eco" className="text-[#526460] hover:text-[#166F64] transition-colors">
            Eco Standard
          </a>
          <a href="#clients" className="text-[#526460] hover:text-[#166F64] transition-colors">
            Clients
          </a>
        </nav>

        <BreathButton href="#quote">
          <span>24h Quote</span>
          <ArrowUpRight className="h-4 w-4 text-[#166F64]" aria-hidden="true" />
        </BreathButton>
      </header>

      {/* Openable Mega Menu Panel */}
      {megaOpen && (
        <div
          aria-label="Services and Melbourne suburbs mega menu"
          className="grid grid-cols-1 gap-6 bg-[#F7F9F8] p-6 lg:grid-cols-12"
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-8">
            {SERVICES.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="group relative overflow-hidden rounded-2xl border border-[#DCE5E2] bg-white p-4 pb-7 transition-colors hover:border-[#166F64]/45"
              >
                <p className="text-[11px] font-semibold tabular-nums text-[#166F64]">
                  {service.number}
                </p>
                <p className="mt-1 text-sm font-semibold text-[#14201E]">
                  {service.title}
                </p>
                <p className="mt-1 text-xs text-[#526460]">{service.tags}</p>
                <MicrofibreFoldCorner />
              </a>
            ))}
          </div>

          <aside className="flex flex-col justify-between rounded-2xl border border-[#DCE5E2] bg-[#F4F8F6] p-5 lg:col-span-4">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#166F64]">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Melbourne Coverage
              </p>
              <p className="mt-1 text-xs text-[#526460]">
                Morning teams dispatched daily from Truganina &amp; South Melbourne:
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {BRAND.suburbs.slice(0, 8).map((sub) => (
                  <span
                    key={sub}
                    className="rounded-lg border border-[#DCE5E2] bg-white px-2.5 py-1 text-[11px] font-medium text-[#14201E]"
                  >
                    {sub}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 border-t border-[#DCE5E2] pt-4 text-xs text-[#526460]">
              <p className="font-semibold text-[#14201E]">{BRAND.phones[1]}</p>
              <p>Direct to Wellbeing Ambassador Ivan</p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
