'use client';
/* Artifact: Dense Tabular Natural Cleaning Index | Echo: Parting Horizon | Interactions: index rows widen center clearing beneath tabular columns on hover */
import {useState} from 'react';
import {ARCHIVE_ENTRIES} from '@/lib/whistle-editorial';

export function Archive3() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="rounded-2xl bg-[#F8FBFA] p-8 md:p-10">
      {/* Artifact: Dense Tabular Natural Cleaning Index | Echo: Parting Horizon | Interactions: table rows part threshold rule */}
      <h2 className="text-2xl font-semibold text-[#122623]">Complete Natural Cleaning Index</h2>
      <p className="mt-1 text-sm text-[#39524E]">Type-led technical register · {ARCHIVE_ENTRIES.length} published monographs</p>

      <div className="mt-6 overflow-x-auto">
        <div className="min-w-[640px]">
          <div className="grid grid-cols-12 pb-3 text-xs font-semibold tracking-[0.06em] uppercase text-[#546E6A]">
            <div className="col-span-2">Ref</div>
            <div className="col-span-5">Monograph Title</div>
            <div className="col-span-3">Series / Format</div>
            <div className="col-span-2 text-right">Length</div>
          </div>

          {ARCHIVE_ENTRIES.map((entry) => {
            const isHover = hovered === entry.id;
            return (
              <div
                key={entry.id}
                onMouseEnter={() => setHovered(entry.id)}
                onMouseLeave={() => setHovered(null)}
                className="pt-3.5 pb-2 cursor-pointer"
              >
                <div className="grid grid-cols-12 items-baseline gap-3 text-sm">
                  <div className="col-span-2 text-xs font-semibold text-[#166F64] tabular-nums">{entry.code}</div>
                  <div className="col-span-5 font-semibold text-[#122623]">{entry.title}</div>
                  <div className="col-span-3 text-xs text-[#39524E]">{entry.series} · {entry.format}</div>
                  <div className="col-span-2 text-right text-xs text-[#546E6A] tabular-nums">{entry.readTime}</div>
                </div>
                <div aria-hidden="true" className="mt-3 flex items-center gap-3 overflow-hidden">
                  <span
                    className="h-[1px] flex-1 bg-[#166F64]"
                    style={{
                      opacity: isHover ? 0.9 : 0.16,
                      transform: isHover ? 'translateX(-10px)' : 'translateX(0px)',
                      transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
                    }}
                  />
                  <span
                    className="h-[1px] flex-1 bg-[#166F64]"
                    style={{
                      opacity: isHover ? 0.9 : 0.16,
                      transform: isHover ? 'translateX(10px)' : 'translateX(0px)',
                      transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
