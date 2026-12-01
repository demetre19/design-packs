/* Artifact: Colour-Coded Filing Drawer | Echo: 03 · The Microfibre Fold (corner fold tucks and lifts across colour-coded filing tabs and guides) | Interactions: Selecting any filing folder reveals matching studio guides. */
'use client';

import { useState } from 'react';
import { FolderOpen } from 'lucide-react';
import { ARCHIVE_ENTRIES } from '@/lib/editorial';
import { MicrofibreFold } from '@/components/echo/EchoDecorators';

export function Archive9() {
  const folders = ['Botanical Care', 'Surface Care', 'Glass & Chrome', 'Clinical Hygiene', 'Operations'] as const;
  const [folder, setFolder] = useState<(typeof folders)[number]>('Botanical Care');
  const matching = ARCHIVE_ENTRIES.filter((e) => e.category === folder);
  const allOther = ARCHIVE_ENTRIES.filter((e) => e.category !== folder).slice(0, 4);

  return (
    <section className="rounded-2xl bg-white border border-[#D9E6E3] p-8 md:p-10">
      {/* Artifact: Colour-Coded Filing Drawer | Echo: 03 · The Microfibre Fold | Interactions: Selecting any filing folder reveals matching studio guides. */}
      <div className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
        <FolderOpen className="w-4 h-4" />
        <span>Zone Filing Cabinet</span>
      </div>
      <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#132A26]">
        Browse by Microfibre &amp; Formulation Folder
      </h2>

      <div className="mt-6 flex flex-wrap gap-2">
        {folders.map((f) => {
          const active = f === folder;
          return (
            <button
              key={f}
              type="button"
              onClick={() => setFolder(f)}
              className={`group relative overflow-hidden rounded-xl border px-4 pr-9 py-2 text-xs font-semibold cursor-pointer ${
                active
                  ? 'bg-[#166F64] border-[#166F64] text-white'
                  : 'bg-[#F6F9F8] border-[#D9E6E3] text-[#132A26]'
              }`}
            >
              <MicrofibreFold active={active} tone={active ? 'dark' : 'light'} />
              <span className="relative z-10">{f}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 space-y-2.5">
        {matching.map((entry) => (
          <div
            key={entry.id}
            className="group relative overflow-hidden rounded-xl bg-[#F6F9F8] border border-[#E1ECE9] p-5 pr-12"
          >
            <MicrofibreFold active />
            <div className="relative z-10 text-xs font-semibold text-[#166F64]">
              {entry.code} · {entry.date} · {entry.readTime}
            </div>
            <h3 className="relative z-10 mt-1 text-base font-semibold text-[#132A26]">
              {entry.title}
            </h3>
            <p className="relative z-10 mt-1 text-sm text-[#4B6762]">{entry.summary}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-5 border-t border-[#EBF2F0]">
        <p className="text-xs font-semibold text-[#4B6762] mb-2.5">Cross-referenced folders</p>
        <div className="flex flex-wrap gap-3 text-xs text-[#4B6762]">
          {allOther.map((o) => (
            <span key={o.id} className="truncate max-w-xs">
              {o.code}: {o.title}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
