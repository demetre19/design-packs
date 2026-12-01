/* Echo: Breath of Clearance on team contact action, Eucalyptus Droplet on core value markers */
import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { TEAM_MEMBERS } from '@/lib/whistle-brand';
import { BreathButton, EucalyptusDroplet } from '../echo/EchoPrimitives';

const VALUES = ['Love', 'Trust', 'Growth', 'Integrity', 'Contribution'] as const;

export function Team2() {
  const lead = TEAM_MEMBERS[0];

  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-[#F7F9F8] p-6 md:p-10">
      {/* Echo: Breath of Clearance on wellbeing ambassador callout, Eucalyptus Droplet on five core values */}
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="rounded-2xl border border-[#DCE5E2] bg-white p-7 lg:col-span-6">
          <p className="text-xs font-medium text-[#166F64]">Client Wellbeing Ambassador</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
            {lead.name} — {lead.location}
          </h2>
          <p className="mt-3 text-sm leading-[1.65] text-[#526460]">{lead.bio}</p>
          <div className="mt-6">
            <BreathButton href="#meet-ivan">
              <span>Schedule 90-Day Check-In</span>
              <ArrowUpRight className="h-4 w-4 text-[#166F64]" aria-hidden="true" />
            </BreathButton>
          </div>
        </div>

        <div className="space-y-3 lg:col-span-6">
          <p className="text-xs font-medium tracking-[0.06em] text-[#526460]">
            Five Core Values Since 2014
          </p>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {VALUES.map((value) => (
              <div
                key={value}
                tabIndex={0}
                className="group flex items-center gap-2.5 rounded-xl border border-[#DCE5E2] bg-white px-4 py-3 text-sm font-medium text-[#14201E] transition-colors hover:border-[#166F64]/35 hover:text-[#166F64] focus-visible:outline-2 focus-visible:outline-[#166F64]"
              >
                <EucalyptusDroplet />
                <span>{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
