'use client';
/* Artifact: Numbered Clinical & Childcare ISO Spec | Echo: Checklist Notch | Interactions: clause triggers pivot registration notch 42deg and open inline footnote drawer */
import {useState} from 'react';
import {ShieldCheck} from 'lucide-react';
import {ARTICLE_PARAGRAPHS, ARCHIVE_ENTRIES} from '@/lib/whistle-editorial';

const FOOTNOTES = [
  {
    id: '1',
    clause: 'Clause 2.1 · Zone Colour Isolation',
    detail: 'Red cloths remain locked to patient WC compartments; gold cloths enter consultation desks only after fresh thermal laundering at 75°C.',
  },
  {
    id: '2',
    clause: 'Clause 3.4 · Plant-Derived Surfactants',
    detail: 'Zero quaternary ammonium aerosols or synthetic fragrances near infant sleep cots and timber toys.',
  },
  {
    id: '3',
    clause: 'Clause 4.2 · Police-Checked Custody',
    detail: 'All clinical keyholders hold National Police Checks renewed annually and complete Truganina depot onboarding.',
  },
];

export function Post3() {
  const [openNote, setOpenNote] = useState<string>('1');
  const entry = ARCHIVE_ENTRIES[2];

  return (
    <article className="rounded-2xl bg-[#F8FBFA] border border-[#166F64]/12 p-8 md:p-12">
      {/* Artifact: Numbered Clinical & Childcare ISO Spec | Echo: Checklist Notch */}
      <header className="border-b border-[#166F64]/15 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[#166F64]">
            <ShieldCheck className="h-4 w-4" />
            <span>Specification {entry.code} · ISO-Compliant Clinical Standard</span>
          </div>
          <h1 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-[#122623]">
            {entry.title}
          </h1>
        </div>
        <div className="text-xs text-[#546E6A] tabular-nums md:text-right">
          <p>{entry.author}</p>
          <p className="mt-1">Effective {entry.date} · Truganina Depot</p>
        </div>
      </header>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-6 text-sm md:text-base leading-[1.72] text-[#122623]">
          <section>
            <h2 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#166F64] mb-2">
              1.0 Clinical Reception &amp; Air Quality
            </h2>
            <p>{ARTICLE_PARAGRAPHS[0]}</p>
          </section>

          <section>
            <h2 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#166F64] mb-2">
              2.0 Botanical Formulation Discipline
            </h2>
            <p>{ARTICLE_PARAGRAPHS[1]}</p>
          </section>

          <section>
            <h2 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#166F64] mb-2">
              3.0 Colour-Coded Microfibre Separation
            </h2>
            <p>{ARTICLE_PARAGRAPHS[2]}</p>
          </section>

          <section>
            <h2 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#166F64] mb-2">
              4.0 Permanent Personnel &amp; Check-Ins
            </h2>
            <p>{ARTICLE_PARAGRAPHS[3]}</p>
          </section>

          <section>
            <h2 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#166F64] mb-2">
              5.0 Audit Continuity &amp; Ecological Pledge
            </h2>
            <p>{ARTICLE_PARAGRAPHS[4]}</p>
          </section>
        </div>

        <aside className="lg:col-span-4 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#166F64]">
            Interactive Spec Footnotes
          </p>
          {FOOTNOTES.map((note) => {
            const active = openNote === note.id;
            return (
              <div key={note.id} className="rounded-xl bg-white border border-[#166F64]/12 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenNote(note.id)}
                  className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="block h-2.5 w-1.5 border-b-2 border-r-2 border-[#166F64] shrink-0"
                      style={{
                        transform: active ? 'rotate(42deg)' : 'rotate(0deg)',
                        transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                      }}
                    />
                    <span className="text-xs font-semibold text-[#122623]">{note.clause}</span>
                  </div>
                  <span className="text-xs text-[#166F64] tabular-nums">[{note.id}]</span>
                </button>
                {active && (
                  <div className="px-4 pb-4 text-xs leading-relaxed text-[#39524E]">
                    {note.detail}
                  </div>
                )}
              </div>
            );
          })}
        </aside>
      </div>

      <footer className="mt-10 rounded-xl bg-white p-5 border border-[#166F64]/12 flex flex-wrap items-center justify-between gap-4 text-xs text-[#546E6A]">
        <span>ISO-Compliant Medical &amp; Childcare Standard · Melbourne Suburbs Coverage</span>
        <span className="font-semibold text-[#122623]">Approved by Katrina · Operations Lead</span>
      </footer>
    </article>
  );
}
