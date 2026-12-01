'use client';
/* Echo: Checklist Notch — leading registration tick pivots 42deg on each Wellbeing Ambassador row */
import {useState} from 'react';

const TEAM = [
  {name: 'Ivan', role: 'Client Wellbeing Ambassador · Melbourne CBD & Inner South', cadence: '60–90 Day Check-Ins'},
  {name: 'Katrina', role: 'Operations & Extra Works Coordinator', cadence: 'Same-Day Request Turnaround'},
];

export function Team1() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="rounded-2xl bg-white border border-[#166F64]/12 p-8">
      {/* Echo: Checklist Notch — dedicated contact rows rotate their leading mark on hover */}
      <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#166F64]">Named Accountability</p>
      <h2 className="mt-2 text-2xl font-semibold text-[#122623]">Your Wellbeing Ambassadors</h2>
      <div className="mt-5 space-y-3">
        {TEAM.map((member) => {
          const isHover = hovered === member.name;
          return (
            <div
              key={member.name}
              onMouseEnter={() => setHovered(member.name)}
              onMouseLeave={() => setHovered(null)}
              className="rounded-xl px-5 py-4 transition-colors"
              style={{backgroundColor: isHover ? '#E6F1EE' : '#F8FBFA'}}
            >
              <div
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                style={{
                  transform: isHover ? 'translateX(5px)' : 'translateX(0px)',
                  transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="block h-2.5 w-1.5 border-b-2 border-r-2 border-[#166F64] shrink-0"
                    style={{
                      transform: isHover ? 'rotate(42deg)' : 'rotate(0deg)',
                      transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#122623]">{member.name}</p>
                    <p className="text-xs text-[#39524E]">{member.role}</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#166F64]">{member.cadence}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
