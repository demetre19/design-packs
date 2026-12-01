'use client';
/* Echo: Eucalyptus Vapor — curved flank brackets indicate the active FAQ topic filter */
import {useState} from 'react';

const DATA = [
  {cat: 'Eco Chemistry', q: 'Do eucalyptus cleaners leave an oily residue?', a: 'No—our botanical surfactant blends evaporate clean with a light natural aroma.'},
  {cat: 'Eco Chemistry', q: 'Are bin liners biodegradable?', a: 'Yes, biodegradable liners are standard across all commercial and childcare sites.'},
  {cat: 'Contracts', q: 'What notice is needed if our headcount changes?', a: 'Flexible schedule adjustments apply immediately with zero exit penalties.'},
];

export function Faq3() {
  const [cat, setCat] = useState('Eco Chemistry');
  const visible = DATA.filter((d) => d.cat === cat);

  return (
    <section className="rounded-2xl bg-[#E6F1EE] p-8">
      {/* Echo: Eucalyptus Vapor — active FAQ category filter framed by twin curved brackets */}
      <div className="flex items-center gap-3">
        {['Eco Chemistry', 'Contracts'].map((c) => {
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
                  opacity: active ? 1 : 0.25,
                  transform: active ? 'translateX(-3px)' : 'translateX(0px)',
                  transition: 'transform 200ms ease-out, opacity 200ms ease-out',
                }}
              />
              <span className="px-2">{c}</span>
              <span
                aria-hidden="true"
                className="h-5 w-1.5 rounded-r-full border-r-[1.5px] border-[#166F64]"
                style={{
                  opacity: active ? 1 : 0.25,
                  transform: active ? 'translateX(3px)' : 'translateX(0px)',
                  transition: 'transform 200ms ease-out, opacity 200ms ease-out',
                }}
              />
            </button>
          );
        })}
      </div>

      <div className="mt-5 space-y-3">
        {visible.map((item) => (
          <div key={item.q} className="rounded-xl bg-white p-5">
            <p className="text-sm font-semibold text-[#122623]">{item.q}</p>
            <p className="mt-1.5 text-sm text-[#39524E]">{item.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
