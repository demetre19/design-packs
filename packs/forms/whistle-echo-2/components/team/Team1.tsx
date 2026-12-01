/* Echo: 05 The Sunlit Threshold — 18-degree daylight shafts illuminate Melbourne leadership and care cards. */
'use client';

import { TEAM_MEMBERS } from '@/lib/brand';
import { SunlitShaft } from '@/components/echo/EchoDecorators';

export function Team1() {
  return (
    <section className="rounded-2xl bg-white border border-[#D9E6E3] p-8 md:p-10">
      {/* Echo: 05 The Sunlit Threshold — 18-degree daylight shafts illuminate Melbourne leadership and care cards. */}
      <div className="max-w-2xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
          People &amp; Accountability
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#132A26]">
          Direct points of contact who know your space
        </h2>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        {TEAM_MEMBERS.map((member) => (
          <div
            key={member.name}
            className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#F6F9F8] to-[#E6F1EE] border border-[#D9E6E3] p-6"
          >
            <SunlitShaft />
            <div className="relative z-10 w-11 h-11 rounded-xl bg-white border border-[#D9E6E3] flex items-center justify-center text-sm font-semibold text-[#166F64]">
              {member.initials}
            </div>
            <h3 className="relative z-10 mt-5 text-base font-semibold text-[#132A26]">
              {member.name}
            </h3>
            <p className="relative z-10 text-xs font-medium text-[#166F64] mt-0.5">
              {member.role}
            </p>
            <p className="relative z-10 mt-3 text-sm leading-[1.6] text-[#4B6762]">
              {member.bio}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
