'use client';
/* Echo: Checklist Notch — leading registration tick pivots 42deg when an FAQ item is expanded */
import {useState} from 'react';

const FAQS = [
  {
    q: 'Do you require lock-in contracts?',
    a: 'Never. Every commercial, medical, and childcare agreement operates with zero lock-in terms.',
  },
  {
    q: 'Are your cleaners police-checked and permanent?',
    a: 'Yes. All team members hold current police checks, insurance, and are assigned permanently to your site.',
  },
  {
    q: 'What makes your products safe for clinics and children?',
    a: 'We use 90% eucalyptus-oil based, biodegradable solutions paired with colour-coded microfibre zones.',
  },
];

export function Faq1() {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <section className="rounded-2xl bg-white border border-[#166F64]/12 p-8">
      {/* Echo: Checklist Notch — disclosure indicator pivots from registration tick to check angle */}
      <h2 className="text-2xl font-semibold text-[#122623]">Frequently Asked Questions</h2>
      <div className="mt-6 space-y-2.5">
        {FAQS.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={item.q} className="rounded-xl bg-[#F8FBFA] px-5 py-4">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                className="w-full flex items-center gap-3.5 text-left cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="block h-2.5 w-1.5 border-b-2 border-r-2 border-[#166F64] shrink-0"
                  style={{
                    transform: isOpen ? 'rotate(42deg) scale(1.15)' : 'rotate(0deg)',
                    transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                />
                <span className="text-sm font-semibold text-[#122623]">{item.q}</span>
              </button>
              {isOpen && <p className="mt-2.5 pl-5 text-sm leading-relaxed text-[#39524E]">{item.a}</p>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
