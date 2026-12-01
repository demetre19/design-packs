'use client';
/* Echo: Checklist Notch — leading registration mark pivots into an inspector check on each specialist scope row */
import {useState} from 'react';

const SCOPES = [
  {service: 'End-of-Lease Bond Clean', scope: 'Full kitchen, joinery, glazing & bathrooms', turnaround: 'Same-week slot'},
  {service: 'Carpet Steam Extraction', scope: 'Deep hot-water rinse restoring indoor air quality', turnaround: 'After-hours drying'},
  {service: 'Commercial Window Cleaning', scope: 'Multi-storey interior & exterior streak-free glass', turnaround: 'Quarterly or one-off'},
];

export function Pricing2() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="rounded-2xl bg-white border border-[#166F64]/12 p-8">
      {/* Echo: Checklist Notch — specialist scope rows activate leading registration marks */}
      <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#122623]">
        Specialist & one-off scopes
      </h2>
      <div className="mt-6 space-y-3">
        {SCOPES.map((row) => {
          const isHover = hovered === row.service;
          return (
            <div
              key={row.service}
              onMouseEnter={() => setHovered(row.service)}
              onMouseLeave={() => setHovered(null)}
              className="rounded-xl px-5 py-4 transition-colors duration-150"
              style={{backgroundColor: isHover ? '#E6F1EE' : '#F8FBFA'}}
            >
              <div
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                style={{
                  transform: isHover ? 'translateX(5px)' : 'translateX(0px)',
                  transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <div className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 block h-2.5 w-1.5 border-b-2 border-r-2 border-[#166F64] shrink-0"
                    style={{
                      transform: isHover ? 'rotate(42deg) scale(1.1)' : 'rotate(0deg)',
                      transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#122623]">{row.service}</p>
                    <p className="text-xs text-[#39524E] mt-0.5">{row.scope}</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#166F64] whitespace-nowrap">{row.turnaround}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
