/* Echo: Breath of Clearance on editorial headline frame, Microfibre Sweep on service index rows */
import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '@/lib/whistle-brand';
import {
  BreathButton,
  SweepSheenOverlay,
  SweepTab,
} from '../echo/EchoPrimitives';

export function Hero3() {
  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-[#FFFFFF] px-6 py-14 md:px-12 md:py-20">
      {/* Echo: Breath of Clearance on primary action, Microfibre Sweep on quick service rows */}
      <div className="mx-auto max-w-5xl">
        <p className="text-xs font-medium tracking-[0.06em] text-[#526460]">
          Whistle Clean Australia · Truganina & South Melbourne
        </p>

        <h2 className="mt-5 max-w-4xl text-[clamp(2.4rem,4.6vw,3.75rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-[#14201E] text-balance">
          Cleaning with love, integrity, and{' '}
          <span className="text-[#166F64]">zero lock-in contracts.</span>
        </h2>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-6 border-b border-[#E6ECEA] pb-10">
          <p className="max-w-xl text-base leading-[1.65] text-[#526460]">
            Assigned local cleaners, biodegradable eucalyptus oil blends, and proactive
            communication across Greater Melbourne workplaces.
          </p>
          <BreathButton href="#book">
            <span>Schedule Walk-Through</span>
            <ArrowUpRight className="h-4 w-4 text-[#166F64]" aria-hidden="true" />
          </BreathButton>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-3">
          {SERVICES.slice(0, 3).map((service) => (
            <a
              key={service.id}
              href={`#${service.id}`}
              className="group relative flex items-center gap-3 overflow-hidden rounded-xl border border-[#E6ECEA] bg-[#F7F9F8] px-4 py-3.5 transition-colors duration-[260ms] hover:border-[#166F64]/35 focus-visible:outline-2 focus-visible:outline-[#166F64]"
            >
              <SweepSheenOverlay />
              <SweepTab />
              <div className="relative z-10 min-w-0">
                <p className="text-xs font-medium tabular-nums text-[#166F64]">
                  {service.number}
                </p>
                <p className="truncate text-sm font-medium text-[#14201E]">
                  {service.title}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
