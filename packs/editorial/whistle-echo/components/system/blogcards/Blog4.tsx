'use client';
/* Echo: Eucalyptus Vapor — curved open brackets expand around the selected guide filter */
import {useState} from 'react';

const TOPICS = ['All Guides', 'Essential Oils', 'Mineral Salts', 'Eco Fabrics'];
const ITEMS = [
  {title: 'Complete Guide to Washing Soda', topic: 'Mineral Salts'},
  {title: 'Castile Soap Dilution Ratios', topic: 'Essential Oils'},
  {title: 'Colour-Coded Microfibre Laundering', topic: 'Eco Fabrics'},
];

export function Blog4() {
  const [topic, setTopic] = useState('All Guides');
  const filtered = topic === 'All Guides' ? ITEMS : ITEMS.filter((i) => i.topic === topic);

  return (
    <section className="rounded-2xl bg-white border border-[#166F64]/12 p-7">
      {/* Echo: Eucalyptus Vapor — curved brackets highlight the active topic filter */}
      <div className="flex flex-wrap items-center gap-2">
        {TOPICS.map((t) => {
          const active = topic === t;
          return (
            <button
              key={t}
              type="button"
              onClick={() => setTopic(t)}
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
              <span className="px-2">{t}</span>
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

      <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
        {filtered.map((item) => (
          <div key={item.title} className="rounded-xl bg-[#F8FBFA] p-5">
            <p className="text-xs text-[#166F64] font-medium">{item.topic}</p>
            <h3 className="mt-1.5 text-sm font-semibold text-[#122623]">{item.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
