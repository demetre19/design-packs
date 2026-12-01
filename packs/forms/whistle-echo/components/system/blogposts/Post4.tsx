'use client';
/* Artifact: Laboratory Dilution & pH Ledger | Echo: Microfibre Fold | Interactions: corner specimen sheet peels back 1.35x and lifts card -2px on hover */
import {useState} from 'react';
import {FlaskConical} from 'lucide-react';
import {ARTICLE_PARAGRAPHS, ARCHIVE_ENTRIES} from '@/lib/whistle-editorial';

const DILUTION_ROWS = [
  {agent: '90% Australian Eucalyptus Blend', ph: '7.1', ratio: '1 : 20', surface: 'Timber desks, boardrooms, air-fresh mist'},
  {agent: 'Olive-Base Castile Surfactant', ph: '8.4', ratio: '1 : 40', surface: 'Kitchenettes, stainless sinks, coffee bars'},
  {agent: 'Hydrogen Peroxide 3% Oxygenator', ph: '5.8', ratio: '1 : 4', surface: 'Restroom grout, ceramic tile seams'},
  {agent: 'De-Ionised Pure Water (000 PPM)', ph: '7.0', ratio: 'Neat', surface: 'Internal glass partitions & lobby glazing'},
  {agent: 'Distilled Acetic Acid Rinse', ph: '2.9', ratio: '1 : 10', surface: 'Chrome tapware only (strictly off marble)'},
];

export function Post4() {
  const [folded, setFolded] = useState(false);
  const entry = ARCHIVE_ENTRIES[1];

  return (
    <article className="rounded-2xl bg-white border border-[#166F64]/12 p-8 md:p-12">
      {/* Artifact: Laboratory Dilution & pH Ledger | Echo: Microfibre Fold */}
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8 pb-8 border-b border-[#166F64]/12">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[#166F64]">
            <FlaskConical className="h-4 w-4" />
            <span>{entry.code} · Botanical Dilution Reference</span>
          </div>
          <h1 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-[#122623]">
            {entry.title}
          </h1>
          <p className="mt-2 text-xs text-[#546E6A]">{entry.author} · {entry.date}</p>
        </div>

        <div
          onMouseEnter={() => setFolded(true)}
          onMouseLeave={() => setFolded(false)}
          className="relative overflow-hidden rounded-xl bg-[#F8FBFA] border border-[#166F64]/15 px-5 py-4 lg:w-72 shrink-0 cursor-default"
          style={{
            transform: folded ? 'translateY(-2px)' : 'translateY(0px)',
            transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 h-6 w-6 origin-top-right bg-[#E6F1EE]"
            style={{
              clipPath: 'polygon(0 0, 100% 0, 100% 100%)',
              transform: folded ? 'scale(1.35)' : 'scale(1)',
              transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 h-6 w-6 origin-top-right bg-[#166F64]/25"
            style={{
              clipPath: 'polygon(0 0, 0 100%, 100% 100%)',
              transform: folded ? 'scale(1.35)' : 'scale(1)',
              transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />
          <p className="text-xs font-semibold text-[#166F64]">Batch Control Sheet</p>
          <p className="mt-1 text-xs text-[#122623] tabular-nums">Truganina Mixing Room · 0% Chlorine</p>
          <p className="mt-1 text-xs text-[#546E6A]">Biodegradable within 14 days</p>
        </div>
      </div>

      <div className="mt-8 space-y-6 text-sm md:text-base leading-[1.72] text-[#122623]">
        <p>{ARTICLE_PARAGRAPHS[1]}</p>
        <p>{ARTICLE_PARAGRAPHS[0]}</p>

        <div className="my-8 overflow-x-auto rounded-xl border border-[#166F64]/15 bg-[#F8FBFA]">
          <table className="w-full text-left text-xs md:text-sm">
            <thead className="border-b border-[#166F64]/15 text-[#166F64] uppercase tracking-[0.05em]">
              <tr>
                <th className="px-4 py-3 font-semibold">Botanical / Pure Agent</th>
                <th className="px-4 py-3 font-semibold tabular-nums">pH</th>
                <th className="px-4 py-3 font-semibold tabular-nums">Dilution</th>
                <th className="px-4 py-3 font-semibold">Approved Workspace Surface</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#166F64]/10 text-[#122623]">
              {DILUTION_ROWS.map((row) => (
                <tr key={row.agent}>
                  <td className="px-4 py-3 font-medium">{row.agent}</td>
                  <td className="px-4 py-3 tabular-nums text-[#166F64] font-semibold">{row.ph}</td>
                  <td className="px-4 py-3 tabular-nums">{row.ratio}</td>
                  <td className="px-4 py-3 text-[#39524E]">{row.surface}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p>{ARTICLE_PARAGRAPHS[2]}</p>
        <p>{ARTICLE_PARAGRAPHS[3]}</p>
        <p>{ARTICLE_PARAGRAPHS[4]}</p>
      </div>

      <footer className="mt-10 rounded-xl bg-[#E6F1EE]/65 p-5 flex flex-wrap items-center justify-between gap-4 text-xs text-[#122623]">
        <span>Material Safety Dossier · Suitable for Marble, Oak, Terrazzo &amp; Childcare Rooms</span>
        <span className="font-semibold text-[#166F64]">hello@whistlecleanaustralia.com.au</span>
      </footer>
    </article>
  );
}
