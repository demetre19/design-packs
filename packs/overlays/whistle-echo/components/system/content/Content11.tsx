'use client';
/* Artifact: The Client Communication Escalation Log | Echo: Checklist Notch | Interactions: timeline entries rotate registration ticks on hover */
import {useState} from 'react';

const EVENTS = [
  {stamp: '09:12 AM', note: 'Client requests pre-board-meeting glazing refresh in South Melbourne', owner: 'Client'},
  {stamp: '09:19 AM', note: 'Ambassador Ivan confirms blue-zone crew reallocation via SMS & email', owner: 'Ivan · Ambassador'},
  {stamp: '11:30 AM', note: 'Glazing & boardroom table wipe signed off two hours before guests arrive', owner: 'Crew Lead'},
];

export function Content11() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="rounded-2xl bg-white border border-[#166F64]/12 p-8 md:p-10">
      {/* Artifact: The Client Communication Escalation Log | Echo: Checklist Notch */}
      <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#166F64]">
        The Client Communication Escalation Log
      </p>
      <h2 className="mt-2 text-2xl font-semibold text-[#122623]">Two-way communication in minutes, not days.</h2>

      <div className="mt-7 relative pl-6 border-l border-[#166F64]/20 space-y-6">
        {EVENTS.map((ev, idx) => {
          const isHover = hovered === ev.stamp;
          return (
            <div
              key={ev.stamp}
              onMouseEnter={() => setHovered(ev.stamp)}
              onMouseLeave={() => setHovered(null)}
              className={`rounded-xl bg-[#F8FBFA] p-5 flex flex-col ${
                idx % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'
              } md:items-center justify-between gap-4`}
            >
              <div
                className="flex items-start gap-3"
                style={{
                  transform: isHover ? 'translateX(4px)' : 'translateX(0px)',
                  transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <span
                  aria-hidden="true"
                  className="mt-1.5 block h-2.5 w-1.5 border-b-2 border-r-2 border-[#166F64] shrink-0"
                  style={{
                    transform: isHover ? 'rotate(42deg)' : 'rotate(0deg)',
                    transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                />
                <p className="text-sm font-medium text-[#122623]">{ev.note}</p>
              </div>
              <span className="text-xs font-semibold text-[#166F64] tabular-nums whitespace-nowrap">
                {ev.stamp} · {ev.owner}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
