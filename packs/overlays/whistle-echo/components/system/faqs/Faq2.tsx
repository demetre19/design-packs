'use client';
/* Echo: Parting Horizon — threshold rules beneath each operational Q&A part outward on hover */
import {useState} from 'react';

const ITEMS = [
  {q: 'How fast can you quote our office?', a: 'Within 24 hours of a 10-minute discovery call and quick site walkthrough.'},
  {q: 'How do 90-day check-ins work?', a: 'Your Client Wellbeing Ambassador meets you on-site or virtually every 60–90 days.'},
  {q: 'Which Melbourne suburbs do you cover?', a: 'Melbourne CBD, South Melbourne, Fitzroy, Collingwood, Richmond, Hawthorn, and inner rings.'},
  {q: 'How is tree planting verified?', a: 'Through our public Tree-Nation ledger logging 18,200+ trees planted.'},
];

export function Faq2() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="rounded-2xl bg-[#F8FBFA] p-8">
      {/* Echo: Parting Horizon — each Q&A entry rests above a parting hairline */}
      <h2 className="text-xl font-semibold text-[#122623]">Operations & Coverage</h2>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {ITEMS.map((item) => {
          const isHover = hovered === item.q;
          return (
            <div
              key={item.q}
              onMouseEnter={() => setHovered(item.q)}
              onMouseLeave={() => setHovered(null)}
              className="bg-white rounded-xl p-6"
            >
              <h3 className="text-sm font-semibold text-[#122623]">{item.q}</h3>
              <p className="mt-2 text-sm text-[#39524E] leading-relaxed">{item.a}</p>
              <div aria-hidden="true" className="mt-4 flex items-center gap-3 overflow-hidden">
                <span
                  className="h-[1px] flex-1 bg-[#166F64]"
                  style={{
                    opacity: isHover ? 0.85 : 0.18,
                    transform: isHover ? 'translateX(-8px)' : 'translateX(0px)',
                    transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
                  }}
                />
                <span
                  className="h-[1px] flex-1 bg-[#166F64]"
                  style={{
                    opacity: isHover ? 0.85 : 0.18,
                    transform: isHover ? 'translateX(8px)' : 'translateX(0px)',
                    transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
