'use client';
/* Echo: Microfibre Fold — folded top-right guide card corners open on hover */
import {useState} from 'react';
import {ArrowUpRight} from 'lucide-react';

const GUIDES = [
  {title: 'Essential Oils for Workplace Care', topic: 'Botanical Chemistry', read: '5 min read'},
  {title: 'Castile Soap vs Synthetic Surfactants', topic: 'Surface Safety', read: '4 min read'},
  {title: 'Distilled Water for Streak-Free Glazing', topic: 'Window Care', read: '3 min read'},
];

export function Blog1() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="rounded-2xl bg-[#F8FBFA] p-6 md:p-8">
      {/* Echo: Microfibre Fold — upper-right corner fold responds to hover on each guide */}
      <h2 className="text-xl font-semibold text-[#122623]">Natural Cleaning Guides</h2>
      <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-5">
        {GUIDES.map((g) => {
          const isHover = hovered === g.title;
          return (
            <article
              key={g.title}
              onMouseEnter={() => setHovered(g.title)}
              onMouseLeave={() => setHovered(null)}
              className="relative overflow-hidden rounded-xl bg-white p-6 cursor-pointer"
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
              <p className="text-xs font-medium text-[#546E6A]">
                {g.topic} · {g.read}
              </p>
              <h3 className="mt-2.5 text-base font-semibold text-[#122623]">{g.title}</h3>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#166F64]">
                <span>Read Guide</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </article>
          );
        })}
      </div>
    </section>
  );
}
