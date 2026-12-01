'use client';
/* Artifact: Glazing & Daylight Folio Plates | Echo: Squeegee Pass | Interactions: visual plate bays sweep 14-degree daylight refraction across caption headers */
import {useState} from 'react';
import {ARCHIVE_ENTRIES} from '@/lib/whistle-editorial';

export function Archive8() {
  const [hovered, setHovered] = useState<string | null>(null);
  const items = ARCHIVE_ENTRIES.slice(0, 6);

  return (
    <section className="rounded-2xl bg-white border border-[#166F64]/12 p-8">
      {/* Artifact: Glazing & Daylight Folio Plates | Echo: Squeegee Pass | Interactions: daylight sheen sweeps hovered plate */}
      <h2 className="text-2xl font-semibold text-[#122623]">Daylight & Glazing Editorial Folio</h2>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map((item) => {
          const isHover = hovered === item.id;
          return (
            <article
              key={item.id}
              onMouseEnter={() => setHovered(item.id)}
              onMouseLeave={() => setHovered(null)}
              className="relative overflow-hidden rounded-xl bg-[#E6F1EE] p-6 min-h-[180px] flex flex-col justify-between cursor-pointer"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-36 bg-gradient-to-r from-transparent via-white/65 to-transparent"
                style={{
                  transform: isHover ? 'translateX(280%) skewX(-14deg)' : 'translateX(-25%) skewX(-14deg)',
                  opacity: isHover ? 0.95 : 0.4,
                  transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1), opacity 220ms ease-out',
                }}
              />
              <div className="relative z-10 flex items-center justify-between text-xs text-[#166F64] font-semibold">
                <span>{item.category}</span>
                <span className="tabular-nums">{item.date}</span>
              </div>
              <div className="relative z-10 mt-6">
                <h3 className="text-lg font-semibold text-[#122623]">{item.title}</h3>
                <p className="mt-1 text-xs text-[#39524E]">{item.readTime} · {item.author}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
