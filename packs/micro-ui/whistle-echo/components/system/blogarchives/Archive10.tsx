'use client';
/* Artifact: Facility Field-Guide Filing Drawer | Echo: Checklist Notch | Interactions: live search filters entries and rotates matching Checklist Notch ticks */
import {useState} from 'react';
import {ARCHIVE_ENTRIES} from '@/lib/whistle-editorial';

export function Archive10() {
  const [query, setQuery] = useState('');
  const [hovered, setHovered] = useState<string | null>(null);

  const filtered = ARCHIVE_ENTRIES.filter(
    (e) =>
      e.title.toLowerCase().includes(query.toLowerCase()) ||
      e.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <section className="rounded-2xl bg-white border border-[#166F64]/12 p-8">
      {/* Artifact: Facility Field-Guide Filing Drawer | Echo: Checklist Notch | Interactions: search & hover pivot registration tick */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-[#122623]">Filing Drawer Search</h2>
          <p className="text-xs text-[#546E6A] tabular-nums">{filtered.length} matching records</p>
        </div>
        <input
          type="search"
          aria-label="Filter archive entries"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search eucalyptus, medical, glazing..."
          className="w-full sm:w-72 rounded-xl bg-[#F8FBFA] border border-[#166F64]/18 px-3.5 py-2 text-sm"
        />
      </div>

      <div className="mt-5 space-y-2">
        {filtered.map((entry) => {
          const isHover = hovered === entry.id;
          return (
            <div
              key={entry.id}
              onMouseEnter={() => setHovered(entry.id)}
              onMouseLeave={() => setHovered(null)}
              className="rounded-xl px-4 py-3 transition-colors"
              style={{backgroundColor: isHover ? '#E6F1EE' : '#F8FBFA'}}
            >
              <div
                className="flex flex-wrap items-center justify-between gap-2"
                style={{
                  transform: isHover ? 'translateX(5px)' : 'translateX(0px)',
                  transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="block h-2.5 w-1.5 border-b-2 border-r-2 border-[#166F64] shrink-0"
                    style={{
                      transform: isHover ? 'rotate(42deg)' : 'rotate(0deg)',
                      transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  />
                  <span className="text-sm font-semibold text-[#122623]">{entry.title}</span>
                </div>
                <span className="text-xs text-[#546E6A] tabular-nums">{entry.readTime} · {entry.date}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
