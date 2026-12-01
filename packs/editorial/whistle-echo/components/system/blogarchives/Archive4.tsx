'use client';
/* Artifact: Numbered Formulation Register | Echo: Eucalyptus Vapor | Interactions: curved flank brackets frame active category filter */
import {useState} from 'react';
import {ARCHIVE_ENTRIES} from '@/lib/whistle-editorial';

const CATS = ['All', 'Botanical Chemistry', 'Clinical & Childcare', 'Workplace Wellbeing', 'Reforestation'] as const;

export function Archive4() {
  const [cat, setCat] = useState<(typeof CATS)[number]>('All');
  const visible = cat === 'All' ? ARCHIVE_ENTRIES : ARCHIVE_ENTRIES.filter((e) => e.category === cat);

  return (
    <section className="rounded-2xl bg-white border border-[#166F64]/12 p-8 md:p-10">
      {/* Artifact: Numbered Formulation Register | Echo: Eucalyptus Vapor | Interactions: filter brackets open */}
      <h2 className="text-2xl font-semibold text-[#122623]">Numbered Formulation & Operations Register</h2>

      <div className="mt-5 flex flex-wrap gap-2">
        {CATS.map((c) => {
          const active = cat === c;
          return (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className="inline-flex items-center px-3 py-1.5 text-xs font-semibold text-[#122623] cursor-pointer"
            >
              <span
                aria-hidden="true"
                className="h-5 w-1.5 rounded-l-full border-l-[1.5px] border-[#166F64]"
                style={{
                  opacity: active ? 1 : 0.2,
                  transform: active ? 'translateX(-3px)' : 'translateX(0px)',
                  transition: 'transform 200ms ease-out, opacity 200ms ease-out',
                }}
              />
              <span className="px-2">{c}</span>
              <span
                aria-hidden="true"
                className="h-5 w-1.5 rounded-r-full border-r-[1.5px] border-[#166F64]"
                style={{
                  opacity: active ? 1 : 0.2,
                  transform: active ? 'translateX(3px)' : 'translateX(0px)',
                  transition: 'transform 200ms ease-out, opacity 200ms ease-out',
                }}
              />
            </button>
          );
        })}
      </div>

      <ol className="mt-6 columns-1 md:columns-2 gap-8 space-y-4">
        {visible.map((entry) => (
          <li key={entry.id} className="break-inside-avoid rounded-xl bg-[#F8FBFA] p-5">
            <div className="flex items-center justify-between text-xs text-[#546E6A]">
              <span className="font-semibold text-[#166F64] tabular-nums">{entry.code}</span>
              <span>{entry.date} · {entry.readTime}</span>
            </div>
            <h3 className="mt-2 text-base font-semibold text-[#122623]">{entry.title}</h3>
            <p className="mt-1 text-xs text-[#39524E]">{entry.author}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
