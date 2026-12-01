'use client';
/* Artifact: The Colour-Coded Trolley Manifest | Echo: Microfibre Fold | Interactions: zone swatches peel corner fold and update active protocol readout */
import {useState} from 'react';

const ZONES = [
  {code: 'RED', area: 'Sanitary & Restrooms', cloth: '400gsm High-Pile Red', agent: 'Plant organic acid descaler', note: 'Never leaves restroom boundary; bagged separately for thermal wash.'},
  {code: 'BLUE', area: 'Desks, Glass & Timber', cloth: 'Ultra-Fine Blue Glass Weave', agent: 'Distilled water + 90% eucalyptus mist', note: 'Zero-lint pass leaving monitors and glazing residue-free.'},
  {code: 'GREEN', area: 'Kitchenettes & Childcare', cloth: 'Food-Safe Green Microfibre', agent: 'Biodegradable castile & cineole', note: 'Safe for prep benches, highchairs, and shared lunch tables.'},
  {code: 'GOLD', area: 'Clinical Touchpoints', cloth: 'Sterile-Pack Amber Weave', agent: 'ISO-compliant botanical sanitiser', note: 'Allocated exclusively to medical consulting suites and waiting rooms.'},
];

export function Content2() {
  const [selected, setSelected] = useState(ZONES[0]);
  const [hoveredCode, setHoveredCode] = useState<string | null>(null);

  return (
    <section className="rounded-2xl bg-[#F8FBFA] border border-[#166F64]/12 p-8 md:p-10">
      {/* Artifact: The Colour-Coded Trolley Manifest | Echo: Microfibre Fold */}
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#122623]">
          The Colour-Coded Trolley Manifest
        </h2>
        <span className="text-xs font-semibold text-[#166F64]">Cross-Contamination Protocol · 4 Zones</span>
      </div>

      <div className="mt-7 flex flex-col lg:flex-row gap-8 items-stretch">
        <div className="flex-1 flex flex-col gap-3">
          {ZONES.map((z) => {
            const active = selected.code === z.code;
            const isHover = hoveredCode === z.code;
            return (
              <button
                key={z.code}
                type="button"
                onClick={() => setSelected(z)}
                onMouseEnter={() => setHoveredCode(z.code)}
                onMouseLeave={() => setHoveredCode(null)}
                className={`relative overflow-hidden rounded-xl p-4 text-left cursor-pointer transition-colors ${
                  active ? 'bg-white ring-1 ring-[#166F64]' : 'bg-white/75 hover:bg-white'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 right-0 h-5 w-5 origin-top-right bg-[#E6F1EE]"
                  style={{
                    clipPath: 'polygon(0 0, 100% 0, 100% 100%)',
                    transform: isHover || active ? 'scale(1.35)' : 'scale(1)',
                    transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 right-0 h-5 w-5 origin-top-right bg-[#166F64]/20"
                  style={{
                    clipPath: 'polygon(0 0, 0 100%, 100% 100%)',
                    transform: isHover || active ? 'scale(1.35)' : 'scale(1)',
                    transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                />
                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold tracking-[0.06em] text-[#166F64] tabular-nums">{z.code}</span>
                  <span className="text-sm font-semibold text-[#122623]">{z.area}</span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex-[1.3] rounded-xl bg-[#E6F1EE] p-7 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#166F64]">
              Active Manifest · {selected.code} Zone
            </p>
            <h3 className="mt-2 text-xl font-semibold text-[#122623]">{selected.area}</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#39524E]">{selected.note}</p>
          </div>

          <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[#166F64]/15 pt-4 text-xs">
            <div>
              <dt className="text-[#546E6A]">Microfibre Spec</dt>
              <dd className="mt-1 font-semibold text-[#122623]">{selected.cloth}</dd>
            </div>
            <div>
              <dt className="text-[#546E6A]">Botanical Agent</dt>
              <dd className="mt-1 font-semibold text-[#122623]">{selected.agent}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
