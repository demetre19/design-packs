'use client';
/* Echo: Parting Horizon — twin horizontal rules separate gently beneath each sector partner strip */
import {useState} from 'react';

const SECTORS = [
  {sector: 'Publishing & Education', partners: 'Cambridge University Press · Mercer School of Design'},
  {sector: 'Creative & Tech', partners: 'TBWA · Atomos · Annexa · Yellow Desk'},
  {sector: 'Apparel & Mobility', partners: 'Kathmandu · Specialized · Speedo · Lacoste · Ford'},
];

export function LogoCloud2() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="rounded-2xl bg-[#F8FBFA] p-8">
      {/* Echo: Parting Horizon — sector partner bands part their lower hairline on hover */}
      <div className="space-y-4">
        {SECTORS.map((row) => {
          const isHover = hovered === row.sector;
          return (
            <div
              key={row.sector}
              onMouseEnter={() => setHovered(row.sector)}
              onMouseLeave={() => setHovered(null)}
              className="rounded-xl bg-white px-6 py-4"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                <span className="text-xs font-semibold tracking-[0.06em] uppercase text-[#166F64]">
                  {row.sector}
                </span>
                <span className="text-sm font-medium text-[#122623]">{row.partners}</span>
              </div>
              <div aria-hidden="true" className="mt-3 flex items-center gap-3 overflow-hidden">
                <span
                  className="h-[1px] flex-1 bg-[#166F64]"
                  style={{
                    opacity: isHover ? 0.85 : 0.16,
                    transform: isHover ? 'translateX(-10px)' : 'translateX(0px)',
                    transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
                  }}
                />
                <span
                  className="h-[1px] flex-1 bg-[#166F64]"
                  style={{
                    opacity: isHover ? 0.85 : 0.16,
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
