'use client';
/* Artifact: Long-Form Formulation Essay | Echo: Parting Horizon | Interactions: pull-quote threshold rules glide apart 10px on hover */
import {useState} from 'react';
import {ArrowRight, BookOpen} from 'lucide-react';
import {ARTICLE_PARAGRAPHS, ARCHIVE_ENTRIES} from '@/lib/whistle-editorial';

export function Post1() {
  const [quoteHovered, setQuoteHovered] = useState(false);
  const entry = ARCHIVE_ENTRIES[0];

  return (
    <article className="rounded-2xl bg-[#F8FBFA] border border-[#166F64]/12 px-6 py-12 md:px-14 md:py-16">
      {/* Artifact: Long-Form Formulation Essay | Echo: Parting Horizon | Interactions: pull quote threshold widens */}
      <header className="mx-auto max-w-[65ch]">
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold tracking-[0.06em] uppercase text-[#166F64]">
          <BookOpen className="h-3.5 w-3.5" />
          <span>{entry.series}</span>
          <span className="text-[#546E6A]">·</span>
          <span className="tabular-nums text-[#546E6A]">{entry.date}</span>
        </div>
        <h1 className="mt-4 text-3xl md:text-4xl font-semibold tracking-[-0.025em] leading-[1.15] text-[#122623]">
          {entry.title}
        </h1>
        <p className="mt-4 text-sm text-[#546E6A]">
          By {entry.author} · {entry.readTime} · {entry.format}
        </p>
      </header>

      <div className="mx-auto mt-10 max-w-[65ch] space-y-6 text-base leading-[1.78] text-[#122623]">
        <p className="first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-5xl first-letter:font-semibold first-letter:leading-none first-letter:text-[#166F64]">
          {ARTICLE_PARAGRAPHS[0]}
        </p>
        <p>{ARTICLE_PARAGRAPHS[1]}</p>

        <figure
          onMouseEnter={() => setQuoteHovered(true)}
          onMouseLeave={() => setQuoteHovered(false)}
          className="my-10 py-6 cursor-default"
        >
          <div aria-hidden="true" className="mb-5 flex items-center gap-4 overflow-hidden">
            <span
              className="h-[1px] flex-1 bg-[#166F64]"
              style={{
                opacity: quoteHovered ? 0.85 : 0.25,
                transform: quoteHovered ? 'translateX(-10px)' : 'translateX(0px)',
                transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
              }}
            />
            <span
              className="h-[1px] flex-1 bg-[#166F64]"
              style={{
                opacity: quoteHovered ? 0.85 : 0.25,
                transform: quoteHovered ? 'translateX(10px)' : 'translateX(0px)',
                transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
              }}
            />
          </div>
          <blockquote className="text-xl md:text-2xl font-medium leading-[1.45] tracking-[-0.015em] text-[#122623]">
            &ldquo;Steam-distilled Australian eucalyptus does not mask yesterday&apos;s air; it lifts the biofilm off shared timber so the room starts from stillness.&rdquo;
          </blockquote>
          <figcaption className="mt-3 text-xs font-semibold uppercase tracking-[0.06em] text-[#166F64]">
            Field Formulation Standard · Truganina Studio
          </figcaption>
          <div aria-hidden="true" className="mt-5 flex items-center gap-4 overflow-hidden">
            <span
              className="h-[1px] flex-1 bg-[#166F64]"
              style={{
                opacity: quoteHovered ? 0.85 : 0.25,
                transform: quoteHovered ? 'translateX(-10px)' : 'translateX(0px)',
                transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
              }}
            />
            <span
              className="h-[1px] flex-1 bg-[#166F64]"
              style={{
                opacity: quoteHovered ? 0.85 : 0.25,
                transform: quoteHovered ? 'translateX(10px)' : 'translateX(0px)',
                transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
              }}
            />
          </div>
        </figure>

        <p>{ARTICLE_PARAGRAPHS[2]}</p>
        <p>{ARTICLE_PARAGRAPHS[3]}</p>
        <p>{ARTICLE_PARAGRAPHS[4]}</p>
      </div>

      <footer className="mx-auto mt-12 max-w-[65ch] rounded-xl bg-white border border-[#166F64]/12 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#166F64]">Author &amp; Next Reading</p>
          <p className="mt-1 text-sm font-semibold text-[#122623]">{entry.author}</p>
          <p className="mt-0.5 text-xs text-[#546E6A]">South Melbourne Studio · Suite 65, Level 4 / 80 Market St</p>
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#166F64] hover:text-[#122623] transition-colors cursor-pointer"
        >
          <span>Next: Castile Soap Across Office Kitchenettes</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </footer>
    </article>
  );
}
