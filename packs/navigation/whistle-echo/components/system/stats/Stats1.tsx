'use client';
/* Echo: Sapling Ring — concentric reforestation arc rotates 60deg beside each ecological milestone */
import {useState} from 'react';
import {WHISTLE_FACTS} from '@/lib/whistle-data';

const METRICS = [
  {value: WHISTLE_FACTS.treesPlanted, label: 'Trees Planted via Tree-Nation'},
  {value: WHISTLE_FACTS.hectaresReforested, label: 'Total Land Reforested'},
  {value: String(WHISTLE_FACTS.countriesImpacted), label: 'Reforestation Regions'},
  {value: WHISTLE_FACTS.eucalyptusRatio, label: 'Eucalyptus-Based Formula'},
];

export function Stats1() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="rounded-2xl bg-white border border-[#166F64]/12 p-8">
      {/* Echo: Sapling Ring — open growth ring marks each verified impact metric */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {METRICS.map((m) => {
          const isHover = hovered === m.label;
          return (
            <div
              key={m.label}
              onMouseEnter={() => setHovered(m.label)}
              onMouseLeave={() => setHovered(null)}
              className="rounded-xl bg-[#F8FBFA] p-5 cursor-default"
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl font-semibold text-[#122623] tabular-nums">{m.value}</span>
                <span aria-hidden="true" className="relative flex h-6 w-6 items-center justify-center">
                  <span
                    className="absolute inset-0 rounded-full border-2 border-[#166F64] border-t-transparent"
                    style={{
                      transform: isHover ? 'rotate(60deg)' : 'rotate(-15deg)',
                      transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#166F64]" />
                </span>
              </div>
              <p className="mt-2 text-xs font-medium text-[#546E6A]">{m.label}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
