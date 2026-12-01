/* Echo: Microfibre Sweep on value rows, Breath of Clearance on anchor CTA */
import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BreathButton, SweepSheenOverlay, SweepTab } from '../echo/EchoPrimitives';

const PILLARS = [
  {
    title: 'Dedicated Cleaner Consistency',
    detail: 'Same police-checked face on site every visit, never rotating strangers.',
  },
  {
    title: 'Two-Way Open Communication',
    detail: 'Direct liaison with Wellbeing Ambassador Ivan and rapid request response.',
  },
  {
    title: 'Proactive 90-Day Check-Ins',
    detail: 'Scheduled walk-throughs before minor details ever become frustrations.',
  },
  {
    title: '90% Eucalyptus Biodegradables',
    detail: 'Plant-based disinfection paired with biodegradable bin liners.',
  },
] as const;

export function Feature2() {
  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-10">
      {/* Echo: Breath of Clearance on section CTA, Microfibre Sweep on pillar rows */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
              Why Workplaces Switch
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#14201E] md:text-3xl text-balance">
              Built to solve the three headaches facility managers mention most.
            </h2>
            <p className="mt-4 text-sm leading-[1.65] text-[#526460]">
              Across Melbourne offices and clinics, managers tell us 30% want better
              communication, 25% seek dependable trust, and 20% want proactive follow-through.
            </p>
          </div>

          <div className="mt-8">
            <BreathButton href="#contact">
              <span>Meet Your Account Lead</span>
              <ArrowUpRight className="h-4 w-4 text-[#166F64]" aria-hidden="true" />
            </BreathButton>
          </div>
        </div>

        <div className="space-y-3 lg:col-span-7">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              tabIndex={0}
              className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-[#E6ECEA] bg-[#F7F9F8] px-5 py-4 transition-colors duration-[260ms] hover:border-[#166F64]/35 hover:bg-white focus-visible:outline-2 focus-visible:outline-[#166F64]"
            >
              <SweepSheenOverlay />
              <SweepTab />
              <div className="relative z-10">
                <h3 className="text-sm font-semibold text-[#14201E]">{pillar.title}</h3>
                <p className="mt-0.5 text-sm text-[#526460]">{pillar.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
