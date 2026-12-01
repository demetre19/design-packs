'use client';
/* Echo: Microfibre Fold — upper-right colour-coded corner fold peels open 1.35x on each zone plate */
import {useState} from 'react';

const ZONES = [
  {zone: 'Red Zone · Washrooms', note: 'Dedicated sanitary microfibre & botanical disinfectant', swatch: '#C94A4A'},
  {zone: 'Blue Zone · Workstations & Glass', note: 'Streak-free desks, meeting tables & internal partitions', swatch: '#166F64'},
  {zone: 'Green Zone · Kitchens & Childcare', note: 'Food-safe, child-safe plant surfactants', swatch: '#3B8F6E'},
];

export function Gallery1() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="rounded-2xl bg-[#F8FBFA] p-8">
      {/* Echo: Microfibre Fold — colour-coded zone plates reveal folded cloth corners on hover */}
      <h2 className="text-xl font-semibold text-[#122623]">Colour-Coded Microfibre Zone Plates</h2>
      <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-5">
        {ZONES.map((z) => {
          const isHover = hovered === z.zone;
          return (
            <div
              key={z.zone}
              onMouseEnter={() => setHovered(z.zone)}
              onMouseLeave={() => setHovered(null)}
              className="relative overflow-hidden rounded-xl bg-white p-6"
              style={{
                transform: isHover ? 'translateY(-2px)' : 'translateY(0px)',
                transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 h-7 w-7 origin-top-right bg-[#E6F1EE]"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 100% 100%)',
                  transform: isHover ? 'scale(1.35)' : 'scale(1)',
                  transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 h-7 w-7 origin-top-right"
                style={{
                  backgroundColor: z.swatch,
                  opacity: 0.28,
                  clipPath: 'polygon(0 0, 0 100%, 100% 100%)',
                  transform: isHover ? 'scale(1.35)' : 'scale(1)',
                  transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              />
              <div className="h-24 rounded-lg bg-[#E6F1EE]/60 flex items-end p-3">
                <span className="text-xs font-semibold text-[#166F64]">{z.zone}</span>
              </div>
              <p className="mt-3 text-sm text-[#39524E]">{z.note}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
