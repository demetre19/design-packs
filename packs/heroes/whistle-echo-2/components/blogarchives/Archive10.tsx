/* Artifact: Read-Time & Format Cross-Index | Echo: 02 · The Eucalyptus Plume (botanical corner meniscus blooms on author switches and cards) | Interactions: Filter by author or reading duration re-orders the index. */
'use client';

import { useState } from 'react';
import { ARCHIVE_ENTRIES } from '@/lib/editorial';
import { EucalyptusPlume } from '@/components/echo/EchoDecorators';

export function Archive10() {
  const [authorFilter, setAuthorFilter] = useState<'All' | 'Ivan Tan' | 'Katrina'>('All');
  const entries =
    authorFilter === 'All'
      ? ARCHIVE_ENTRIES
      : ARCHIVE_ENTRIES.filter((e) => e.author === authorFilter);

  return (
    <section className="rounded-2xl bg-[#F6F9F8] border border-[#D9E6E3] p-8 md:p-10">
      {/* Artifact: Read-Time & Format Cross-Index | Echo: 02 · The Eucalyptus Plume | Interactions: Filter by author or reading duration re-orders the index. */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#D9E6E3]">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
            Authorship &amp; Format Matrix
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#132A26]">
            Published Field Notes
          </h2>
        </div>

        <div className="flex gap-1.5">
          {(['All', 'Ivan Tan', 'Katrina'] as const).map((a) => {
            const active = a === authorFilter;
            return (
              <button
                key={a}
                type="button"
                onClick={() => setAuthorFilter(a)}
                className={`group relative overflow-hidden rounded-lg border px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
                  active
                    ? 'bg-[#166F64] border-[#166F64] text-white'
                    : 'bg-white border-[#D9E6E3] text-[#132A26]'
                }`}
              >
                <EucalyptusPlume active={active} tone={active ? 'dark' : 'light'} />
                <span className="relative z-10">{a}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        {entries.map((entry) => (
          <a
            key={entry.id}
            href={`#${entry.id}`}
            className="group relative overflow-hidden rounded-xl bg-white border border-[#D9E6E3] p-5"
          >
            <EucalyptusPlume />
            <div className="relative z-10 flex justify-between text-xs text-[#4B6762]">
              <span className="font-semibold text-[#166F64]">{entry.author}</span>
              <span>
                {entry.date} · {entry.readTime}
              </span>
            </div>
            <h3 className="relative z-10 mt-2 text-sm font-semibold text-[#132A26]">
              {entry.title}
            </h3>
            <p className="relative z-10 mt-1 text-xs text-[#4B6762]">{entry.format}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
