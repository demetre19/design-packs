'use client';
/* Artifact: Two-Column Broadsheet Chemistry Feature | Echo: Eucalyptus Vapor | Interactions: comparison callout brackets breathe outward 4px on hover */
import {useState} from 'react';
import {Leaf} from 'lucide-react';
import {ARTICLE_PARAGRAPHS, ARCHIVE_ENTRIES} from '@/lib/whistle-editorial';

export function Post10() {
  const [hoveredCallout, setHoveredCallout] = useState(false);
  const entry = ARCHIVE_ENTRIES[7];

  return (
    <article className="rounded-2xl bg-[#F8FBFA] border border-[#166F64]/12 p-8 md:p-14">
      {/* Artifact: Two-Column Broadsheet Chemistry Feature | Echo: Eucalyptus Vapor */}
      <header className="border-b-2 border-[#122623] pb-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[#166F64]">
          <span className="inline-flex items-center gap-2">
            <Leaf className="h-3.5 w-3.5" />
            Melbourne Broadsheet Feature · Botanical vs Petrochemical
          </span>
          <span className="tabular-nums text-[#546E6A]">Issue {entry.code} · {entry.date}</span>
        </div>
        <h1 className="mt-4 text-3xl md:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#122623]">
          Why Bio-Active Eucalyptus &amp; Oxygenated Peroxide Replaced Chlorine in Inner Melbourne
        </h1>
        <p className="mt-3 text-sm text-[#39524E]">
          {entry.summary}
        </p>
      </header>

      <div className="mt-8 columns-1 md:columns-2 gap-10 space-y-6 text-base leading-[1.72] text-[#122623]">
        <p className="break-inside-avoid">{ARTICLE_PARAGRAPHS[1]}</p>
        <p className="break-inside-avoid">{ARTICLE_PARAGRAPHS[0]}</p>

        <div
          onMouseEnter={() => setHoveredCallout(true)}
          onMouseLeave={() => setHoveredCallout(false)}
          className="break-inside-avoid relative my-4 rounded-xl bg-white px-6 py-5 border border-[#166F64]/15 cursor-default"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 bottom-3 left-2 w-2 rounded-l-full border-l-2 border-[#166F64]"
            style={{
              opacity: hoveredCallout ? 1 : 0.35,
              transform: hoveredCallout ? 'translateX(-4px)' : 'translateX(0px)',
              transition: 'transform 200ms ease-out, opacity 200ms ease-out',
            }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 bottom-3 right-2 w-2 rounded-r-full border-r-2 border-[#166F64]"
            style={{
              opacity: hoveredCallout ? 1 : 0.35,
              transform: hoveredCallout ? 'translateX(4px)' : 'translateX(0px)',
              transition: 'transform 200ms ease-out, opacity 200ms ease-out',
            }}
          />
          <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#166F64]">Broadsheet Verdict</p>
          <p className="mt-2 text-sm font-medium text-[#122623]">
            3% hydrogen peroxide brightens tiled grout cleanly while 90% eucalyptus leaves zero harsh petrochemical vapours across shared desks.
          </p>
        </div>

        <p className="break-inside-avoid">{ARTICLE_PARAGRAPHS[2]}</p>
        <p className="break-inside-avoid">{ARTICLE_PARAGRAPHS[3]}</p>
        <p className="break-inside-avoid">{ARTICLE_PARAGRAPHS[4]}</p>
      </div>

      <footer className="mt-10 border-t border-[#166F64]/15 pt-5 flex flex-wrap items-center justify-between gap-4 text-xs text-[#546E6A]">
        <span>Published by {entry.author} · Established 2014 in Truganina, Victoria</span>
        <span className="font-semibold text-[#166F64]">No Lock-In Contracts · 24-Hour Quotes</span>
      </footer>
    </article>
  );
}
