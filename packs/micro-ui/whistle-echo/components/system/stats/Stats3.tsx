'use client';
/* Echo: Checklist Notch — leading registration tick confirms each inner-Melbourne coverage zone on hover */
import {useState} from 'react';
import {WHISTLE_FACTS} from '@/lib/whistle-data';

export function Stats3() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="rounded-2xl bg-white border border-[#166F64]/12 p-8">
      {/* Echo: Checklist Notch — suburb ledger ticks align and rotate smoothly on scan */}
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h2 className="text-xl font-semibold text-[#122623]">Inner Melbourne Coverage Ledger</h2>
        <span className="text-xs font-semibold text-[#166F64] tabular-nums">
          {WHISTLE_FACTS.suburbs.length} Primary Suburb Zones
        </span>
      </div>

      <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
        {WHISTLE_FACTS.suburbs.map((suburb) => {
          const isHover = hovered === suburb;
          return (
            <div
              key={suburb}
              onMouseEnter={() => setHovered(suburb)}
              onMouseLeave={() => setHovered(null)}
              className="rounded-lg px-3.5 py-2.5 text-xs font-medium text-[#122623] transition-colors cursor-default"
              style={{backgroundColor: isHover ? '#E6F1EE' : '#F8FBFA'}}
            >
              <div
                className="flex items-center gap-2.5"
                style={{
                  transform: isHover ? 'translateX(4px)' : 'translateX(0px)',
                  transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <span
                  aria-hidden="true"
                  className="block h-2 w-1.5 border-b-2 border-r-2 border-[#166F64] shrink-0"
                  style={{
                    transform: isHover ? 'rotate(42deg)' : 'rotate(0deg)',
                    transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                />
                <span className="truncate">{suburb}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
