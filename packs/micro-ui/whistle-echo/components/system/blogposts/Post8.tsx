'use client';
/* Artifact: Tree-Nation Annual Canopy Report | Echo: Sapling Ring | Interactions: open-arc orbital rings around reforestation totals rotate 60deg on hover */
import {useState} from 'react';
import {Trees} from 'lucide-react';
import {ARTICLE_PARAGRAPHS, ARCHIVE_ENTRIES} from '@/lib/whistle-editorial';

const MILESTONES = [
  {id: 'trees', value: '18,200+', label: 'Verified Trees Planted'},
  {id: 'area', value: '12.95 ha', label: 'Restored Canopy Area'},
  {id: 'nations', value: '11', label: 'Partner Planting Countries'},
];

export function Post8() {
  const [hoveredRing, setHoveredRing] = useState<string | null>(null);
  const entry = ARCHIVE_ENTRIES[6];

  return (
    <article className="rounded-2xl bg-[#122623] text-[#F8FBFA] p-8 md:p-12">
      {/* Artifact: Tree-Nation Annual Canopy Report | Echo: Sapling Ring */}
      <header className="max-w-3xl">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[#9CC7BF]">
          <Trees className="h-4 w-4" />
          <span>Sustainability Impact Report · {entry.code}</span>
        </div>
        <h1 className="mt-3 text-3xl md:text-4xl font-semibold tracking-[-0.025em] leading-[1.15]">
          {entry.title}
        </h1>
        <p className="mt-2 text-xs text-[#9CC7BF]">{entry.author} · {entry.date}</p>
      </header>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        {MILESTONES.map((item) => {
          const active = hoveredRing === item.id;
          return (
            <div
              key={item.id}
              onMouseEnter={() => setHoveredRing(item.id)}
              onMouseLeave={() => setHoveredRing(null)}
              className="rounded-xl bg-white/5 border border-white/12 p-5 flex items-center gap-4 cursor-default"
            >
              <span
                aria-hidden="true"
                className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#7CD4C4] border-t-transparent"
                style={{
                  transform: active ? 'rotate(60deg)' : 'rotate(0deg)',
                  transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <span className="h-2 w-2 rounded-full bg-[#7CD4C4]" />
              </span>
              <div>
                <p className="text-xl font-semibold tabular-nums text-white">{item.value}</p>
                <p className="text-xs text-[#CDE0DC]">{item.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-10 max-w-[68ch] space-y-6 text-sm md:text-base leading-[1.75] text-[#E6F1EE]">
        <p>{ARTICLE_PARAGRAPHS[4]}</p>
        <p>{ARTICLE_PARAGRAPHS[0]}</p>
        <p>{ARTICLE_PARAGRAPHS[1]}</p>
        <p>{ARTICLE_PARAGRAPHS[2]}</p>
        <p>{ARTICLE_PARAGRAPHS[3]}</p>
      </div>

      <footer className="mt-12 border-t border-white/12 pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#9CC7BF]">
        <span>Verified Tree-Nation Forest Partner · One Visit = One Tree Planted</span>
        <span className="tabular-nums text-white font-semibold">whistlecleanaustralia.com.au</span>
      </footer>
    </article>
  );
}
