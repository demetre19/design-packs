'use client';
/* Artifact: The Inner-Suburb Route Schedule | Echo: Squeegee Pass | Interactions: dispatch ribbon action glides 14-degree sheen on hover */
import {useState} from 'react';
import {MapPin, ArrowUpRight} from 'lucide-react';
import {WHISTLE_FACTS} from '@/lib/whistle-data';

export function Content10() {
  const [btnHover, setBtnHover] = useState(false);

  return (
    <section className="rounded-2xl bg-[#F8FBFA] border border-[#166F64]/12 p-8">
      {/* Artifact: The Inner-Suburb Route Schedule | Echo: Squeegee Pass */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#166F64]">
            The Inner-Suburb Route Schedule
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold text-[#122623]">
            Daily vans out of Truganina & South Melbourne
          </h2>
        </div>
        <button
          type="button"
          onMouseEnter={() => setBtnHover(true)}
          onMouseLeave={() => setBtnHover(false)}
          className="relative overflow-hidden rounded-xl bg-[#166F64] px-5 py-2.5 text-xs font-semibold text-white cursor-pointer whitespace-nowrap"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-transparent via-white/45 to-transparent"
            style={{
              transform: btnHover ? 'translateX(210%) skewX(-14deg)' : 'translateX(-25%) skewX(-14deg)',
              opacity: btnHover ? 0.95 : 0.35,
              transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1), opacity 220ms ease-out',
            }}
          />
          <span className="relative z-10 inline-flex items-center gap-1.5">
            <span>Check Postcode Slot</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </button>
      </div>

      <div className="mt-6 flex gap-3 overflow-x-auto pb-2">
        {WHISTLE_FACTS.suburbs.map((suburb, i) => (
          <div
            key={suburb}
            className="min-w-[180px] shrink-0 rounded-xl bg-white p-4 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between text-xs text-[#546E6A]">
              <MapPin className="h-3.5 w-3.5 text-[#166F64]" />
              <span className="tabular-nums">Route #{i + 1}</span>
            </div>
            <p className="mt-4 text-sm font-semibold text-[#122623]">{suburb}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
