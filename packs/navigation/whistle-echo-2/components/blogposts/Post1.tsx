/* Artifact: Long-Form Editorial Essay | Echo: 2px #166F64 vertical rule anchors the pull quote and sweeps across related series links on hover | Interactions: Related series links reveal a lateral squeegee pass. */
'use client';

import { ArrowRight } from 'lucide-react';
import { ARCHIVE_ENTRIES, ARTICLE_BODIES } from '@/lib/editorial';

export function Post1() {
  const entry = ARCHIVE_ENTRIES[0];
  const related = ARCHIVE_ENTRIES.slice(1, 4);

  return (
    <article className="rounded-2xl bg-white border border-[#D9E6E3] px-8 py-12 md:px-14">
      {/* Artifact: Long-Form Editorial Essay | Echo: 2px #166F64 vertical rule anchors the pull quote and sweeps across related series links on hover | Interactions: Related series links reveal a lateral squeegee pass. */}
      <header className="max-w-2xl mx-auto text-center pb-8 border-b border-[#EBF2F0]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
          {entry.series} · {entry.readTime}
        </p>
        <h1 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.12] text-[#132A26]">
          {entry.title}
        </h1>
        <p className="mt-4 text-xs text-[#4B6762]">
          By {entry.author} · {entry.date} · {entry.format}
        </p>
      </header>

      <div className="max-w-2xl mx-auto mt-10 space-y-6 text-base leading-[1.75] text-[#2B4843]">
        <p className="first-letter:float-left first-letter:text-5xl first-letter:font-semibold first-letter:text-[#166F64] first-letter:mr-3 first-letter:leading-[0.9]">
          {ARTICLE_BODIES.eucalyptus[0]}
        </p>
        <p>{ARTICLE_BODIES.eucalyptus[1]}</p>

        <blockquote className="my-8 pl-6 border-l-2 border-[#166F64] text-xl font-medium leading-[1.45] text-[#132A26]">
          “When cleaning brings genuine oxygen and clarity into a room, teams arrive to a calmer,
          healthier space.”
        </blockquote>

        <p>{ARTICLE_BODIES.eucalyptus[2]}</p>
        <p>{ARTICLE_BODIES.eucalyptus[3]}</p>
        <p>{ARTICLE_BODIES.eucalyptus[4]}</p>
      </div>

      <footer className="max-w-2xl mx-auto mt-12 pt-8 border-t border-[#D9E6E3]">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4B6762]">
          <span>
            <strong className="text-[#132A26]">{entry.author}</strong> — {entry.role}
          </span>
          <span>Series: {entry.series}</span>
        </div>

        <div className="mt-6 space-y-2">
          {related.map((r) => (
            <a
              key={r.id}
              href={`#${r.id}`}
              className="group relative overflow-hidden rounded-xl bg-[#F6F9F8] border border-[#E1ECE9] px-4 py-3 flex items-center justify-between gap-4"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-full bg-[#166F64]/[0.07] border-r-2 border-[#166F64] -translate-x-[calc(100%-2px)] group-hover:translate-x-0 transition-transform duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              />
              <span className="relative z-10 text-xs font-semibold text-[#132A26]">{r.title}</span>
              <ArrowRight className="relative z-10 w-3.5 h-3.5 text-[#166F64] shrink-0" />
            </a>
          ))}
        </div>
      </footer>
    </article>
  );
}
