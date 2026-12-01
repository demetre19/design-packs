/* Echo: 06 The Breath Mark — twin open #166F64 arcs frame the active category filter indicator cleanly. */
'use client';

import { useState } from 'react';
import { Filter } from 'lucide-react';
import { FAQ_ITEMS } from '@/lib/brand';
import { BreathMark } from '@/components/echo/EchoDecorators';

export function Faq2() {
  const categories = ['All', 'Contracts', 'Products', 'Medical', 'Sustainability'];
  const [filter, setFilter] = useState('All');

  const visible =
    filter === 'All' ? FAQ_ITEMS : FAQ_ITEMS.filter((item) => item.category === filter);

  return (
    <section className="rounded-2xl bg-[#F6F9F8] border border-[#D9E6E3] p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Echo: 06 The Breath Mark — twin open #166F64 arcs frame the active category filter indicator cleanly. */}
      <div className="lg:col-span-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
          Service Documentation
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#132A26]">
          Clarity on contracts, products &amp; compliance
        </h2>

        <div className="mt-6 flex flex-col gap-2">
          {categories.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`group rounded-2xl border border-[#D9E6E3] px-4 py-2.5 text-left text-xs font-semibold text-[#132A26] cursor-pointer flex items-center gap-3 transition-colors duration-[220ms] ${
                  active ? 'bg-[#E9F3F1]' : 'bg-white'
                }`}
              >
                <BreathMark active={active}>
                  <Filter className="w-3 h-3 text-[#166F64]" />
                </BreathMark>
                <span>{cat}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="lg:col-span-8 space-y-4">
        {visible.map((item) => (
          <div key={item.q} className="rounded-2xl bg-white border border-[#D9E6E3] p-6">
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#166F64]">
              {item.category}
            </span>
            <h3 className="mt-1.5 text-base font-semibold text-[#132A26]">{item.q}</h3>
            <p className="mt-2 text-sm leading-[1.6] text-[#4B6762]">{item.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
