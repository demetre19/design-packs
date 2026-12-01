/* Echo: 02 The Eucalyptus Plume — translucent botanical plumes bloom softly across eco cleaning guide plates on hover. */
'use client';

import { ArrowRight } from 'lucide-react';
import { NATURAL_GUIDES } from '@/lib/brand';
import { EucalyptusPlume } from '@/components/echo/EchoDecorators';

export function Blog1() {
  const articles = NATURAL_GUIDES.slice(0, 3);

  return (
    <section className="rounded-2xl bg-white border border-[#D9E6E3] p-8 md:p-10">
      {/* Echo: 02 The Eucalyptus Plume — translucent botanical plumes bloom softly across eco cleaning guide plates on hover. */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
            Natural Cleaning Guides
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#132A26]">
            Field notes on non-toxic workplace hygiene
          </h2>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        {articles.map((article, idx) => (
          <article
            key={article.slug}
            className="group relative overflow-hidden rounded-2xl bg-[#F6F9F8] border border-[#E1ECE9] p-6 flex flex-col justify-between"
          >
            <EucalyptusPlume />
            <div className="relative z-10">
              <div
                className={`h-24 rounded-xl border border-[#D9E6E3] mb-5 ${
                  idx === 0
                    ? 'bg-gradient-to-br from-[#FFFFFF] to-[#DCEBE7]'
                    : idx === 1
                    ? 'bg-gradient-to-br from-[#F4F9F7] to-[#D4E6E1]'
                    : 'bg-gradient-to-br from-[#EBF2F0] to-[#CFE2DD]'
                }`}
              />
              <div className="text-xs font-medium text-[#4B6762]">
                <span>{article.category}</span>
                <span aria-hidden="true"> · </span>
                <span>{article.readTime}</span>
              </div>
              <h3 className="mt-2 text-base font-semibold leading-snug text-[#132A26]">
                {article.title}
              </h3>
              <p className="mt-2 text-sm text-[#4B6762] leading-relaxed">{article.excerpt}</p>
            </div>
            <a
              href={`#${article.slug}`}
              className="relative z-10 mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#166F64]"
            >
              <span>Read Guide</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
