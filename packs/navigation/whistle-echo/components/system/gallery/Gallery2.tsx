'use client';
/* Echo: Squeegee Pass — 14-degree daylight refraction glides across each glazing plate on hover */
import {useState} from 'react';

const PLATES = [
  {title: 'Southbank Tower Glazing', detail: 'Interior partition & atrium clarity'},
  {title: 'Fitzroy Studio Skylights', detail: 'De-ionised pure-water exterior pass'},
];

export function Gallery2() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="rounded-2xl bg-white border border-[#166F64]/12 p-8">
      {/* Echo: Squeegee Pass — architectural glazing plates pass a 14-degree light sheen on hover */}
      <h2 className="text-xl font-semibold text-[#122623]">Glass & Daylight Clarity Showcase</h2>
      <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-6">
        {PLATES.map((p) => {
          const isHover = hovered === p.title;
          return (
            <div
              key={p.title}
              onMouseEnter={() => setHovered(p.title)}
              onMouseLeave={() => setHovered(null)}
              className="relative overflow-hidden rounded-xl bg-[#E6F1EE] p-8 h-48 flex flex-col justify-end cursor-default"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-36 bg-gradient-to-r from-transparent via-white/65 to-transparent"
                style={{
                  transform: isHover ? 'translateX(260%) skewX(-14deg)' : 'translateX(-25%) skewX(-14deg)',
                  opacity: isHover ? 0.95 : 0.45,
                  transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1), opacity 220ms ease-out',
                }}
              />
              <h3 className="relative z-10 text-base font-semibold text-[#122623]">{p.title}</h3>
              <p className="relative z-10 mt-1 text-xs text-[#39524E]">{p.detail}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
