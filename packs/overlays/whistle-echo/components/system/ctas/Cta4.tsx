'use client';
/* Echo: Eucalyptus Vapor — curved open flank brackets frame the eco-pledge action button on hover */
import {useState} from 'react';
import {Leaf} from 'lucide-react';

export function Cta4() {
  const [hovered, setHovered] = useState(false);

  return (
    <section className="rounded-2xl bg-[#166F64] px-8 py-10 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
      {/* Echo: Eucalyptus Vapor — curved light-teal flank brackets open around the button label */}
      <div>
        <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#E6F1EE]">
          Tree-Nation Reforestation Pledge
        </p>
        <h2 className="mt-2 text-2xl font-semibold">
          Every office visit plants one verified tree.
        </h2>
      </div>

      <button
        type="button"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="inline-flex items-center px-4 py-2.5 text-sm font-semibold text-white cursor-pointer whitespace-nowrap shrink-0"
      >
        <span
          aria-hidden="true"
          className="h-7 w-2 rounded-l-full border-l-2 border-[#E6F1EE]"
          style={{
            opacity: hovered ? 1 : 0.45,
            transform: hovered ? 'translateX(-5px)' : 'translateX(0px)',
            transition: 'transform 200ms ease-out, opacity 200ms ease-out',
          }}
        />
        <span className="inline-flex items-center gap-2 px-3">
          <Leaf className="h-4 w-4 text-[#E6F1EE]" />
          <span>View Eco Report</span>
        </span>
        <span
          aria-hidden="true"
          className="h-7 w-2 rounded-r-full border-r-2 border-[#E6F1EE]"
          style={{
            opacity: hovered ? 1 : 0.45,
            transform: hovered ? 'translateX(5px)' : 'translateX(0px)',
            transition: 'transform 200ms ease-out, opacity 200ms ease-out',
          }}
        />
      </button>
    </section>
  );
}
