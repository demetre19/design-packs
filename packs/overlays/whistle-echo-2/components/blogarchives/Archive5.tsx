/* Artifact: Curated Lead Essay & Companion Index | Echo: 02 · The Eucalyptus Plume (botanical corner meniscus blooms across lead and companion entries) | Interactions: Hovering companion items expands eucalyptus meniscus. */
'use client';

import { ArrowRight } from 'lucide-react';
import { ARCHIVE_ENTRIES } from '@/lib/editorial';
import { EucalyptusPlume } from '@/components/echo/EchoDecorators';

export function Archive5() {
  const [featured, ...companions] = ARCHIVE_ENTRIES;

  return (
    <section className="rounded-2xl bg-white border border-[#D9E6E3] p-8 md:p-10 flex flex-col lg:flex-row gap-8">
      {/* Artifact: Curated Lead Essay & Companion Index | Echo: 02 · The Eucalyptus Plume | Interactions: Hovering companion items expands eucalyptus meniscus. */}
      <article className="group relative overflow-hidden lg:flex-[1.35] rounded-2xl bg-[#F6F9F8] border border-[#D9E6E3] p-8 flex flex-col justify-between">
        <EucalyptusPlume />
        <div className="relative z-10">
          <div className="text-xs font-semibold text-[#166F64]">
            Featured Monograph · {featured.date} · {featured.readTime}
          </div>
          <h2 className="mt-4 text-2xl sm:text-3xl font-semibold tracking-[-0.02em] leading-[1.15] text-[#132A26]">
            {featured.title}
          </h2>
          <p className="mt-4 text-sm leading-[1.65] text-[#4B6762] max-w-xl">
            {featured.summary}
          </p>
        </div>

        <a
          href={`#${featured.id}`}
          className="relative z-10 mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#166F64]"
        >
          <span>Read Lead Monograph</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </article>

      <div className="lg:flex-1 space-y-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4B6762] mb-3">
          Further Reading ({companions.length})
        </p>
        {companions.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="group relative overflow-hidden block rounded-xl bg-[#F6F9F8] border border-[#E1ECE9] px-4 py-3"
          >
            <EucalyptusPlume />
            <div className="relative z-10 flex justify-between text-[11px] text-[#4B6762]">
              <span className="font-medium text-[#166F64]">{item.category}</span>
              <span>
                {item.date} · {item.readTime}
              </span>
            </div>
            <h3 className="relative z-10 mt-1 text-xs font-semibold text-[#132A26]">
              {item.title}
            </h3>
          </a>
        ))}
      </div>
    </section>
  );
}
