/* Echo: Microfibre Fold tucked into category-filtered FAQ answer cards */
'use client';

import React, { useState } from 'react';
import { FAQS } from '@/lib/whistle-brand';
import { MicrofibreFoldCorner } from '../echo/EchoPrimitives';

const CATEGORIES = ['All Topics', 'Contracts', 'Eco Products', 'Onboarding'] as const;

export function Faq3() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All Topics');
  const visibleFaqs =
    filter === 'All Topics'
      ? FAQS
      : filter === 'Contracts'
      ? [FAQS[0]]
      : filter === 'Eco Products'
      ? [FAQS[1]]
      : [FAQS[2], FAQS[3]];

  return (
    <section className="rounded-3xl border border-[#DCE5E2] bg-white p-6 md:p-10">
      {/* Echo: Microfibre Fold tucked cleanly into filtered FAQ cards */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#E6ECEA] pb-6 sm:flex-row sm:items-center">
        <h2 className="text-xl font-semibold tracking-[-0.02em] text-[#14201E]">
          Topic-Filtered Answers
        </h2>
        <div className="flex flex-wrap gap-1 rounded-xl border border-[#DCE5E2] bg-[#F7F9F8] p-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                filter === cat
                  ? 'bg-[#166F64] text-white'
                  : 'text-[#526460] hover:text-[#14201E]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        {visibleFaqs.map((faq) => (
          <article
            key={faq.question}
            tabIndex={0}
            className="group relative overflow-hidden rounded-2xl border border-[#E6ECEA] bg-[#F7F9F8] p-6 pr-12 transition-colors hover:border-[#166F64]/35 hover:bg-white focus-visible:outline-2 focus-visible:outline-[#166F64]"
          >
            <h3 className="text-sm font-semibold text-[#14201E]">{faq.question}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#526460]">{faq.answer}</p>
            <MicrofibreFoldCorner />
          </article>
        ))}
      </div>
    </section>
  );
}
