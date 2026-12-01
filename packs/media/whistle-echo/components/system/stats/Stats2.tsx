'use client';
/* Echo: Parting Horizon — twin lower threshold lines separate beneath each client benchmark readout */
import {useState} from 'react';

const BENCHMARKS = [
  {stat: '10 Years+', label: 'Serving Melbourne Since 2014'},
  {stat: '60–90 Days', label: 'Proactive Ambassador Check-Ins'},
  {stat: '24 Hours', label: 'Guaranteed Quote Turnaround'},
];

export function Stats2() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="rounded-2xl bg-[#F8FBFA] p-8">
      {/* Echo: Parting Horizon — benchmark columns rest above parting center hairlines */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {BENCHMARKS.map((b) => {
          const isHover = hovered === b.label;
          return (
            <div
              key={b.label}
              onMouseEnter={() => setHovered(b.label)}
              onMouseLeave={() => setHovered(null)}
              className="rounded-xl bg-white p-6"
            >
              <p className="text-3xl font-semibold tracking-tight text-[#166F64] tabular-nums">{b.stat}</p>
              <p className="mt-1.5 text-sm font-medium text-[#122623]">{b.label}</p>
              <div aria-hidden="true" className="mt-4 flex items-center gap-3 overflow-hidden">
                <span
                  className="h-[1.5px] flex-1 bg-[#166F64]"
                  style={{
                    opacity: isHover ? 0.9 : 0.2,
                    transform: isHover ? 'translateX(-10px)' : 'translateX(0px)',
                    transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
                  }}
                />
                <span
                  className="h-[1.5px] flex-1 bg-[#166F64]"
                  style={{
                    opacity: isHover ? 0.9 : 0.2,
                    transform: isHover ? 'translateX(10px)' : 'translateX(0px)',
                    transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
