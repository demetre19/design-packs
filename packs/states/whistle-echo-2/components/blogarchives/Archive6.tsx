/* Artifact: Editor's Pick Broadsheet | Echo: 05 · The Sunlit Threshold (18-degree morning light shaft glides across broadsheet lead and briefs on hover) | Interactions: Hovering brief tiles washes morning light across the mineral surface. */
'use client';

import { ARCHIVE_ENTRIES } from '@/lib/editorial';
import { SunlitShaft } from '@/components/echo/EchoDecorators';

export function Archive6() {
  const editorPick = ARCHIVE_ENTRIES[5];
  const briefs = ARCHIVE_ENTRIES.filter((_, i) => i !== 5);

  return (
    <section className="rounded-2xl bg-[#F6F9F8] border border-[#D9E6E3] p-8 md:p-10">
      {/* Artifact: Editor's Pick Broadsheet | Echo: 05 · The Sunlit Threshold | Interactions: Hovering brief tiles washes morning light across the mineral surface. */}
      <article className="group relative overflow-hidden rounded-2xl bg-[#E1EEEC] border border-[#D9E6E3] p-8">
        <SunlitShaft />
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#166F64] font-semibold">
          <span>Editor’s Selection · {editorPick.series}</span>
          <span>
            {editorPick.date} · {editorPick.readTime}
          </span>
        </div>
        <h2 className="relative z-10 mt-3 text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#132A26]">
          {editorPick.title}
        </h2>
        <p className="relative z-10 mt-3 text-sm leading-[1.65] text-[#4B6762] max-w-3xl">
          {editorPick.summary}
        </p>
        <p className="relative z-10 mt-4 text-xs text-[#4B6762]">
          By {editorPick.author} · {editorPick.format}
        </p>
      </article>

      <div className="mt-6 columns-1 md:columns-2 gap-4 space-y-4">
        {briefs.map((b) => (
          <a
            key={b.id}
            href={`#${b.id}`}
            className="group relative overflow-hidden break-inside-avoid block rounded-xl bg-white border border-[#D9E6E3] p-5"
          >
            <SunlitShaft />
            <div className="relative z-10 text-[11px] font-medium text-[#4B6762]">
              {b.category} · {b.date} · {b.readTime}
            </div>
            <h3 className="relative z-10 mt-1.5 text-sm font-semibold text-[#132A26]">
              {b.title}
            </h3>
          </a>
        ))}
      </div>
    </section>
  );
}
