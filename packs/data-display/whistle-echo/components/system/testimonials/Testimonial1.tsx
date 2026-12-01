'use client';
/* Echo: Parting Horizon — twin lower threshold hairlines part cleanly under each client endorsement */
import {useState} from 'react';

const QUOTES = [
  {
    quote: 'The team at Whistle Clean are incredible! Always accommodating of extra requests and a delight to deal with.',
    author: 'Jillian H.',
    org: 'Mercer School of Design',
  },
  {
    quote: 'Ivan is very diligent and a great point of contact. We find the cleaning is consistently of a high standard.',
    author: 'Catherine J.',
    org: 'Cambridge University Press',
  },
];

export function Testimonial1() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="rounded-2xl bg-[#F8FBFA] p-8">
      {/* Echo: Parting Horizon — twin quote thresholds separate on hover */}
      <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#166F64]">Client Voices</p>
      <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-8">
        {QUOTES.map((q) => {
          const isHover = hovered === q.author;
          return (
            <blockquote
              key={q.author}
              onMouseEnter={() => setHovered(q.author)}
              onMouseLeave={() => setHovered(null)}
              className="rounded-xl bg-white p-7 cursor-default"
            >
              <p className="text-base leading-relaxed text-[#122623]">{q.quote}</p>
              <div aria-hidden="true" className="my-5 flex items-center gap-3 overflow-hidden">
                <span
                  className="h-[1px] flex-1 bg-[#166F64]"
                  style={{
                    opacity: isHover ? 0.85 : 0.2,
                    transform: isHover ? 'translateX(-10px)' : 'translateX(0px)',
                    transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
                  }}
                />
                <span
                  className="h-[1px] flex-1 bg-[#166F64]"
                  style={{
                    opacity: isHover ? 0.85 : 0.2,
                    transform: isHover ? 'translateX(10px)' : 'translateX(0px)',
                    transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
                  }}
                />
              </div>
              <footer className="text-xs font-semibold text-[#166F64]">
                {q.author} <span className="font-normal text-[#546E6A]">· {q.org}</span>
              </footer>
            </blockquote>
          );
        })}
      </div>
    </section>
  );
}
