'use client';
/* Echo: Checklist Notch — leading registration tick pivots to an open check angle on each guide row */
import {useState} from 'react';

const NOTES = [
  {title: 'Cleaning Vinegar on Natural Stone: What to Avoid', date: 'Oct 2026', read: '4 min'},
  {title: 'Hydrogen Peroxide Protocols for Clinic Touchpoints', date: 'Sep 2026', read: '6 min'},
  {title: 'Soap Nuts & Biodegradable Laundry Care for Childcare', date: 'Aug 2026', read: '5 min'},
];

export function Blog2() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="rounded-2xl bg-white border border-[#166F64]/12 p-7">
      {/* Echo: Checklist Notch — compact reading list rows shift 5px right on hover */}
      <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#166F64]">Field Notes</p>
      <div className="mt-4 space-y-2">
        {NOTES.map((n) => {
          const isHover = hovered === n.title;
          return (
            <a
              key={n.title}
              href="#guide"
              onMouseEnter={() => setHovered(n.title)}
              onMouseLeave={() => setHovered(null)}
              className="block rounded-xl px-4 py-3 transition-colors duration-150"
              style={{backgroundColor: isHover ? '#E6F1EE' : '#F8FBFA'}}
            >
              <div
                className="flex items-center justify-between gap-4"
                style={{
                  transform: isHover ? 'translateX(5px)' : 'translateX(0px)',
                  transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    aria-hidden="true"
                    className="block h-2.5 w-1.5 border-b-2 border-r-2 border-[#166F64] shrink-0"
                    style={{
                      transform: isHover ? 'rotate(42deg) scale(1.1)' : 'rotate(0deg)',
                      transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  />
                  <span className="text-sm font-semibold text-[#122623] truncate">{n.title}</span>
                </div>
                <span className="text-xs text-[#546E6A] whitespace-nowrap shrink-0 tabular-nums">
                  {n.date} · {n.read}
                </span>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
