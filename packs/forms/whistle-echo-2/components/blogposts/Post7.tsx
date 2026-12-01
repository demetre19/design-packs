/* Artifact: Structured Field Report | Echo: Executive summary and numbered section headers carry a 2px #166F64 left rule | Interactions: Hovering summary metrics clears each row laterally. */
'use client';

import { ARCHIVE_ENTRIES, ARTICLE_BODIES } from '@/lib/editorial';

export function Post7() {
  const entry = ARCHIVE_ENTRIES[5];
  const headings = ['01. Background', '02. Textile Zoning', '03. Laundry Cycles', '04. Botanical Mist', '05. Site Audit Outcome'];

  return (
    <article className="rounded-2xl bg-white border border-[#D9E6E3] p-8 md:p-12">
      {/* Artifact: Structured Field Report | Echo: Executive summary and numbered section headers carry a 2px #166F64 left rule | Interactions: Hovering summary metrics clears each row laterally. */}
      <header className="pb-6 border-b border-[#D9E6E3]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
          Field Report · {entry.code} · {entry.date}
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-[-0.025em] text-[#132A26]">
          {entry.title}
        </h1>
        <p className="mt-2 text-xs text-[#4B6762]">
          Prepared by {entry.author} · {entry.readTime}
        </p>
      </header>

      <section className="mt-8 rounded-xl bg-[#F6F9F8] border-l-2 border-[#166F64] p-6">
        <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#166F64]">
          Executive Summary
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#132A26]">{entry.summary}</p>
      </section>

      <div className="mt-8 space-y-6 max-w-3xl">
        {ARTICLE_BODIES.protocol.map((body, idx) => (
          <section key={headings[idx]}>
            <h3 className="text-sm font-semibold text-[#166F64] tabular-nums">
              {headings[idx]}
            </h3>
            <p className="mt-1.5 text-sm sm:text-base leading-[1.7] text-[#2B4843]">{body}</p>
          </section>
        ))}
      </div>

      <footer className="mt-10 pt-6 border-t border-[#EBF2F0] flex flex-wrap justify-between gap-4 text-xs text-[#4B6762]">
        <span>Report Author: {entry.author}</span>
        <span>Retention Model: Zero Lock-In Contracts</span>
      </footer>
    </article>
  );
}
