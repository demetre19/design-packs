/* Artifact: Annotated Compliance Document | Echo: 03 · The Microfibre Fold (corner fold tucks into right-margin clinical marginalia notes and lifts on hover) | Interactions: Hovering marginalia highlights the corner fold cue. */
'use client';

import { ARCHIVE_ENTRIES, ARTICLE_BODIES } from '@/lib/editorial';
import { MicrofibreFold } from '@/components/echo/EchoDecorators';

export function Post4() {
  const entry = ARCHIVE_ENTRIES[3];
  const marginalia = [
    { ref: 'M1', note: 'Food-grade H2O2 breaks down strictly to H2O + O2—zero chlorine residue.' },
    { ref: 'M2', note: 'Colour-coded Clinical Slate cloths never leave medical treatment zones.' },
    { ref: 'M3', note: 'All medical cleaners carry police clearance & ISO onboarding sign-off.' },
  ];

  return (
    <article className="rounded-2xl bg-[#F6F9F8] border border-[#D9E6E3] p-8 md:p-12">
      {/* Artifact: Annotated Compliance Document | Echo: 03 · The Microfibre Fold | Interactions: Hovering marginalia highlights the corner fold cue. */}
      <header className="max-w-3xl pb-6 border-b border-[#D9E6E3]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
          {entry.code} · {entry.format} · {entry.date}
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-[-0.025em] text-[#132A26]">
          {entry.title}
        </h1>
        <p className="mt-2 text-xs text-[#4B6762]">
          {entry.author} · {entry.readTime}
        </p>
      </header>

      <div className="mt-8 flex flex-col lg:flex-row gap-10 items-start">
        <div className="lg:flex-[1.5] space-y-5 text-sm sm:text-base leading-[1.7] text-[#2B4843]">
          {ARTICLE_BODIES.protocol.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <aside className="lg:flex-1 w-full space-y-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4B6762]">
            Spec Marginalia
          </p>
          {marginalia.map((m) => (
            <div
              key={m.ref}
              className="group relative overflow-hidden rounded-xl bg-white border border-[#D9E6E3] p-4 pr-10"
            >
              <MicrofibreFold />
              <span className="relative z-10 text-xs font-semibold text-[#166F64] tabular-nums">
                {m.ref}
              </span>
              <p className="relative z-10 mt-1 text-xs leading-relaxed text-[#4B6762]">
                {m.note}
              </p>
            </div>
          ))}
        </aside>
      </div>

      <footer className="mt-10 pt-6 border-t border-[#D9E6E3] flex flex-wrap justify-between gap-4 text-xs text-[#4B6762]">
        <span>Verified by {entry.author} ({entry.role})</span>
        <span>Series index: {entry.series}</span>
      </footer>
    </article>
  );
}
