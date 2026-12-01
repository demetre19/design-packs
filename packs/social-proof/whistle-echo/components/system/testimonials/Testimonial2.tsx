'use client';
/* Echo: Sapling Ring — open growth ring rotates 60deg around the client tenure indicator on hover */
import {useState} from 'react';

export function Testimonial2() {
  const [hovered, setHovered] = useState(false);

  return (
    <section
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="rounded-2xl bg-white border border-[#166F64]/12 p-8 md:p-12"
    >
      {/* Echo: Sapling Ring — client tenure emblem rotates smoothly on hover */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <blockquote className="max-w-2xl text-xl md:text-2xl font-semibold leading-snug text-[#122623]">
          “I particularly like the virtual check-ins every 60 to 90 days with my account manager to make sure we are satisfied.”
        </blockquote>
        <div className="flex items-center gap-3.5 shrink-0">
          <span aria-hidden="true" className="relative flex h-9 w-9 items-center justify-center">
            <span
              className="absolute inset-0 rounded-full border-2 border-[#166F64] border-t-transparent"
              style={{
                transform: hovered ? 'rotate(60deg)' : 'rotate(-15deg)',
                transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            />
            <span className="h-2 w-2 rounded-full bg-[#166F64]" />
          </span>
          <div>
            <p className="text-sm font-semibold text-[#122623]">Steven Gringlas</p>
            <p className="text-xs text-[#546E6A]">Yellow Desk Coworking</p>
          </div>
        </div>
      </div>
    </section>
  );
}
