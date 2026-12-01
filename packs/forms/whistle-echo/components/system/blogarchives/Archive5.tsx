'use client';
/* Artifact: Curated Lead Monograph Broadside | Echo: Microfibre Fold | Interactions: lead essay peels top-right corner fold while secondary list recedes */
import {useState} from 'react';
import {ARCHIVE_ENTRIES} from '@/lib/whistle-editorial';

export function Archive5() {
  const [leadHover, setLeadHover] = useState(false);
  const lead = ARCHIVE_ENTRIES[0];
  const secondary = ARCHIVE_ENTRIES.slice(1, 7);

  return (
    <section className="rounded-2xl bg-[#E6F1EE] p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Artifact: Curated Lead Monograph Broadside | Echo: Microfibre Fold | Interactions: lead essay peels fold */}
      <article
        onMouseEnter={() => setLeadHover(true)}
        onMouseLeave={() => setLeadHover(false)}
        className="lg:col-span-7 relative overflow-hidden rounded-2xl bg-white p-8 md:p-10 flex flex-col justify-between cursor-pointer"
        style={{
          transform: leadHover ? 'translateY(-2px)' : 'translateY(0px)',
          transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 h-9 w-9 origin-top-right bg-[#E6F1EE]"
          style={{
            clipPath: 'polygon(0 0, 100% 0, 100% 100%)',
            transform: leadHover ? 'scale(1.35)' : 'scale(1)',
            transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 h-9 w-9 origin-top-right bg-[#166F64]/20"
          style={{
            clipPath: 'polygon(0 0, 0 100%, 100% 100%)',
            transform: leadHover ? 'scale(1.35)' : 'scale(1)',
            transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />
        <div>
          <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#166F64]">
            Featured Monograph · {lead.series}
          </p>
          <h2 className="mt-3 text-2xl md:text-3xl font-semibold tracking-[-0.02em] text-[#122623]">
            {lead.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#39524E]">{lead.summary}</p>
        </div>
        <p className="mt-8 text-xs font-medium text-[#546E6A]">
          {lead.author} · {lead.date} · {lead.readTime}
        </p>
      </article>

      <div className="lg:col-span-5 space-y-3">
        <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#546E6A]">Further Reading</p>
        {secondary.map((item) => (
          <a key={item.id} href={`#${item.id}`} className="block rounded-xl bg-white/75 hover:bg-white p-4 transition-colors">
            <p className="text-xs text-[#166F64] font-medium">{item.category} · {item.readTime}</p>
            <h3 className="mt-1 text-sm font-semibold text-[#122623]">{item.title}</h3>
          </a>
        ))}
      </div>
    </section>
  );
}
