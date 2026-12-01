'use client';
/* Artifact: The Cleaner Charter & Definition | Echo: Parting Horizon | Interactions: charter threshold widens on hover around the founding definition */
import {useState} from 'react';

export function Content6() {
  const [hovered, setHovered] = useState(false);

  return (
    <section
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="rounded-2xl bg-[#F8FBFA] px-8 py-12 md:px-14"
    >
      {/* Artifact: The Cleaner Charter & Definition | Echo: Parting Horizon */}
      <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#166F64]">
        The Cleaner Charter · Our Why
      </p>
      <h2 className="mt-3 max-w-3xl text-2xl md:text-3xl font-semibold tracking-[-0.02em] text-[#122623]">
        Cleaners bring light, oxygen, clarity, and harmony into every space they enter.
      </h2>

      <div className="mt-7 columns-1 md:columns-2 gap-10 text-sm leading-relaxed text-[#39524E] space-y-4">
        <p>
          Cleaners are among the hardest-working people on earth, yet our industry has long treated their craft as invisible. Whistle Clean Australia exists to rewrite that narrative through fair conditions, named client relationships, and pride in every room.
        </p>
        <p>
          When cleaners feel respected and unhurried, they leave behind more than tidy surfaces—they leave clear energy for researchers, clinicians, educators, and studio teams to create from a fresh perspective.
        </p>
      </div>

      <div aria-hidden="true" className="mt-9 flex items-center gap-5 overflow-hidden">
        <span
          className="h-[1.5px] flex-1 bg-[#166F64]"
          style={{
            opacity: hovered ? 0.9 : 0.22,
            transform: hovered ? 'translateX(-12px)' : 'translateX(0px)',
            transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
          }}
        />
        <span className="text-xs font-medium text-[#546E6A] whitespace-nowrap">Truganina & South Melbourne Charter</span>
        <span
          className="h-[1px] flex-1 bg-[#166F64]"
          style={{
            opacity: hovered ? 0.9 : 0.22,
            transform: hovered ? 'translateX(12px)' : 'translateX(0px)',
            transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
          }}
        />
      </div>
    </section>
  );
}
