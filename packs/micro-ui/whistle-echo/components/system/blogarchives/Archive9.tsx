'use client';
/* Artifact: Tree-Nation & Botanical Volume Archive | Echo: Sapling Ring | Interactions: volume rows rotate open growth-ring markers on hover */
import {useState} from 'react';
import {ARCHIVE_ENTRIES} from '@/lib/whistle-editorial';

export function Archive9() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="rounded-2xl bg-[#F8FBFA] border border-[#166F64]/12 p-8">
      {/* Artifact: Tree-Nation & Botanical Volume Archive | Echo: Sapling Ring | Interactions: open arc rotates 60deg per entry */}
      <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#166F64]">
        Volume I–IX · Reforestation & Care
      </p>
      <h2 className="mt-2 text-2xl font-semibold text-[#122623]">Complete Bound Archive</h2>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        {ARCHIVE_ENTRIES.map((entry) => {
          const isHover = hovered === entry.id;
          return (
            <article
              key={entry.id}
              onMouseEnter={() => setHovered(entry.id)}
              onMouseLeave={() => setHovered(null)}
              className="rounded-xl bg-white p-5 flex items-start gap-4 cursor-pointer"
            >
              <span aria-hidden="true" className="relative mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center">
                <span
                  className="absolute inset-0 rounded-full border-2 border-[#166F64] border-t-transparent"
                  style={{
                    transform: isHover ? 'rotate(60deg)' : 'rotate(-15deg)',
                    transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                />
                <span className="h-1.5 w-1.5 rounded-full bg-[#166F64]" />
              </span>
              <div>
                <p className="text-xs text-[#546E6A] tabular-nums">{entry.date} · {entry.readTime}</p>
                <h3 className="mt-1 text-sm font-semibold text-[#122623]">{entry.title}</h3>
                <p className="mt-1 text-xs text-[#39524E]">{entry.series}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
