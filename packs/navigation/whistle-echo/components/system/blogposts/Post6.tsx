'use client';
/* Artifact: Four-Colour Microfibre Zone Visual Study | Echo: Microfibre Fold | Interactions: zone plate corner folds peel open 1.35x and lift -2px on hover */
import {useState} from 'react';
import {Layers} from 'lucide-react';
import {ARTICLE_PARAGRAPHS, ARCHIVE_ENTRIES} from '@/lib/whistle-editorial';

const ZONES = [
  {code: 'RED', area: 'Restrooms & Sanitary Ceramics', temp: '85°C Thermal Wash', tone: '#F6E8E8', accent: '#9B3B3B'},
  {code: 'BLUE', area: 'Workstations & Acoustic Glazing', temp: '75°C Neutral Rinse', tone: '#E6F1EE', accent: '#166F64'},
  {code: 'GREEN', area: 'Kitchenettes & Childcare Cots', temp: '80°C Botanical Cycle', tone: '#E8F3EC', accent: '#166F64'},
  {code: 'GOLD', area: 'Medical Consultation Suites', temp: '90°C ISO Sterile Bag', tone: '#F4EFE0', accent: '#7D6622'},
];

export function Post6() {
  const [hoveredZone, setHoveredZone] = useState<string | null>(null);
  const entry = ARCHIVE_ENTRIES[5];

  return (
    <article className="rounded-2xl bg-white border border-[#166F64]/12 p-8 md:p-12">
      {/* Artifact: Four-Colour Microfibre Zone Visual Study | Echo: Microfibre Fold */}
      <header className="max-w-3xl">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[#166F64]">
          <Layers className="h-4 w-4" />
          <span>Split Plate Study · {entry.code}</span>
        </div>
        <h1 className="mt-3 text-3xl md:text-4xl font-semibold tracking-[-0.025em] leading-[1.15] text-[#122623]">
          {entry.title}
        </h1>
        <p className="mt-2 text-xs text-[#546E6A]">
          {entry.author} · {entry.date} · {entry.readTime}
        </p>
      </header>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
          {ZONES.map((zone) => {
            const active = hoveredZone === zone.code;
            return (
              <figure
                key={zone.code}
                onMouseEnter={() => setHoveredZone(zone.code)}
                onMouseLeave={() => setHoveredZone(null)}
                className="relative overflow-hidden rounded-xl border border-[#166F64]/15 p-5 cursor-default"
                style={{
                  backgroundColor: zone.tone,
                  transform: active ? 'translateY(-2px)' : 'translateY(0px)',
                  transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 right-0 h-6 w-6 origin-top-right bg-white"
                  style={{
                    clipPath: 'polygon(0 0, 100% 0, 100% 100%)',
                    transform: active ? 'scale(1.35)' : 'scale(1)',
                    transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 right-0 h-6 w-6 origin-top-right bg-[#166F64]/25"
                  style={{
                    clipPath: 'polygon(0 0, 0 100%, 100% 100%)',
                    transform: active ? 'scale(1.35)' : 'scale(1)',
                    transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                />
                <p className="text-xs font-semibold uppercase tracking-[0.06em]" style={{color: zone.accent}}>
                  Zone · {zone.code}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#122623]">{zone.area}</p>
                <figcaption className="mt-2 text-xs text-[#39524E] tabular-nums">
                  Truganina Launder Spec: {zone.temp}
                </figcaption>
              </figure>
            );
          })}
        </div>

        <div className="lg:col-span-7 space-y-6 text-base leading-[1.74] text-[#122623]">
          <p>{ARTICLE_PARAGRAPHS[2]}</p>
          <p>{ARTICLE_PARAGRAPHS[0]}</p>
          <p>{ARTICLE_PARAGRAPHS[1]}</p>
          <p>{ARTICLE_PARAGRAPHS[3]}</p>
          <p>{ARTICLE_PARAGRAPHS[4]}</p>
        </div>
      </div>

      <footer className="mt-12 border-t border-[#166F64]/15 pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#546E6A]">
        <span>Truganina Microfibre Laundering Protocol · Child-Safe Early Learning Standard</span>
        <span className="font-semibold text-[#166F64] tabular-nums">Depot Dispatch: (03) 8007 3133</span>
      </footer>
    </article>
  );
}
