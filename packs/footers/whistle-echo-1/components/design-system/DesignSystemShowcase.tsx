'use client';

import React, { useState } from 'react';
import {
  SYSTEM_CATEGORIES,
  SYSTEM_COMPONENTS,
  filterSystemComponents,
  type SystemCategoryId,
} from '@/lib/design-system-registry';
import { BRAND } from '@/lib/whistle-brand';

import { Hero1 } from './heroes/Hero1';
import { Hero2 } from './heroes/Hero2';
import { Hero3 } from './heroes/Hero3';
import { Hero4 } from './heroes/Hero4';
import { Hero5 } from './heroes/Hero5';
import { Feature1 } from './features/Feature1';
import { Feature2 } from './features/Feature2';
import { Feature3 } from './features/Feature3';
import { Feature4 } from './features/Feature4';
import { Feature5 } from './features/Feature5';
import { Content1 } from './content/Content1';
import { Content2 } from './content/Content2';
import { Content3 } from './content/Content3';
import { Content4 } from './content/Content4';
import { Content5 } from './content/Content5';
import { Content6 } from './content/Content6';
import { Content7 } from './content/Content7';
import { Content8 } from './content/Content8';
import { Content9 } from './content/Content9';
import { Content10 } from './content/Content10';
import { Content11 } from './content/Content11';
import { Content12 } from './content/Content12';
import { Content13 } from './content/Content13';
import { Content14 } from './content/Content14';
import { Content15 } from './content/Content15';
import { Card1 } from './cards/Card1';
import { Card2 } from './cards/Card2';
import { Card3 } from './cards/Card3';
import { Card4 } from './cards/Card4';
import { Card5 } from './cards/Card5';
import { Card6 } from './cards/Card6';
import { Card7 } from './cards/Card7';
import { Card8 } from './cards/Card8';
import { Card9 } from './cards/Card9';
import { Card10 } from './cards/Card10';
import { Card11 } from './cards/Card11';
import { Card12 } from './cards/Card12';
import { Card13 } from './cards/Card13';
import { Card14 } from './cards/Card14';
import { Card15 } from './cards/Card15';
import { Ui1 } from './ui/Ui1';
import { Ui2 } from './ui/Ui2';
import { Ui3 } from './ui/Ui3';
import { Ui4 } from './ui/Ui4';
import { Ui5 } from './ui/Ui5';
import { Ui6 } from './ui/Ui6';
import { Ui7 } from './ui/Ui7';
import { Ui8 } from './ui/Ui8';
import { Ui9 } from './ui/Ui9';
import { Ui10 } from './ui/Ui10';
import { Ui11 } from './ui/Ui11';
import { Ui12 } from './ui/Ui12';
import { Ui13 } from './ui/Ui13';
import { Ui14 } from './ui/Ui14';
import { Ui15 } from './ui/Ui15';
import { Archive1 } from './blogarchives/Archive1';
import { Archive2 } from './blogarchives/Archive2';
import { Archive3 } from './blogarchives/Archive3';
import { Archive4 } from './blogarchives/Archive4';
import { Archive5 } from './blogarchives/Archive5';
import { Archive6 } from './blogarchives/Archive6';
import { Archive7 } from './blogarchives/Archive7';
import { Archive8 } from './blogarchives/Archive8';
import { Archive9 } from './blogarchives/Archive9';
import { Archive10 } from './blogarchives/Archive10';
import { Post1 } from './blogposts/Post1';
import { Post2 } from './blogposts/Post2';
import { Post3 } from './blogposts/Post3';
import { Post4 } from './blogposts/Post4';
import { Post5 } from './blogposts/Post5';
import { Post6 } from './blogposts/Post6';
import { Post7 } from './blogposts/Post7';
import { Post8 } from './blogposts/Post8';
import { Post9 } from './blogposts/Post9';
import { Post10 } from './blogposts/Post10';
import { Pricing1 } from './pricing/Pricing1';
import { Pricing2 } from './pricing/Pricing2';
import { Pricing3 } from './pricing/Pricing3';
import { Testimonial1 } from './testimonials/Testimonial1';
import { Testimonial2 } from './testimonials/Testimonial2';
import { Testimonial3 } from './testimonials/Testimonial3';
import { Blog1 } from './blogcards/Blog1';
import { Blog2 } from './blogcards/Blog2';
import { Blog3 } from './blogcards/Blog3';
import { Blog4 } from './blogcards/Blog4';
import { Cta1 } from './ctas/Cta1';
import { Cta2 } from './ctas/Cta2';
import { Cta3 } from './ctas/Cta3';
import { Cta4 } from './ctas/Cta4';
import { Footer1 } from './footers/Footer1';
import { Footer2 } from './footers/Footer2';
import { Footer3 } from './footers/Footer3';
import { Navbar1 } from './navbars/Navbar1';
import { Navbar2 } from './navbars/Navbar2';
import { Navbar3 } from './navbars/Navbar3';
import { Navbar4 } from './navbars/Navbar4';
import { Navbar5 } from './navbars/Navbar5';
import { Form1 } from './contactforms/Form1';
import { Form2 } from './contactforms/Form2';
import { Form3 } from './contactforms/Form3';
import { Faq1 } from './faqs/Faq1';
import { Faq2 } from './faqs/Faq2';
import { Faq3 } from './faqs/Faq3';
import { Stats1 } from './stats/Stats1';
import { Stats2 } from './stats/Stats2';
import { Stats3 } from './stats/Stats3';
import { Gallery1 } from './gallery/Gallery1';
import { Gallery2 } from './gallery/Gallery2';
import { Gallery3 } from './gallery/Gallery3';
import { Team1 } from './team/Team1';
import { Team2 } from './team/Team2';
import { LogoCloud1 } from './logos/LogoCloud1';
import { LogoCloud2 } from './logos/LogoCloud2';
import { Modal1 } from './modal/Modal1';
import { Modal2 } from './modal/Modal2';
import { Auth1 } from './auth/Auth1';
import { Auth2 } from './auth/Auth2';

const COMPONENT_MAP: Record<string, React.ComponentType> = {
  Hero1, Hero2, Hero3, Hero4, Hero5,
  Feature1, Feature2, Feature3, Feature4, Feature5,
  Content1, Content2, Content3, Content4, Content5,
  Content6, Content7, Content8, Content9, Content10,
  Content11, Content12, Content13, Content14, Content15,
  Card1, Card2, Card3, Card4, Card5,
  Card6, Card7, Card8, Card9, Card10,
  Card11, Card12, Card13, Card14, Card15,
  Ui1, Ui2, Ui3, Ui4, Ui5,
  Ui6, Ui7, Ui8, Ui9, Ui10,
  Ui11, Ui12, Ui13, Ui14, Ui15,
  Archive1, Archive2, Archive3, Archive4, Archive5,
  Archive6, Archive7, Archive8, Archive9, Archive10,
  Post1, Post2, Post3, Post4, Post5,
  Post6, Post7, Post8, Post9, Post10,
  Pricing1, Pricing2, Pricing3,
  Testimonial1, Testimonial2, Testimonial3,
  Blog1, Blog2, Blog3, Blog4,
  Cta1, Cta2, Cta3, Cta4,
  Footer1, Footer2, Footer3,
  Navbar1, Navbar2, Navbar3, Navbar4, Navbar5,
  Form1, Form2, Form3,
  Faq1, Faq2, Faq3,
  Stats1, Stats2, Stats3,
  Gallery1, Gallery2, Gallery3,
  Team1, Team2,
  LogoCloud1, LogoCloud2,
  Modal1, Modal2,
  Auth1, Auth2,
};

export function DesignSystemShowcase() {
  const [activeCategory, setActiveCategory] = useState<SystemCategoryId>('all');
  const visible = filterSystemComponents(activeCategory);

  return (
    <div className="min-h-screen bg-[#F7F9F8] text-[#14201E]">
      {/* Top Bar Contract */}
      <header className="sticky top-0 z-40 border-b border-[#DCE5E2] bg-[#F7F9F8]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-8 px-6 py-4">
          <a
            href="#foundation"
            className="text-base font-semibold tracking-[-0.02em] text-[#14201E] whitespace-nowrap shrink-0"
          >
            {BRAND.name}
          </a>

          <nav aria-label="System sections" className="hidden md:flex items-center gap-6 text-sm font-medium text-[#526460]">
            <a href="#foundation" className="hover:text-[#166F64] transition-colors whitespace-nowrap shrink-0">
              Foundation
            </a>
            <a href="#content" onClick={() => setActiveCategory('content')} className="hover:text-[#166F64] transition-colors whitespace-nowrap shrink-0">
              Content (15)
            </a>
            <a href="#cards" onClick={() => setActiveCategory('cards')} className="hover:text-[#166F64] transition-colors whitespace-nowrap shrink-0">
              Cards (15)
            </a>
            <a href="#ui" onClick={() => setActiveCategory('ui')} className="hover:text-[#166F64] transition-colors whitespace-nowrap shrink-0">
              UI (15)
            </a>
            <a href="#blogarchives" onClick={() => setActiveCategory('blogarchives')} className="hover:text-[#166F64] transition-colors whitespace-nowrap shrink-0">
              Editorial (20)
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className="rounded-xl bg-[#166F64] px-4 py-2 text-xs font-medium text-white hover:bg-[#125B52] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            View All ({SYSTEM_COMPONENTS.length})
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-[1280px] px-6 pt-10 pb-24">
        {/* Foundation Overview */}
        <section id="foundation" className="border-b border-[#DCE5E2] pb-10">
          <p className="text-xs font-medium tracking-[0.06em] text-[#166F64]">
            Foundation, Content Artifacts, Cards, UI Atoms &amp; Editorial System
          </p>
          <h1 className="mt-2 max-w-3xl text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.1] font-semibold tracking-[-0.025em] text-[#14201E] text-balance">
            Sunlit Melbourne clarity built around all six Whistle Clean Echoes.
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-[1.65] text-[#526460]">
            Ground <span className="font-semibold text-[#14201E]">#F7F9F8</span> · Ink{' '}
            <span className="font-semibold text-[#14201E]">#14201E</span> · Accent{' '}
            <span className="font-semibold text-[#166F64]">#166F64</span> · Secondary{' '}
            <span className="font-semibold text-[#526460]">#526460</span> · Single typeface{' '}
            <span className="font-semibold text-[#14201E]">Plus Jakarta Sans</span> · One Echo effect per element.
          </p>

          {/* Category Filter Strip */}
          <div
            id="components"
            role="tablist"
            aria-label="Filter components by category"
            className="mt-7 flex flex-wrap gap-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                activeCategory === 'all'
                  ? 'bg-[#166F64] text-white'
                  : 'border border-[#DCE5E2] bg-white text-[#526460] hover:text-[#14201E]'
              }`}
            >
              All Categories ({SYSTEM_COMPONENTS.length})
            </button>
            {SYSTEM_CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#166F64] text-white'
                      : 'border border-[#DCE5E2] bg-white text-[#526460] hover:text-[#14201E]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Live Rendered Components */}
        <div className="mt-10 space-y-12">
          {visible.map((entry, idx) => {
            const Comp = COMPONENT_MAP[entry.id];
            if (!Comp) return null;
            const isFirstInFolder =
              visible.findIndex((item) => item.folder === entry.folder) === idx;
            return (
              <div key={entry.id} id={entry.id} className="relative space-y-3 scroll-mt-24">
                {isFirstInFolder && (
                  <span
                    id={entry.folder}
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-24 left-0"
                  />
                )}
                <div className="flex flex-wrap items-baseline justify-between gap-2 px-1 text-xs text-[#526460]">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-[#14201E]">{entry.id}</span>
                    <span aria-hidden="true">·</span>
                    <span>{entry.folderLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{entry.variant}</span>
                  </div>
                  <span className="font-medium text-[#166F64]">Echo: {entry.echoUsed}</span>
                </div>
                <Comp />
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
