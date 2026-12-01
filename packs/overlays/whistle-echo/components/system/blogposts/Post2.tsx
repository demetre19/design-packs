'use client';
/* Artifact: Literary Studio Folio | Echo: Eucalyptus Vapor | Interactions: margin pull-quote and glossary triggers breathe open flank brackets on hover */
import {useState} from 'react';
import {Feather} from 'lucide-react';
import {ARTICLE_PARAGRAPHS, ARCHIVE_ENTRIES} from '@/lib/whistle-editorial';

export function Post2() {
  const [hoveredNote, setHoveredNote] = useState<string | null>(null);
  const entry = ARCHIVE_ENTRIES[3];

  return (
    <article className="rounded-2xl bg-white border border-[#166F64]/12 p-8 md:p-14">
      {/* Artifact: Literary Studio Folio | Echo: Eucalyptus Vapor | Interactions: flank brackets breathe outward */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <aside className="lg:col-span-4 space-y-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[#166F64]">
              <Feather className="h-3.5 w-3.5" />
              <span>{entry.series}</span>
            </div>
            <p className="mt-2 text-xs text-[#546E6A] tabular-nums">{entry.code} · {entry.date}</p>
          </div>

          <div
            onMouseEnter={() => setHoveredNote('quote')}
            onMouseLeave={() => setHoveredNote(null)}
            className="relative rounded-xl bg-[#F8FBFA] px-5 py-5 cursor-default"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-3 bottom-3 left-2 w-2 rounded-l-full border-l-2 border-[#166F64]"
              style={{
                opacity: hoveredNote === 'quote' ? 1 : 0.35,
                transform: hoveredNote === 'quote' ? 'translateX(-4px)' : 'translateX(0px)',
                transition: 'transform 200ms ease-out, opacity 200ms ease-out',
              }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-3 bottom-3 right-2 w-2 rounded-r-full border-r-2 border-[#166F64]"
              style={{
                opacity: hoveredNote === 'quote' ? 1 : 0.35,
                transform: hoveredNote === 'quote' ? 'translateX(4px)' : 'translateX(0px)',
                transition: 'transform 200ms ease-out, opacity 200ms ease-out',
              }}
            />
            <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#166F64]">Margin Pull-Quote</p>
            <p className="mt-2 text-sm font-medium leading-relaxed text-[#122623]">
              &ldquo;Scheduled 60–90 day walkthroughs surface traffic-lane wear long before an office manager has to chase.&rdquo;
            </p>
          </div>

          <div
            onMouseEnter={() => setHoveredNote('cadence')}
            onMouseLeave={() => setHoveredNote(null)}
            className="relative rounded-xl bg-[#E6F1EE]/65 px-5 py-4 cursor-default"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-3 bottom-3 left-2 w-2 rounded-l-full border-l-2 border-[#166F64]"
              style={{
                opacity: hoveredNote === 'cadence' ? 1 : 0.3,
                transform: hoveredNote === 'cadence' ? 'translateX(-4px)' : 'translateX(0px)',
                transition: 'transform 200ms ease-out, opacity 200ms ease-out',
              }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-3 bottom-3 right-2 w-2 rounded-r-full border-r-2 border-[#166F64]"
              style={{
                opacity: hoveredNote === 'cadence' ? 1 : 0.3,
                transform: hoveredNote === 'cadence' ? 'translateX(4px)' : 'translateX(0px)',
                transition: 'transform 200ms ease-out, opacity 200ms ease-out',
              }}
            />
            <p className="text-xs font-semibold text-[#122623]">Ambassador Dispatch</p>
            <p className="mt-1 text-xs leading-relaxed text-[#39524E]">
              Every Melbourne CBD, Southbank, Richmond, and Collingwood site receives an unhurried audit every quarter.
            </p>
          </div>
        </aside>

        <div className="lg:col-span-8">
          <h1 className="text-3xl md:text-4xl font-semibold tracking-[-0.025em] leading-[1.15] text-[#122623]">
            {entry.title}
          </h1>
          <p className="mt-3 text-sm text-[#546E6A]">
            {entry.author} · {entry.readTime}
          </p>

          <div className="mt-8 space-y-6 text-base leading-[1.75] text-[#122623]">
            <p>{ARTICLE_PARAGRAPHS[3]}</p>
            <p>{ARTICLE_PARAGRAPHS[0]}</p>
            <p>
              In conventional facilities contracts, quality drifts quietly between month three and month nine because no single named human owns the outcome. A cleaner rotates without notice, dispensers run low on Friday afternoons, and small smudges on internal boardroom glazing accumulate until the client decides to re-tender.
            </p>
            <p>{ARTICLE_PARAGRAPHS[1]}</p>
            <p>{ARTICLE_PARAGRAPHS[4]}</p>
          </div>

          <footer className="mt-12 border-t border-[#166F64]/15 pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#546E6A]">
            <span>Verified Operations Folio · Whistle Clean Australia (Est. 2014)</span>
            <span className="tabular-nums text-[#166F64] font-semibold">Queries: (03) 7003 2223</span>
          </footer>
        </div>
      </div>
    </article>
  );
}
