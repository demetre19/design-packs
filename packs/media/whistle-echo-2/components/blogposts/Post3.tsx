/* Artifact: Technical Dilution Specification | Echo: 02 · The Eucalyptus Plume (botanical corner meniscus blooms on spec header and footnote verification callouts) | Interactions: Clicking inline footnote markers opens technical verification notes. */
'use client';

import { useState } from 'react';
import { ARCHIVE_ENTRIES, ARTICLE_BODIES } from '@/lib/editorial';
import { EucalyptusPlume } from '@/components/echo/EchoDecorators';

export function Post3() {
  const entry = ARCHIVE_ENTRIES[2];
  const [footnote, setFootnote] = useState<number | null>(1);

  const notes: Record<number, string> = {
    1: 'Melbourne tap water averages 20–40 mg/L total dissolved solids; distilled water eliminates mineral rings.',
    2: 'Standard 35cm natural rubber blade replaced every 60 route hours to maintain zero-drag edge geometry.',
  };

  return (
    <article className="rounded-2xl bg-white border border-[#D9E6E3] p-8 md:p-12">
      {/* Artifact: Technical Dilution Specification | Echo: 02 · The Eucalyptus Plume | Interactions: Clicking inline footnote markers opens technical verification notes. */}
      <header className="group relative overflow-hidden rounded-xl bg-[#F6F9F8] border border-[#E1ECE9] p-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <EucalyptusPlume />
        <div className="relative z-10 max-w-2xl">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
            Technical Spec {entry.code} · {entry.category}
          </span>
          <h1 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#132A26]">
            {entry.title}
          </h1>
        </div>
        <div className="relative z-10 text-xs text-[#4B6762] space-y-1 shrink-0">
          <p>Author: {entry.author}</p>
          <p>Published: {entry.date} · {entry.readTime}</p>
        </div>
      </header>

      <div className="mt-8 max-w-3xl space-y-5 text-sm sm:text-base leading-[1.7] text-[#2B4843]">
        <p>
          {ARTICLE_BODIES.eucalyptus[0]}{' '}
          <button
            type="button"
            onClick={() => setFootnote(1)}
            className="text-xs font-semibold text-[#166F64] underline cursor-pointer"
          >
            [Note 1]
          </button>
        </p>
        <p>{ARTICLE_BODIES.eucalyptus[1]}</p>

        <div className="my-6 overflow-x-auto rounded-xl border border-[#D9E6E3]">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F6F9F8] border-b border-[#D9E6E3] text-[#4B6762]">
              <tr>
                <th className="p-3.5">Surface</th>
                <th className="p-3.5">Formula</th>
                <th className="p-3.5">Pass Method</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EBF2F0]">
              <tr>
                <td className="p-3.5 font-semibold text-[#132A26]">Interior Partition Glass</td>
                <td className="p-3.5 text-[#4B6762]">Distilled water + 5% vinegar</td>
                <td className="p-3.5 text-[#166F64] font-medium">Single vertical squeegee draw</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[#132A26]">Street Shopfront</td>
                <td className="p-3.5 text-[#4B6762]">Castile drop + pure water</td>
                <td className="p-3.5 text-[#166F64] font-medium">35cm blade + lint-free sill wipe</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          {ARTICLE_BODIES.eucalyptus[2]}{' '}
          <button
            type="button"
            onClick={() => setFootnote(2)}
            className="text-xs font-semibold text-[#166F64] underline cursor-pointer"
          >
            [Note 2]
          </button>
        </p>
        <p>{ARTICLE_BODIES.eucalyptus[3]}</p>
        <p>{ARTICLE_BODIES.eucalyptus[4]}</p>
      </div>

      {footnote && (
        <div className="group relative overflow-hidden mt-6 max-w-3xl rounded-xl bg-[#F6F9F8] border border-[#D9E6E3] p-4 text-xs text-[#4B6762]">
          <EucalyptusPlume active />
          <div className="relative z-10">
            <strong className="text-[#166F64]">Footnote [{footnote}]:</strong> {notes[footnote]}
          </div>
        </div>
      )}

      <footer className="mt-10 pt-6 border-t border-[#EBF2F0] flex flex-wrap justify-between gap-4 text-xs text-[#4B6762]">
        <span>Prepared by {entry.author} · {entry.role}</span>
        <span>Related: {ARCHIVE_ENTRIES[6].code} {ARCHIVE_ENTRIES[6].title}</span>
      </footer>
    </article>
  );
}
