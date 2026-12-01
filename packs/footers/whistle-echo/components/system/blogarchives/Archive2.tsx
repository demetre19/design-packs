'use client';
/* Artifact: Reverse-Chronological Field Dispatch Ledger | Echo: Checklist Notch | Interactions: dispatch rows pivot registration tick and slide 5px right */
import {useState} from 'react';
import {ARCHIVE_ENTRIES} from '@/lib/whistle-editorial';

export function Archive2() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [sortAsc, setSortAsc] = useState(false);

  const ordered = sortAsc ? [...ARCHIVE_ENTRIES].reverse() : ARCHIVE_ENTRIES;

  return (
    <section className="rounded-2xl bg-white border border-[#166F64]/12 p-8 md:p-10">
      {/* Artifact: Reverse-Chronological Field Dispatch Ledger | Echo: Checklist Notch | Interactions: rows pivot check tick and sort order toggles */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#166F64]/12">
        <div>
          <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#166F64]">
            Field Dispatch Ledger
          </p>
          <h2 className="mt-1 text-2xl font-semibold text-[#122623]">Chronological Publication Log</h2>
        </div>
        <button
          type="button"
          onClick={() => setSortAsc((p) => !p)}
          className="rounded-lg bg-[#E6F1EE] px-4 py-2 text-xs font-semibold text-[#166F64] cursor-pointer"
        >
          {sortAsc ? 'Oldest First' : 'Newest First'}
        </button>
      </div>

      <div className="mt-5 space-y-2">
        {ordered.map((entry) => {
          const isHover = hovered === entry.id;
          return (
            <a
              key={entry.id}
              href={`#${entry.id}`}
              onMouseEnter={() => setHovered(entry.id)}
              onMouseLeave={() => setHovered(null)}
              className="block rounded-xl px-4 py-3.5 transition-colors"
              style={{backgroundColor: isHover ? '#E6F1EE' : '#F8FBFA'}}
            >
              <div
                className="flex flex-col md:flex-row md:items-center justify-between gap-2"
                style={{
                  transform: isHover ? 'translateX(5px)' : 'translateX(0px)',
                  transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    aria-hidden="true"
                    className="block h-2.5 w-1.5 border-b-2 border-r-2 border-[#166F64] shrink-0"
                    style={{
                      transform: isHover ? 'rotate(42deg)' : 'rotate(0deg)',
                      transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  />
                  <span className="text-xs font-semibold text-[#166F64] tabular-nums shrink-0">{entry.date}</span>
                  <span className="text-sm font-semibold text-[#122623] truncate">{entry.title}</span>
                </div>
                <span className="text-xs text-[#546E6A] whitespace-nowrap shrink-0">
                  {entry.category} · {entry.readTime}
                </span>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
