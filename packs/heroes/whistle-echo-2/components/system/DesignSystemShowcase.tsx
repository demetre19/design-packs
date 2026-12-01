'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  COMPONENT_ECHO_MAP,
  FOUNDATION_SPEC,
  SYSTEM_GROUPS,
  getTotalComponentCount,
  type PromptGroupId,
} from '@/lib/systemCatalog';
import { BRAND_DIRECTION, ECHO_CANDIDATES, getEchoById, type EchoId } from '@/lib/echoes';
import { EchoMockup } from '@/components/echo-selection/EchoMockup';

import { Hero1 } from '@/components/heroes/Hero1';
import { Hero2 } from '@/components/heroes/Hero2';
import { Hero3 } from '@/components/heroes/Hero3';
import { Hero4 } from '@/components/heroes/Hero4';
import { Hero5 } from '@/components/heroes/Hero5';

import { Feature1 } from '@/components/features/Feature1';
import { Feature2 } from '@/components/features/Feature2';
import { Feature3 } from '@/components/features/Feature3';
import { Feature4 } from '@/components/features/Feature4';
import { Feature5 } from '@/components/features/Feature5';

import { Pricing1 } from '@/components/pricing/Pricing1';
import { Pricing2 } from '@/components/pricing/Pricing2';
import { Pricing3 } from '@/components/pricing/Pricing3';

import { Testimonial1 } from '@/components/testimonials/Testimonial1';
import { Testimonial2 } from '@/components/testimonials/Testimonial2';
import { Testimonial3 } from '@/components/testimonials/Testimonial3';

import { Blog1 } from '@/components/blogcards/Blog1';
import { Blog2 } from '@/components/blogcards/Blog2';
import { Blog3 } from '@/components/blogcards/Blog3';
import { Blog4 } from '@/components/blogcards/Blog4';

import { Cta1 } from '@/components/ctas/Cta1';
import { Cta2 } from '@/components/ctas/Cta2';
import { Cta3 } from '@/components/ctas/Cta3';
import { Cta4 } from '@/components/ctas/Cta4';

import { Footer1 } from '@/components/footers/Footer1';
import { Footer2 } from '@/components/footers/Footer2';
import { Footer3 } from '@/components/footers/Footer3';

import { Navbar1 } from '@/components/navbars/Navbar1';
import { Navbar2 } from '@/components/navbars/Navbar2';
import { Navbar3 } from '@/components/navbars/Navbar3';

import { Form1 } from '@/components/contactforms/Form1';
import { Form2 } from '@/components/contactforms/Form2';
import { Form3 } from '@/components/contactforms/Form3';

import { Faq1 } from '@/components/faqs/Faq1';
import { Faq2 } from '@/components/faqs/Faq2';
import { Faq3 } from '@/components/faqs/Faq3';

import { Stats1 } from '@/components/stats/Stats1';
import { Stats2 } from '@/components/stats/Stats2';
import { Stats3 } from '@/components/stats/Stats3';

import { Gallery1 } from '@/components/gallery/Gallery1';
import { Gallery2 } from '@/components/gallery/Gallery2';
import { Gallery3 } from '@/components/gallery/Gallery3';

import { Team1 } from '@/components/team/Team1';
import { Team2 } from '@/components/team/Team2';

import { LogoCloud1 } from '@/components/logos/LogoCloud1';
import { LogoCloud2 } from '@/components/logos/LogoCloud2';

import { Modal1 } from '@/components/modal/Modal1';
import { Modal2 } from '@/components/modal/Modal2';

import { Auth1 } from '@/components/auth/Auth1';
import { Auth2 } from '@/components/auth/Auth2';

import { Content1 } from '@/components/content/Content1';
import { Content2 } from '@/components/content/Content2';
import { Content3 } from '@/components/content/Content3';
import { Content4 } from '@/components/content/Content4';
import { Content5 } from '@/components/content/Content5';
import { Content6 } from '@/components/content/Content6';
import { Content7 } from '@/components/content/Content7';
import { Content8 } from '@/components/content/Content8';
import { Content9 } from '@/components/content/Content9';
import { Content10 } from '@/components/content/Content10';
import { Content11 } from '@/components/content/Content11';
import { Content12 } from '@/components/content/Content12';
import { Content13 } from '@/components/content/Content13';
import { Content14 } from '@/components/content/Content14';
import { Content15 } from '@/components/content/Content15';

import { Card1 } from '@/components/cards/Card1';
import { Card2 } from '@/components/cards/Card2';
import { Card3 } from '@/components/cards/Card3';
import { Card4 } from '@/components/cards/Card4';
import { Card5 } from '@/components/cards/Card5';
import { Card6 } from '@/components/cards/Card6';
import { Card7 } from '@/components/cards/Card7';
import { Card8 } from '@/components/cards/Card8';
import { Card9 } from '@/components/cards/Card9';
import { Card10 } from '@/components/cards/Card10';
import { Card11 } from '@/components/cards/Card11';
import { Card12 } from '@/components/cards/Card12';
import { Card13 } from '@/components/cards/Card13';
import { Card14 } from '@/components/cards/Card14';
import { Card15 } from '@/components/cards/Card15';

import { Ui1 } from '@/components/ui/Ui1';
import { Ui2 } from '@/components/ui/Ui2';
import { Ui3 } from '@/components/ui/Ui3';
import { Ui4 } from '@/components/ui/Ui4';
import { Ui5 } from '@/components/ui/Ui5';
import { Ui6 } from '@/components/ui/Ui6';
import { Ui7 } from '@/components/ui/Ui7';
import { Ui8 } from '@/components/ui/Ui8';
import { Ui9 } from '@/components/ui/Ui9';
import { Ui10 } from '@/components/ui/Ui10';
import { Ui11 } from '@/components/ui/Ui11';
import { Ui12 } from '@/components/ui/Ui12';
import { Ui13 } from '@/components/ui/Ui13';
import { Ui14 } from '@/components/ui/Ui14';
import { Ui15 } from '@/components/ui/Ui15';

import { Archive1 } from '@/components/blogarchives/Archive1';
import { Archive2 } from '@/components/blogarchives/Archive2';
import { Archive3 } from '@/components/blogarchives/Archive3';
import { Archive4 } from '@/components/blogarchives/Archive4';
import { Archive5 } from '@/components/blogarchives/Archive5';
import { Archive6 } from '@/components/blogarchives/Archive6';
import { Archive7 } from '@/components/blogarchives/Archive7';
import { Archive8 } from '@/components/blogarchives/Archive8';
import { Archive9 } from '@/components/blogarchives/Archive9';
import { Archive10 } from '@/components/blogarchives/Archive10';

import { Post1 } from '@/components/blogposts/Post1';
import { Post2 } from '@/components/blogposts/Post2';
import { Post3 } from '@/components/blogposts/Post3';
import { Post4 } from '@/components/blogposts/Post4';
import { Post5 } from '@/components/blogposts/Post5';
import { Post6 } from '@/components/blogposts/Post6';
import { Post7 } from '@/components/blogposts/Post7';
import { Post8 } from '@/components/blogposts/Post8';
import { Post9 } from '@/components/blogposts/Post9';
import { Post10 } from '@/components/blogposts/Post10';

function SpecimenSlot({ name, children }: { name: string; children: React.ReactNode }) {
  const componentId = name.split(' — ')[0].trim();
  const echoId = COMPONENT_ECHO_MAP[componentId];
  const echo = echoId ? getEchoById(echoId) : undefined;

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#4B6762]">
        <span className="text-[#166F64]">{name}</span>
        {echo && (
          <span className="text-[11px] font-medium text-[#4B6762] tabular-nums">
            Echo {echo.number} · {echo.name}
          </span>
        )}
      </div>
      {children}
    </div>
  );
}

export function DesignSystemShowcase() {
  const [activeGroup, setActiveGroup] = useState<PromptGroupId | 'foundation'>('foundation');
  const [pinnedEchoId, setPinnedEchoId] = useState<EchoId | null>(null);
  const totalCount = getTotalComponentCount();

  const componentsByEcho = useMemo(() => {
    const grouped: Record<EchoId, string[]> = {
      'squeegee-pass': [],
      'eucalyptus-plume': [],
      'microfibre-fold': [],
      'ninety-day-calibration': [],
      'sunlit-threshold': [],
      'breath-mark': [],
    };
    for (const [compName, echoId] of Object.entries(COMPONENT_ECHO_MAP)) {
      grouped[echoId].push(compName);
    }
    return grouped;
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Three-Zone Top Bar */}
      <header className="border-b border-[#D9E6E3] bg-white">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => setActiveGroup('foundation')}
            className="text-base font-semibold tracking-tight text-[#132A26] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Whistle Clean Australia
          </button>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#4B6762]">
            <button
              type="button"
              onClick={() => setActiveGroup('foundation')}
              className={`whitespace-nowrap shrink-0 cursor-pointer ${
                activeGroup === 'foundation' ? 'text-[#166F64]' : 'hover:text-[#132A26]'
              }`}
            >
              Foundation
            </button>
            <button
              type="button"
              onClick={() => setActiveGroup('heroes')}
              className={`whitespace-nowrap shrink-0 cursor-pointer ${
                activeGroup === 'heroes' ? 'text-[#166F64]' : 'hover:text-[#132A26]'
              }`}
            >
              Base System
            </button>
            <button
              type="button"
              onClick={() => setActiveGroup('content')}
              className={`whitespace-nowrap shrink-0 cursor-pointer ${
                activeGroup === 'content' ? 'text-[#166F64]' : 'hover:text-[#132A26]'
              }`}
            >
              Content
            </button>
            <button
              type="button"
              onClick={() => setActiveGroup('cards')}
              className={`whitespace-nowrap shrink-0 cursor-pointer ${
                activeGroup === 'cards' ? 'text-[#166F64]' : 'hover:text-[#132A26]'
              }`}
            >
              Cards &amp; UI
            </button>
            <button
              type="button"
              onClick={() => setActiveGroup('blogarchives')}
              className={`whitespace-nowrap shrink-0 cursor-pointer ${
                activeGroup === 'blogarchives' || activeGroup === 'blogposts'
                  ? 'text-[#166F64]'
                  : 'hover:text-[#132A26]'
              }`}
            >
              Editorial
            </button>
          </nav>

          <Link
            href="/echoes"
            className="rounded-xl bg-[#E1EEEC] border border-[#166F64]/25 px-4 py-2 text-xs font-semibold text-[#132A26] whitespace-nowrap shrink-0 hover:bg-[#D3E6E3] transition-colors duration-[240ms]"
          >
            Phase 3 · 6 Echoes
          </Link>
        </div>
      </header>

      <div className="max-w-7xl w-full mx-auto px-6 py-10 flex flex-col lg:flex-row gap-8 items-start">
        {/* Sidebar Directory */}
        <aside className="lg:w-64 w-full shrink-0 rounded-2xl bg-white border border-[#D9E6E3] p-4 space-y-1.5">
          <div className="px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4B6762] flex items-center justify-between">
            <span>System Index</span>
            <span className="text-[#166F64] tabular-nums">{totalCount}</span>
          </div>

          <button
            type="button"
            onClick={() => setActiveGroup('foundation')}
            className={`w-full rounded-lg px-3 py-2 text-left text-xs font-semibold cursor-pointer flex items-center justify-between border ${
              activeGroup === 'foundation'
                ? 'bg-[#E1EEEC] border-[#166F64]/30 text-[#132A26]'
                : 'bg-transparent border-transparent text-[#132A26] hover:bg-[#F6F9F8]'
            }`}
          >
            <span>Foundation &amp; 6 Echoes</span>
          </button>

          <div className="pt-2 border-t border-[#EBF2F0] space-y-1">
            {SYSTEM_GROUPS.map((group) => {
              const active = group.id === activeGroup;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setActiveGroup(group.id)}
                  className={`w-full rounded-lg px-3 py-2 text-left text-xs cursor-pointer flex items-center justify-between border ${
                    active
                      ? 'bg-[#E1EEEC] border-[#166F64]/30 font-semibold text-[#132A26]'
                      : 'bg-transparent border-transparent font-medium text-[#132A26] hover:bg-[#F6F9F8]'
                  }`}
                >
                  <span>{group.label}</span>
                  <span className="text-[11px] text-[#4B6762] tabular-nums">{group.count}</span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Active Canvas */}
        <main className="flex-1 w-full min-w-0 space-y-10">
          {activeGroup === 'foundation' && (
            <section className="space-y-8">
              {/* Restored Creative Direction — One Word: Clarity */}
              <div className="rounded-2xl bg-[#E1EEEC]/65 border border-[#CFE0DC] p-8 md:p-10">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#166F64]">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#166F64]" />
                    Creative Direction · {totalCount} Components
                  </span>
                  <span className="text-xs font-medium text-[#4B6762]">
                    {BRAND_DIRECTION.colorName} ({BRAND_DIRECTION.colorHex})
                  </span>
                </div>

                <h1 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.15] text-[#132A26]">
                  One word:{' '}
                  <span className="text-[#166F64]">{FOUNDATION_SPEC.oneWord}.</span>
                </h1>

                <p className="mt-4 text-base leading-[1.7] text-[#2B4843] max-w-3xl">
                  {BRAND_DIRECTION.directionParagraph}
                </p>

                <div className="mt-6 pt-6 border-t border-[#CFE0DC] grid grid-cols-1 md:grid-cols-2 gap-6 text-sm leading-[1.65] text-[#4B6762]">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#166F64]">
                      Brand World
                    </p>
                    <p className="mt-1.5 text-[#132A26]">{FOUNDATION_SPEC.brandWorld}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#166F64]">
                      Single-Effect Motion Rule
                    </p>
                    <p className="mt-1.5 text-[#132A26]">{FOUNDATION_SPEC.motionLanguage}</p>
                  </div>
                </div>
              </div>

              {/* All Six Echoes Distributed Across the System */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
                      Six Coordinated Brand Devices
                    </p>
                    <h2 className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-[#132A26]">
                      {FOUNDATION_SPEC.echoName}
                    </h2>
                  </div>
                  <p className="text-xs text-[#4B6762] max-w-md">
                    {FOUNDATION_SPEC.echoSystemSummary}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {ECHO_CANDIDATES.map((candidate) => {
                    const assigned = componentsByEcho[candidate.id] || [];
                    const isPinned = pinnedEchoId === candidate.id;
                    return (
                      <div
                        key={candidate.id}
                        className="rounded-2xl bg-white border border-[#D9E6E3] p-6 flex flex-col justify-between gap-5"
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-[#166F64] tabular-nums">
                              {candidate.number} · {candidate.tag}
                            </span>
                            <span className="text-xs font-semibold text-[#4B6762] tabular-nums">
                              {assigned.length} components
                            </span>
                          </div>
                          <h3 className="text-lg font-semibold text-[#132A26]">{candidate.name}</h3>
                          <p className="text-sm leading-relaxed text-[#4B6762]">
                            {candidate.description}
                          </p>
                        </div>

                        <EchoMockup
                          candidate={candidate}
                          pinnedActive={isPinned}
                          onTogglePin={() =>
                            setPinnedEchoId(isPinned ? null : candidate.id)
                          }
                        />

                        <div className="pt-3 border-t border-[#EBF2F0] space-y-1.5">
                          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#166F64]">
                            Applied Across
                          </p>
                          <p className="text-xs leading-relaxed text-[#4B6762]">
                            {assigned.slice(0, 8).join(', ')}
                            {assigned.length > 8 ? ` + ${assigned.length - 8} more` : ''}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Palette & Typography */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                {FOUNDATION_SPEC.palette.map((c) => (
                  <div
                    key={c.hex}
                    className="rounded-xl bg-white border border-[#D9E6E3] p-4 space-y-3"
                  >
                    <div
                      className="h-14 rounded-lg border border-[#D9E6E3]"
                      style={{ backgroundColor: c.hex }}
                    />
                    <div>
                      <p className="text-xs font-semibold text-[#132A26]">{c.role}</p>
                      <p className="text-[11px] text-[#4B6762]">{c.hex}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl bg-white border border-[#D9E6E3] p-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#166F64]">
                  Single Font Family · {FOUNDATION_SPEC.typography.family}
                </p>
                <ul className="mt-4 space-y-2 text-sm text-[#4B6762]">
                  {FOUNDATION_SPEC.typography.voices.map((v) => (
                    <li key={v}>{v}</li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {activeGroup === 'heroes' && (
            <div className="space-y-8">
              <SpecimenSlot name="Hero1 — Full-Bleed Studio"><Hero1 /></SpecimenSlot>
              <SpecimenSlot name="Hero2 — Editorial Split"><Hero2 /></SpecimenSlot>
              <SpecimenSlot name="Hero3 — Typographic Only"><Hero3 /></SpecimenSlot>
              <SpecimenSlot name="Hero4 — Media-Forward"><Hero4 /></SpecimenSlot>
              <SpecimenSlot name="Hero5 — Minimal Centred"><Hero5 /></SpecimenSlot>
            </div>
          )}

          {activeGroup === 'features' && (
            <div className="space-y-8">
              <SpecimenSlot name="Feature1 — Editorial Grid"><Feature1 /></SpecimenSlot>
              <SpecimenSlot name="Feature2 — Asymmetric Split"><Feature2 /></SpecimenSlot>
              <SpecimenSlot name="Feature3 — Numbered Sequence"><Feature3 /></SpecimenSlot>
              <SpecimenSlot name="Feature4 — Comparison Table"><Feature4 /></SpecimenSlot>
              <SpecimenSlot name="Feature5 — Annotated Figure"><Feature5 /></SpecimenSlot>
            </div>
          )}

          {activeGroup === 'pricing' && (
            <div className="space-y-8">
              <SpecimenSlot name="Pricing1 — Workplace Cadence Tiers"><Pricing1 /></SpecimenSlot>
              <SpecimenSlot name="Pricing2 — Footprint Planner"><Pricing2 /></SpecimenSlot>
              <SpecimenSlot name="Pricing3 — Specialist One-Off List"><Pricing3 /></SpecimenSlot>
            </div>
          )}

          {activeGroup === 'testimonials' && (
            <div className="space-y-8">
              <SpecimenSlot name="Testimonial1 — Three-Column Proof"><Testimonial1 /></SpecimenSlot>
              <SpecimenSlot name="Testimonial2 — Interactive Client Switcher"><Testimonial2 /></SpecimenSlot>
              <SpecimenSlot name="Testimonial3 — Founder & Client Pairing"><Testimonial3 /></SpecimenSlot>
            </div>
          )}

          {activeGroup === 'blogcards' && (
            <div className="space-y-8">
              <SpecimenSlot name="Blog1 — Three-Column Guide Plates"><Blog1 /></SpecimenSlot>
              <SpecimenSlot name="Blog2 — Lead + Companion Stack"><Blog2 /></SpecimenSlot>
              <SpecimenSlot name="Blog3 — Horizontal Dilution Index"><Blog3 /></SpecimenSlot>
              <SpecimenSlot name="Blog4 — Two-Column Ingredient Cards"><Blog4 /></SpecimenSlot>
            </div>
          )}

          {activeGroup === 'ctas' && (
            <div className="space-y-8">
              <SpecimenSlot name="Cta1 — Horizontal Callout"><Cta1 /></SpecimenSlot>
              <SpecimenSlot name="Cta2 — Dual Action Panels"><Cta2 /></SpecimenSlot>
              <SpecimenSlot name="Cta3 — Compact Consultation Strip"><Cta3 /></SpecimenSlot>
              <SpecimenSlot name="Cta4 — Inverted Tree-Nation Band"><Cta4 /></SpecimenSlot>
            </div>
          )}

          {activeGroup === 'footers' && (
            <div className="space-y-8">
              <SpecimenSlot name="Footer1 — Full Multi-Column"><Footer1 /></SpecimenSlot>
              <SpecimenSlot name="Footer2 — Minimal Single-Row"><Footer2 /></SpecimenSlot>
              <SpecimenSlot name="Footer3 — Subscription & Contact"><Footer3 /></SpecimenSlot>
            </div>
          )}

          {activeGroup === 'navbars' && (
            <div className="space-y-8">
              <SpecimenSlot name="Navbar1 — Studio White Header"><Navbar1 /></SpecimenSlot>
              <SpecimenSlot name="Navbar2 — Mineral Canvas Header"><Navbar2 /></SpecimenSlot>
              <SpecimenSlot name="Navbar3 — Stateful Active Blade"><Navbar3 /></SpecimenSlot>
            </div>
          )}

          {activeGroup === 'contactforms' && (
            <div className="space-y-8">
              <SpecimenSlot name="Form1 — Split 24-Hour Quote Form"><Form1 /></SpecimenSlot>
              <SpecimenSlot name="Form2 — Discovery Call Window"><Form2 /></SpecimenSlot>
              <SpecimenSlot name="Form3 — Specialist Checklist Scope"><Form3 /></SpecimenSlot>
            </div>
          )}

          {activeGroup === 'faqs' && (
            <div className="space-y-8">
              <SpecimenSlot name="Faq1 — Single-Column Accordion"><Faq1 /></SpecimenSlot>
              <SpecimenSlot name="Faq2 — Filterable Category FAQ"><Faq2 /></SpecimenSlot>
              <SpecimenSlot name="Faq3 — Static Operations Grid"><Faq3 /></SpecimenSlot>
            </div>
          )}

          {activeGroup === 'stats' && (
            <div className="space-y-8">
              <SpecimenSlot name="Stats1 — Four-Column KPI Strip"><Stats1 /></SpecimenSlot>
              <SpecimenSlot name="Stats2 — Tree-Nation Impact Ledger"><Stats2 /></SpecimenSlot>
              <SpecimenSlot name="Stats3 — Client Switch Breakdown"><Stats3 /></SpecimenSlot>
            </div>
          )}

          {activeGroup === 'gallery' && (
            <div className="space-y-8">
              <SpecimenSlot name="Gallery1 — Morning Space Plates"><Gallery1 /></SpecimenSlot>
              <SpecimenSlot name="Gallery2 — Filterable Environments"><Gallery2 /></SpecimenSlot>
              <SpecimenSlot name="Gallery3 — Asymmetric Architectural Grid"><Gallery3 /></SpecimenSlot>
            </div>
          )}

          {activeGroup === 'team' && (
            <div className="space-y-8">
              <SpecimenSlot name="Team1 — Leadership & Care Teams"><Team1 /></SpecimenSlot>
              <SpecimenSlot name="Team2 — Core Values Roster"><Team2 /></SpecimenSlot>
            </div>
          )}

          {activeGroup === 'logos' && (
            <div className="space-y-8">
              <SpecimenSlot name="LogoCloud1 — Partner Strip"><LogoCloud1 /></SpecimenSlot>
              <SpecimenSlot name="LogoCloud2 — Categorized Directory"><LogoCloud2 /></SpecimenSlot>
            </div>
          )}

          {activeGroup === 'modal' && (
            <div className="space-y-8">
              <SpecimenSlot name="Modal1 — Walkthrough Scheduler Dialog"><Modal1 /></SpecimenSlot>
              <SpecimenSlot name="Modal2 — ISO Hygiene Protocol Sheet"><Modal2 /></SpecimenSlot>
            </div>
          )}

          {activeGroup === 'auth' && (
            <div className="space-y-8">
              <SpecimenSlot name="Auth1 — Client Portal Sign-In"><Auth1 /></SpecimenSlot>
              <SpecimenSlot name="Auth2 — Building Portal Activation"><Auth2 /></SpecimenSlot>
            </div>
          )}

          {activeGroup === 'content' && (
            <div className="space-y-8">
              <SpecimenSlot name="Content1 — Morning Handover Note"><Content1 /></SpecimenSlot>
              <SpecimenSlot name="Content2 — Colour-Coded Cloth Rack"><Content2 /></SpecimenSlot>
              <SpecimenSlot name="Content3 — 90-Day Service Ledger"><Content3 /></SpecimenSlot>
              <SpecimenSlot name="Content4 — Eucalyptus Dilution Sheet"><Content4 /></SpecimenSlot>
              <SpecimenSlot name="Content5 — Key-Hold & Alarm Protocol"><Content5 /></SpecimenSlot>
              <SpecimenSlot name="Content6 — Tree-Nation Planting Certificate"><Content6 /></SpecimenSlot>
              <SpecimenSlot name="Content7 — ISO Clinical Swab Checklist"><Content7 /></SpecimenSlot>
              <SpecimenSlot name="Content8 — End-of-Lease Bond Inventory"><Content8 /></SpecimenSlot>
              <SpecimenSlot name="Content9 — Cleaner Wellbeing Charter"><Content9 /></SpecimenSlot>
              <SpecimenSlot name="Content10 — Inner-Melbourne Route Schedule"><Content10 /></SpecimenSlot>
              <SpecimenSlot name="Content11 — Childcare Toxicity-Free Clearance"><Content11 /></SpecimenSlot>
              <SpecimenSlot name="Content12 — Glazing & Daylight Log"><Content12 /></SpecimenSlot>
              <SpecimenSlot name="Content13 — Carpet Thermal Extraction Log"><Content13 /></SpecimenSlot>
              <SpecimenSlot name="Content14 — Founder's Correspondence"><Content14 /></SpecimenSlot>
              <SpecimenSlot name="Content15 — Zero-Contract Promise Sheet"><Content15 /></SpecimenSlot>
            </div>
          )}

          {activeGroup === 'cards' && (
            <div className="space-y-6">
              <SpecimenSlot name="Card1 — Horizontal Suburb Strip"><Card1 /></SpecimenSlot>
              <div className="flex flex-wrap gap-5 items-start">
                <SpecimenSlot name="Card2 — Data Inspection Slip"><Card2 /></SpecimenSlot>
                <SpecimenSlot name="Card3 — Inverted Tree-Nation Card"><Card3 /></SpecimenSlot>
                <SpecimenSlot name="Card6 — Sunlit Plate Specimen"><Card6 /></SpecimenSlot>
                <SpecimenSlot name="Card8 — ISO Compliance Slip"><Card8 /></SpecimenSlot>
                <SpecimenSlot name="Card9 — Inverted Key-Tag Card"><Card9 /></SpecimenSlot>
                <SpecimenSlot name="Card10 — Tall Bond-Exit Card"><Card10 /></SpecimenSlot>
                <SpecimenSlot name="Card12 — Pure Typographic Value"><Card12 /></SpecimenSlot>
                <SpecimenSlot name="Card13 — Inverted Steam Cert"><Card13 /></SpecimenSlot>
                <SpecimenSlot name="Card15 — Inverted Hub Plate"><Card15 /></SpecimenSlot>
              </div>
              <SpecimenSlot name="Card4 — Horizontal Endorsement"><Card4 /></SpecimenSlot>
              <SpecimenSlot name="Card5 — One-Line Contract Terms"><Card5 /></SpecimenSlot>
              <SpecimenSlot name="Card7 — Horizontal Formula Dossier"><Card7 /></SpecimenSlot>
              <SpecimenSlot name="Card11 — Landscape Guide Index"><Card11 /></SpecimenSlot>
              <SpecimenSlot name="Card14 — Ambassador Dispatch Strip"><Card14 /></SpecimenSlot>
            </div>
          )}

          {activeGroup === 'ui' && (
            <div className="rounded-2xl bg-white border border-[#D9E6E3] p-8 space-y-8">
              <SpecimenSlot name="Ui1 — Studio Rail Nav Link"><Ui1 /></SpecimenSlot>
              <SpecimenSlot name="Ui2 — Suburb Margin Nav Link"><Ui2 /></SpecimenSlot>
              <SpecimenSlot name="Ui3 — Primary Eucalyptus Button"><Ui3 /></SpecimenSlot>
              <SpecimenSlot name="Ui4 — Secondary Mineral Button"><Ui4 /></SpecimenSlot>
              <SpecimenSlot name="Ui5 — Squeegee-Drawn Text Input"><Ui5 /></SpecimenSlot>
              <SpecimenSlot name="Ui6 — Roster Latch Toggle"><Ui6 /></SpecimenSlot>
              <SpecimenSlot name="Ui7 — Handover Disclosure"><Ui7 /></SpecimenSlot>
              <SpecimenSlot name="Ui8 — Four-Step Walkthrough Stepper"><Ui8 /></SpecimenSlot>
              <SpecimenSlot name="Ui9 — Discipline Tab Group"><Ui9 /></SpecimenSlot>
              <SpecimenSlot name="Ui10 — Dilution Annotation Trigger"><Ui10 /></SpecimenSlot>
              <SpecimenSlot name="Ui11 — Floorplate Area Slider"><Ui11 /></SpecimenSlot>
              <SpecimenSlot name="Ui12 — Squeegee Pass Progress Bar"><Ui12 /></SpecimenSlot>
              <SpecimenSlot name="Ui13 — Colour-Coded Cloth Selector"><Ui13 /></SpecimenSlot>
              <SpecimenSlot name="Ui14 — Tree-Nation Visit Counter"><Ui14 /></SpecimenSlot>
              <SpecimenSlot name="Ui15 — Key-Hold Custody Latch"><Ui15 /></SpecimenSlot>
            </div>
          )}

          {activeGroup === 'blogarchives' && (
            <div className="space-y-8">
              <SpecimenSlot name="Archive1 — Seasonal Field Register"><Archive1 /></SpecimenSlot>
              <SpecimenSlot name="Archive2 — Reverse-Chronological Timeline"><Archive2 /></SpecimenSlot>
              <SpecimenSlot name="Archive3 — Tabular Reference Ledger"><Archive3 /></SpecimenSlot>
              <SpecimenSlot name="Archive4 — Numbered Catalogue Index"><Archive4 /></SpecimenSlot>
              <SpecimenSlot name="Archive5 — Lead Monograph + Companions"><Archive5 /></SpecimenSlot>
              <SpecimenSlot name="Archive6 — Editor's Pick Broadsheet"><Archive6 /></SpecimenSlot>
              <SpecimenSlot name="Archive7 — Surface Specimen Plates"><Archive7 /></SpecimenSlot>
              <SpecimenSlot name="Archive8 — Architectural Care Plates"><Archive8 /></SpecimenSlot>
              <SpecimenSlot name="Archive9 — Zone Filing Cabinet"><Archive9 /></SpecimenSlot>
              <SpecimenSlot name="Archive10 — Authorship & Format Matrix"><Archive10 /></SpecimenSlot>
            </div>
          )}

          {activeGroup === 'blogposts' && (
            <div className="space-y-8">
              <SpecimenSlot name="Post1 — Centered Long-Form Essay"><Post1 /></SpecimenSlot>
              <SpecimenSlot name="Post2 — Spine-Guided Essay"><Post2 /></SpecimenSlot>
              <SpecimenSlot name="Post3 — Technical Dilution Spec"><Post3 /></SpecimenSlot>
              <SpecimenSlot name="Post4 — Annotated Marginalia Doc"><Post4 /></SpecimenSlot>
              <SpecimenSlot name="Post5 — Plate-Led Visual Monograph"><Post5 /></SpecimenSlot>
              <SpecimenSlot name="Post6 — Split Plate & Commentary"><Post6 /></SpecimenSlot>
              <SpecimenSlot name="Post7 — Structured Field Report"><Post7 /></SpecimenSlot>
              <SpecimenSlot name="Post8 — 90-Day Audit Document"><Post8 /></SpecimenSlot>
              <SpecimenSlot name="Post9 — Founder's Open Letter"><Post9 /></SpecimenSlot>
              <SpecimenSlot name="Post10 — Interactive SOP Guide"><Post10 /></SpecimenSlot>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
