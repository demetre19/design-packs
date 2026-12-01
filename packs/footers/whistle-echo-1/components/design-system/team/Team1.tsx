/* Echo: Canopy Arch crowning each Melbourne team member card */
import React from 'react';
import { TEAM_MEMBERS } from '@/lib/whistle-brand';
import { CanopyArchCrown } from '../echo/EchoPrimitives';

export function Team1() {
  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-10">
      {/* Echo: Canopy Arch gently arching above each team lead portrait card */}
      <div className="max-w-2xl">
        <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
          Our People
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#14201E]">
          Empowering dedicated cleaners and proactive leads.
        </h2>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {TEAM_MEMBERS.map((member) => (
          <article
            key={member.name}
            tabIndex={0}
            className="group relative overflow-hidden rounded-2xl border border-[#E6ECEA] bg-[#F7F9F8] p-5 transition-colors hover:border-[#166F64]/35 hover:bg-white focus-visible:outline-2 focus-visible:outline-[#166F64]"
          >
            <CanopyArchCrown />
            <div className="mt-2 flex h-11 w-11 items-center justify-center rounded-full bg-[#166F64]/12 text-sm font-semibold text-[#166F64]">
              {member.name.slice(0, 2).toUpperCase()}
            </div>
            <h3 className="mt-4 text-base font-semibold text-[#14201E]">{member.name}</h3>
            <p className="text-xs font-medium text-[#166F64]">{member.role}</p>
            <p className="mt-1 text-xs text-[#526460]">{member.location}</p>
            <p className="mt-3 text-xs leading-relaxed text-[#526460]">{member.bio}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
