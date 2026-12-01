'use client';
/* Echo: Eucalyptus Vapor — sector filter tabs open curved botanical flank brackets when selected */
import {useState} from 'react';

const ENDORSEMENTS = [
  {sector: 'Corporate', quote: 'Whistle Clean really pay attention to detail and that is obvious to us.', by: 'Leanne H., Annexa'},
  {sector: 'Production', quote: 'Their staff were honest and friendly. Management acted promptly on every detail.', by: 'Bob G., Atomos'},
  {sector: 'Sustainability', quote: 'What first drew me to them was the environmental care, which is so thorough.', by: 'Victoria M., Melbourne'},
];

export function Testimonial3() {
  const [selected, setSelected] = useState('Corporate');
  const active = ENDORSEMENTS.find((e) => e.sector === selected) ?? ENDORSEMENTS[0];

  return (
    <section className="rounded-2xl bg-[#E6F1EE] p-8 md:p-10">
      {/* Echo: Eucalyptus Vapor — sector tabs framed by twin curved brackets */}
      <div className="flex flex-wrap items-center gap-3">
        {ENDORSEMENTS.map((item) => {
          const isSelected = item.sector === selected;
          return (
            <button
              key={item.sector}
              type="button"
              onClick={() => setSelected(item.sector)}
              className="inline-flex items-center px-3 py-1.5 text-xs font-semibold text-[#122623] cursor-pointer"
            >
              <span
                aria-hidden="true"
                className="h-5 w-1.5 rounded-l-full border-l-[1.5px] border-[#166F64]"
                style={{
                  opacity: isSelected ? 1 : 0.2,
                  transform: isSelected ? 'translateX(-3px)' : 'translateX(0px)',
                  transition: 'transform 200ms ease-out, opacity 200ms ease-out',
                }}
              />
              <span className="px-2">{item.sector}</span>
              <span
                aria-hidden="true"
                className="h-5 w-1.5 rounded-r-full border-r-[1.5px] border-[#166F64]"
                style={{
                  opacity: isSelected ? 1 : 0.2,
                  transform: isSelected ? 'translateX(3px)' : 'translateX(0px)',
                  transition: 'transform 200ms ease-out, opacity 200ms ease-out',
                }}
              />
            </button>
          );
        })}
      </div>

      <div className="mt-6 rounded-xl bg-white p-6">
        <p className="text-base font-medium text-[#122623]">{active.quote}</p>
        <p className="mt-3 text-xs font-semibold text-[#166F64]">{active.by}</p>
      </div>
    </section>
  );
}
