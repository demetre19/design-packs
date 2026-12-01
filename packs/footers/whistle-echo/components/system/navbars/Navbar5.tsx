'use client';
/* Echo: Microfibre Fold — inverted dark editorial mega menu whose corner-folded preview specimen opens 1.35x and lifts -2px on hover */
import {useState} from 'react';
import {ArrowRight, BookOpen, ChevronDown, ChevronUp, FileCheck2, Shield} from 'lucide-react';
import {WHISTLE_FACTS} from '@/lib/whistle-data';
import {ARCHIVE_ENTRIES} from '@/lib/whistle-editorial';

type PracticeTab = 'practice' | 'guides' | 'compliance';

const PRACTICE_STEPS = [
  {step: '01', name: 'Brief & Suburb Form', note: 'Submit floor area, weekly frequency, and sensitive areas.'},
  {step: '02', name: '10-Min Discovery Call', note: 'Direct walkthrough check with Ivan or Katrina.'},
  {step: '03', name: 'On-Site Assessment', note: 'Keyholder entry mapping and colour-zone specification.'},
  {step: '04', name: '24-Hour Fixed Quote', note: 'Zero lock-in agreement delivered the next business day.'},
];

export function Navbar5() {
  const [activeTab, setActiveTab] = useState<PracticeTab | null>('practice');
  const [foldHovered, setFoldHovered] = useState(false);

  const toggleTab = (tab: PracticeTab) => {
    setActiveTab((prev) => (prev === tab ? null : tab));
  };

  return (
    <header className="rounded-2xl bg-[#122623] text-[#F8FBFA] overflow-hidden border border-[#166F64]/30">
      {/* Echo: Microfibre Fold — featured editorial panel corner peels open on hover */}
      <div className="px-6 py-4 flex flex-wrap items-center justify-between gap-4 border-b border-white/10">
        <div>
          <a href="#top" className="text-base font-semibold tracking-tight text-white">
            {WHISTLE_FACTS.shortName} · Studio Index
          </a>
          <p className="text-[11px] text-[#9CC7BF]">Mega Menu 02 · Inverted Editorial &amp; Compliance Drawer</p>
        </div>

        <nav aria-label="Mega menu navigation 5" className="flex flex-wrap items-center gap-2">
          {(
            [
              {id: 'practice', label: 'Our Practice'},
              {id: 'guides', label: 'Natural Guides'},
              {id: 'compliance', label: 'ISO & Sustainability'},
            ] as const
          ).map((item) => {
            const open = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-expanded={open}
                onClick={() => toggleTab(item.id)}
                className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer"
                style={{
                  backgroundColor: open ? '#166F64' : 'rgba(255,255,255,0.06)',
                  color: '#FFFFFF',
                }}
              >
                <span>{item.label}</span>
                {open ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
              </button>
            );
          })}
        </nav>

        <span className="text-xs font-medium text-[#CDE0DC] tabular-nums hidden sm:inline">
          Est. {WHISTLE_FACTS.founded} · No Lock-In
        </span>
      </div>

      {activeTab === 'practice' && (
        <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#9CC7BF] mb-4">
              Four-Step Melbourne Onboarding
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PRACTICE_STEPS.map((s) => (
                <div key={s.step} className="rounded-xl bg-white/5 border border-white/10 p-4">
                  <p className="text-xs font-semibold tabular-nums text-[#7CD4C4]">{s.step} · {s.name}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#CDE0DC]">{s.note}</p>
                </div>
              ))}
            </div>
          </div>

          <div
            onMouseEnter={() => setFoldHovered(true)}
            onMouseLeave={() => setFoldHovered(false)}
            className="lg:col-span-4 relative overflow-hidden rounded-xl bg-[#F8FBFA] text-[#122623] p-6 flex flex-col justify-between cursor-default"
            style={{
              transform: foldHovered ? 'translateY(-2px)' : 'translateY(0px)',
              transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 right-0 h-7 w-7 origin-top-right bg-[#E6F1EE]"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 100% 100%)',
                transform: foldHovered ? 'scale(1.35)' : 'scale(1)',
                transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 right-0 h-7 w-7 origin-top-right bg-[#166F64]/25"
              style={{
                clipPath: 'polygon(0 0, 0 100%, 100% 100%)',
                transform: foldHovered ? 'scale(1.35)' : 'scale(1)',
                transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#166F64]">
                South Melbourne Studio
              </p>
              <p className="mt-2 text-sm font-semibold">
                {WHISTLE_FACTS.studioAddress}
              </p>
              <p className="mt-2 text-xs text-[#546E6A]">
                Trusted by {WHISTLE_FACTS.clients.slice(0, 4).join(', ')} and inner-Melbourne clinics.
              </p>
            </div>
            <a
              href="#quote"
              className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#166F64]"
            >
              <span>Schedule Site Walkthrough</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      )}

      {activeTab === 'guides' && (
        <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          {ARCHIVE_ENTRIES.slice(0, 3).map((guide) => (
            <a
              key={guide.id}
              href={`#${guide.id}`}
              className="rounded-xl bg-white/5 border border-white/10 p-5 hover:border-[#7CD4C4]/50 transition-colors"
            >
              <div className="flex items-center justify-between gap-2 text-[11px] text-[#9CC7BF]">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="h-3.5 w-3.5" />
                  {guide.series}
                </span>
                <span className="tabular-nums">{guide.readTime}</span>
              </div>
              <h3 className="mt-2.5 text-sm font-semibold text-white">{guide.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#CDE0DC]">{guide.summary}</p>
            </a>
          ))}
        </div>
      )}

      {activeTab === 'compliance' && (
        <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl bg-white/5 border border-white/10 p-5 flex items-start gap-4">
            <Shield className="h-5 w-5 text-[#7CD4C4] shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-white">Police-Checked Keyholders &amp; ISO Protocols</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#CDE0DC]">
                Dedicated faces assigned per site with national police clearance, after-hours alarm discipline, and cross-zone microfibre separation.
              </p>
            </div>
          </div>
          <div className="rounded-xl bg-white/5 border border-white/10 p-5 flex items-start gap-4">
            <FileCheck2 className="h-5 w-5 text-[#7CD4C4] shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-white">Tree-Nation Verified Reforestation</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#CDE0DC]">
                {WHISTLE_FACTS.treesPlanted} trees planted across {WHISTLE_FACTS.hectaresReforested} in {WHISTLE_FACTS.countriesImpacted} countries—one sapling logged per completed visit.
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
