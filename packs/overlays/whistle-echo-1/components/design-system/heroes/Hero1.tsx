/* Echo: Breath of Clearance on hero CTA, Canopy Arch on full-bleed proof plate, Eucalyptus Droplet on suburb markers */
import React from 'react';
import { ArrowUpRight, Leaf } from 'lucide-react';
import { BRAND } from '@/lib/whistle-brand';
import {
  BreathButton,
  CanopyArchCrown,
  EucalyptusDroplet,
} from '../echo/EchoPrimitives';

export function Hero1() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-[#DCE5E2] bg-gradient-to-br from-[#FFFFFF] via-[#F4F8F6] to-[#E6F0EC] px-6 py-16 md:px-14 md:py-24">
      {/* Echo: Canopy Arch crowning the full-bleed sunlight field */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-10 h-80 w-80 rounded-full bg-[#166F64]/[0.06] blur-2xl"
      />

      <div className="relative z-10 mx-auto max-w-4xl">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium tracking-[0.04em] text-[#526460]">
          <span className="inline-flex items-center gap-2 text-[#166F64]">
            <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Since {BRAND.founded} · Melbourne</span>
          </span>
          <span aria-hidden="true" className="hidden sm:inline">/</span>
          <span>90% Eucalyptus Formulations</span>
          <span aria-hidden="true" className="hidden sm:inline">/</span>
          <span>No Lock-In Contracts</span>
        </div>

        <h1 className="mt-6 text-[clamp(2.25rem,4.2vw,3.5rem)] leading-[1.08] font-semibold tracking-[-0.025em] text-[#14201E] text-balance">
          Morning clarity for Melbourne offices, clinics, and childcare spaces.
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-[1.65] text-[#526460]">
          Dedicated, police-checked cleaners using colour-coded microfibre systems and
          biodegradable eucalyptus oils—with one tree planted on every visit.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-6">
          <BreathButton href="#quote">
            <span>Request a 24h Quote</span>
            <ArrowUpRight className="h-4 w-4 text-[#166F64]" aria-hidden="true" />
          </BreathButton>

          <a
            href="#suburbs"
            className="group inline-flex items-center gap-2 text-sm font-medium text-[#526460] hover:text-[#166F64] transition-colors"
          >
            <EucalyptusDroplet active />
            <span>CBD, South Melbourne & Inner Suburbs</span>
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { metric: '18,200+', label: 'Trees planted via Tree Nation' },
            { metric: '90 days', label: 'Proactive check-ins with Ivan' },
            { metric: '24 hrs', label: 'Quote turnaround after site walk' },
          ].map((item) => (
            <div
              key={item.label}
              tabIndex={0}
              className="group relative overflow-hidden rounded-2xl border border-[#DCE5E2] bg-white/90 px-5 py-4 focus-visible:outline-2 focus-visible:outline-[#166F64]"
            >
              <CanopyArchCrown />
              <p className="mt-1 text-xl font-semibold tabular-nums tracking-[-0.02em] text-[#14201E] transition-colors duration-[230ms] group-hover:text-[#166F64]">
                {item.metric}
              </p>
              <p className="mt-0.5 text-xs text-[#526460]">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
