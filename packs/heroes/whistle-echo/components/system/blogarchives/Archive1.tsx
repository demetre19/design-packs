'use client';
/* Artifact: Seasonal Melbourne Bulletin Timeline | Echo: Parting Horizon | Interactions: entries part threshold rules beneath seasonal dividers on hover */
import {useState} from 'react';
import {ARCHIVE_ENTRIES} from '@/lib/whistle-editorial';

const SEASONS = ['Spring 2026', 'Winter 2026', 'Autumn 2026', '2025 Archive'] as const;

export function Archive1() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section className="rounded-2xl bg-[#F8FBFA] border border-[#166F64]/12 p-8 md:p-12">
      {/* Artifact: Seasonal Melbourne Bulletin Timeline | Echo: Parting Horizon | Interactions: entry threshold widens on hover */}
      <header className="max-w-2xl">
        <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#166F64]">
          Chronological Seasonal Bulletin
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-[-0.02em] text-[#122623]">
          Natural Cleaning & Operations Archive
        </h2>
      </header>

      <div className="mt-10 space-y-10">
        {SEASONS.map((season) => {
          const items = ARCHIVE_ENTRIES.filter((e) => e.season === season);
          return (
            <div key={season} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-3">
                <h3 className="text-sm font-semibold text-[#166F64] sticky top-20">{season}</h3>
              </div>
              <div className="lg:col-span-9 space-y-4">
                {items.map((entry) => {
                  const isHover = hoveredId === entry.id;
                  return (
                    <article
                      key={entry.id}
                      onMouseEnter={() => setHoveredId(entry.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      className="rounded-xl bg-white p-6 cursor-pointer"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#546E6A]">
                        <span>{entry.series} · {entry.format}</span>
                        <span className="tabular-nums">{entry.date} · {entry.readTime}</span>
                      </div>
                      <h4 className="mt-2 text-lg font-semibold text-[#122623]">{entry.title}</h4>
                      <p className="mt-1.5 text-sm text-[#39524E]">{entry.summary}</p>
                      <div aria-hidden="true" className="mt-4 flex items-center gap-3 overflow-hidden">
                        <span
                          className="h-[1px] flex-1 bg-[#166F64]"
                          style={{
                            opacity: isHover ? 0.9 : 0.18,
                            transform: isHover ? 'translateX(-10px)' : 'translateX(0px)',
                            transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
                          }}
                        />
                        <span
                          className="h-[1px] flex-1 bg-[#166F64]"
                          style={{
                            opacity: isHover ? 0.9 : 0.18,
                            transform: isHover ? 'translateX(10px)' : 'translateX(0px)',
                            transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
                          }}
                        />
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
