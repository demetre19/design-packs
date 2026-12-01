'use client';
/* Artifact: The Childcare Cot & Toy Sanitisation Sheet | Echo: Microfibre Fold | Interactions: stepped sequence cards open folded top-right cloth corner on hover */
import {useState} from 'react';

const STAGES = [
  {n: 'Stage A', title: 'Toy & Mat Steam Refresh', detail: 'Zero-bleach hot-water & diluted eucalyptus pass safe for infants.'},
  {n: 'Stage B', title: 'Cot Frame & Rail Wipe', detail: 'Green-zone microfibre pass drying completely before nap arrival.'},
  {n: 'Stage C', title: 'Nappy & Wet-Area Seal', detail: 'Red-zone isolated hardware and biodegradable bin liner rotation.'},
];

export function Content8() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="rounded-2xl bg-[#E6F1EE] p-8 md:p-10">
      {/* Artifact: The Childcare Cot & Toy Sanitisation Sheet | Echo: Microfibre Fold */}
      <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#166F64]">
        The Childcare Cot & Toy Sanitisation Sheet
      </p>
      <h2 className="mt-2 text-2xl font-semibold text-[#122623]">
        Earth-friendly hygiene trusted by Melbourne parents.
      </h2>

      <div className="mt-7 space-y-4">
        {STAGES.map((s, idx) => {
          const isHover = hovered === s.n;
          const offsetClass = idx === 0 ? 'md:ml-0' : idx === 1 ? 'md:ml-10' : 'md:ml-20';
          return (
            <div
              key={s.n}
              onMouseEnter={() => setHovered(s.n)}
              onMouseLeave={() => setHovered(null)}
              className={`relative overflow-hidden rounded-xl bg-white p-5 max-w-2xl ${offsetClass}`}
              style={{
                transform: isHover ? 'translateY(-2px)' : 'translateY(0px)',
                transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 h-5 w-5 origin-top-right bg-[#E6F1EE]"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 100% 100%)',
                  transform: isHover ? 'scale(1.35)' : 'scale(1)',
                  transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 h-5 w-5 origin-top-right bg-[#166F64]/20"
                style={{
                  clipPath: 'polygon(0 0, 0 100%, 100% 100%)',
                  transform: isHover ? 'scale(1.35)' : 'scale(1)',
                  transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              />
              <p className="text-xs font-semibold text-[#166F64]">{s.n}</p>
              <h3 className="mt-1 text-base font-semibold text-[#122623]">{s.title}</h3>
              <p className="mt-1 text-sm text-[#39524E]">{s.detail}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
