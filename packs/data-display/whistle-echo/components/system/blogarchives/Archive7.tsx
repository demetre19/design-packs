'use client';
/* Artifact: Botanical Surface Specimen Plates | Echo: Microfibre Fold | Interactions: plate tiles peel top-right cloth corner and reveal specimen metadata */
import {useState} from 'react';
import {ARCHIVE_ENTRIES} from '@/lib/whistle-editorial';

export function Archive7() {
  const [hovered, setHovered] = useState<string | null>(null);
  const plates = ARCHIVE_ENTRIES.slice(0, 6);

  return (
    <section className="rounded-2xl bg-[#F8FBFA] p-8">
      {/* Artifact: Botanical Surface Specimen Plates | Echo: Microfibre Fold | Interactions: specimen plates lift and open fold */}
      <h2 className="text-2xl font-semibold text-[#122623]">Visual Surface & Formula Plates</h2>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {plates.map((plate) => {
          const isHover = hovered === plate.id;
          return (
            <article
              key={plate.id}
              onMouseEnter={() => setHovered(plate.id)}
              onMouseLeave={() => setHovered(null)}
              className="relative overflow-hidden rounded-2xl bg-white p-5 cursor-pointer"
              style={{
                transform: isHover ? 'translateY(-2px)' : 'translateY(0px)',
                transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 h-6 w-6 origin-top-right bg-[#E6F1EE]"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 100% 100%)',
                  transform: isHover ? 'scale(1.35)' : 'scale(1)',
                  transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 h-6 w-6 origin-top-right bg-[#166F64]/20"
                style={{
                  clipPath: 'polygon(0 0, 0 100%, 100% 100%)',
                  transform: isHover ? 'scale(1.35)' : 'scale(1)',
                  transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              />
              <div
                className="h-32 rounded-xl p-4 flex items-end justify-between"
                style={{backgroundColor: plate.plateTone === '#166F64' ? '#E6F1EE' : plate.plateTone}}
              >
                <span className="text-xs font-semibold text-[#166F64] tabular-nums">{plate.code}</span>
                <span className="text-xs text-[#39524E]">{plate.format}</span>
              </div>
              <h3 className="mt-4 text-sm font-semibold text-[#122623]">{plate.title}</h3>
              <p className="mt-1.5 text-xs text-[#546E6A]">{plate.date} · {plate.readTime}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
