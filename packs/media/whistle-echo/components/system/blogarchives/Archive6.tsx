'use client';
/* Artifact: Editor's Seasonal Selection Broadside | Echo: Squeegee Pass | Interactions: featured selection CTA sweeps 14-degree daylight refraction on hover */
import {useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {ARCHIVE_ENTRIES} from '@/lib/whistle-editorial';

export function Archive6() {
  const [btnHover, setBtnHover] = useState(false);
  const featured = ARCHIVE_ENTRIES[4];
  const rest = ARCHIVE_ENTRIES.slice(0, 6);

  return (
    <section className="rounded-2xl bg-white border border-[#166F64]/12 p-8 md:p-10">
      {/* Artifact: Editor's Seasonal Selection Broadside | Echo: Squeegee Pass | Interactions: lead CTA passes refraction light */}
      <div className="rounded-xl bg-[#F8FBFA] p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="max-w-xl">
          <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#166F64]">
            Editor&apos;s Pick · {featured.date}
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-[#122623]">{featured.title}</h2>
          <p className="mt-2 text-sm text-[#39524E]">{featured.summary}</p>
        </div>
        <button
          type="button"
          onMouseEnter={() => setBtnHover(true)}
          onMouseLeave={() => setBtnHover(false)}
          className="relative overflow-hidden rounded-xl bg-[#166F64] px-5 py-3 text-xs font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-transparent via-white/45 to-transparent"
            style={{
              transform: btnHover ? 'translateX(210%) skewX(-14deg)' : 'translateX(-25%) skewX(-14deg)',
              opacity: btnHover ? 0.95 : 0.35,
              transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1), opacity 220ms ease-out',
            }}
          />
          <span className="relative z-10 inline-flex items-center gap-1.5">
            <span>Read Issue ({featured.readTime})</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </button>
      </div>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {rest.map((item) => (
          <div key={item.id} className="border-t border-[#166F64]/12 pt-4">
            <p className="text-xs text-[#546E6A] tabular-nums">{item.date} · {item.format}</p>
            <h3 className="mt-1.5 text-sm font-semibold text-[#122623]">{item.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
