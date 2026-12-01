'use client';
/* Artifact: The Bond-Return Inspection Dossier | Echo: Checklist Notch | Interactions: checklist toggles pivot registration mark and update sign-off tally */
import {useState} from 'react';

const CHECKS = [
  'Oven racks, rangehood baffle & stone benchtops degreased',
  'Window tracks vacuumed & interior glazing streak-free',
  'Skirting boards, light switches & door architraves wiped',
  'Bathrooms descaled & grout rinsed with botanical agent',
];

export function Content9() {
  const [checked, setChecked] = useState<string[]>([CHECKS[0], CHECKS[1]]);

  const toggle = (item: string) => {
    setChecked((prev) => (prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]));
  };

  return (
    <section className="rounded-2xl bg-white border border-[#166F64]/12 p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Artifact: The Bond-Return Inspection Dossier | Echo: Checklist Notch */}
      <div className="lg:col-span-4 flex flex-col justify-between rounded-xl bg-[#F8FBFA] p-6">
        <div>
          <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#166F64]">
            The Bond-Return Inspection Dossier
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-[#122623]">Property Manager Sign-Off</h2>
          <p className="mt-2 text-sm text-[#39524E]">
            Interactive end-of-lease verification sheet used before key return.
          </p>
        </div>
        <p className="mt-6 text-lg font-semibold text-[#166F64] tabular-nums">
          {checked.length} / {CHECKS.length} Verified
        </p>
      </div>

      <div className="lg:col-span-8 space-y-2.5">
        {CHECKS.map((item) => {
          const isDone = checked.includes(item);
          return (
            <button
              key={item}
              type="button"
              onClick={() => toggle(item)}
              className="w-full rounded-xl px-5 py-4 text-left transition-colors cursor-pointer"
              style={{backgroundColor: isDone ? '#E6F1EE' : '#F8FBFA'}}
            >
              <div
                className="flex items-center gap-3.5"
                style={{
                  transform: isDone ? 'translateX(5px)' : 'translateX(0px)',
                  transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <span
                  aria-hidden="true"
                  className="block h-2.5 w-1.5 border-b-2 border-r-2 border-[#166F64] shrink-0"
                  style={{
                    transform: isDone ? 'rotate(42deg) scale(1.15)' : 'rotate(0deg)',
                    transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                />
                <span className="text-sm font-medium text-[#122623]">{item}</span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
