'use client';

import {useEffect, useState, type ComponentType} from 'react';
import {ChevronDown, ChevronUp, Layers, Leaf} from 'lucide-react';
import {
  ALL_SYSTEM_REGISTRY,
  SYSTEM_TOKENS,
  WHISTLE_FACTS,
  type EchoType,
  type ExtendedFolder,
} from '@/lib/whistle-data';

import {Hero1} from './heroes/Hero1';
import {Hero2} from './heroes/Hero2';
import {Hero3} from './heroes/Hero3';
import {Hero4} from './heroes/Hero4';
import {Hero5} from './heroes/Hero5';

import {Feature1} from './features/Feature1';
import {Feature2} from './features/Feature2';
import {Feature3} from './features/Feature3';
import {Feature4} from './features/Feature4';
import {Feature5} from './features/Feature5';

import {Pricing1} from './pricing/Pricing1';
import {Pricing2} from './pricing/Pricing2';
import {Pricing3} from './pricing/Pricing3';

import {Testimonial1} from './testimonials/Testimonial1';
import {Testimonial2} from './testimonials/Testimonial2';
import {Testimonial3} from './testimonials/Testimonial3';

import {Blog1} from './blogcards/Blog1';
import {Blog2} from './blogcards/Blog2';
import {Blog3} from './blogcards/Blog3';
import {Blog4} from './blogcards/Blog4';

import {Cta1} from './ctas/Cta1';
import {Cta2} from './ctas/Cta2';
import {Cta3} from './ctas/Cta3';
import {Cta4} from './ctas/Cta4';

import {Footer1} from './footers/Footer1';
import {Footer2} from './footers/Footer2';
import {Footer3} from './footers/Footer3';

import {Navbar1} from './navbars/Navbar1';
import {Navbar2} from './navbars/Navbar2';
import {Navbar3} from './navbars/Navbar3';
import {Navbar4} from './navbars/Navbar4';
import {Navbar5} from './navbars/Navbar5';

import {Form1} from './contactforms/Form1';
import {Form2} from './contactforms/Form2';
import {Form3} from './contactforms/Form3';

import {Faq1} from './faqs/Faq1';
import {Faq2} from './faqs/Faq2';
import {Faq3} from './faqs/Faq3';

import {Stats1} from './stats/Stats1';
import {Stats2} from './stats/Stats2';
import {Stats3} from './stats/Stats3';

import {Gallery1} from './gallery/Gallery1';
import {Gallery2} from './gallery/Gallery2';
import {Gallery3} from './gallery/Gallery3';

import {Team1} from './team/Team1';
import {Team2} from './team/Team2';

import {LogoCloud1} from './logos/LogoCloud1';
import {LogoCloud2} from './logos/LogoCloud2';

import {Modal1} from './modal/Modal1';
import {Modal2} from './modal/Modal2';

import {Auth1} from './auth/Auth1';
import {Auth2} from './auth/Auth2';

import {Content1} from './content/Content1';
import {Content2} from './content/Content2';
import {Content3} from './content/Content3';
import {Content4} from './content/Content4';
import {Content5} from './content/Content5';
import {Content6} from './content/Content6';
import {Content7} from './content/Content7';
import {Content8} from './content/Content8';
import {Content9} from './content/Content9';
import {Content10} from './content/Content10';
import {Content11} from './content/Content11';
import {Content12} from './content/Content12';
import {Content13} from './content/Content13';
import {Content14} from './content/Content14';
import {Content15} from './content/Content15';

import {Card1} from './cards/Card1';
import {Card2} from './cards/Card2';
import {Card3} from './cards/Card3';
import {Card4} from './cards/Card4';
import {Card5} from './cards/Card5';
import {Card6} from './cards/Card6';
import {Card7} from './cards/Card7';
import {Card8} from './cards/Card8';
import {Card9} from './cards/Card9';
import {Card10} from './cards/Card10';
import {Card11} from './cards/Card11';
import {Card12} from './cards/Card12';
import {Card13} from './cards/Card13';
import {Card14} from './cards/Card14';
import {Card15} from './cards/Card15';

import {Ui1} from './ui/Ui1';
import {Ui2} from './ui/Ui2';
import {Ui3} from './ui/Ui3';
import {Ui4} from './ui/Ui4';
import {Ui5} from './ui/Ui5';
import {Ui6} from './ui/Ui6';
import {Ui7} from './ui/Ui7';
import {Ui8} from './ui/Ui8';
import {Ui9} from './ui/Ui9';
import {Ui10} from './ui/Ui10';
import {Ui11} from './ui/Ui11';
import {Ui12} from './ui/Ui12';
import {Ui13} from './ui/Ui13';
import {Ui14} from './ui/Ui14';
import {Ui15} from './ui/Ui15';

import {Archive1} from './blogarchives/Archive1';
import {Archive2} from './blogarchives/Archive2';
import {Archive3} from './blogarchives/Archive3';
import {Archive4} from './blogarchives/Archive4';
import {Archive5} from './blogarchives/Archive5';
import {Archive6} from './blogarchives/Archive6';
import {Archive7} from './blogarchives/Archive7';
import {Archive8} from './blogarchives/Archive8';
import {Archive9} from './blogarchives/Archive9';
import {Archive10} from './blogarchives/Archive10';

import {Post1} from './blogposts/Post1';
import {Post2} from './blogposts/Post2';
import {Post3} from './blogposts/Post3';
import {Post4} from './blogposts/Post4';
import {Post5} from './blogposts/Post5';
import {Post6} from './blogposts/Post6';
import {Post7} from './blogposts/Post7';
import {Post8} from './blogposts/Post8';
import {Post9} from './blogposts/Post9';
import {Post10} from './blogposts/Post10';

const COMPONENT_MAP: Record<string, ComponentType> = {
  Hero1, Hero2, Hero3, Hero4, Hero5,
  Feature1, Feature2, Feature3, Feature4, Feature5,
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
};

const FOLDER_ORDER: {id: ExtendedFolder; label: string; group: 'base' | 'extended'}[] = [
  {id: 'heroes', label: 'heroes (5)', group: 'base'},
  {id: 'features', label: 'features (5)', group: 'base'},
  {id: 'navbars', label: 'navbars (5)', group: 'base'},
  {id: 'pricing', label: 'pricing (3)', group: 'base'},
  {id: 'testimonials', label: 'testimonials (3)', group: 'base'},
  {id: 'blogcards', label: 'blogcards (4)', group: 'base'},
  {id: 'ctas', label: 'ctas (4)', group: 'base'},
  {id: 'contactforms', label: 'contactforms (3)', group: 'base'},
  {id: 'faqs', label: 'faqs (3)', group: 'base'},
  {id: 'stats', label: 'stats (3)', group: 'base'},
  {id: 'gallery', label: 'gallery (3)', group: 'base'},
  {id: 'team', label: 'team (2)', group: 'base'},
  {id: 'logos', label: 'logos (2)', group: 'base'},
  {id: 'modal', label: 'modal (2)', group: 'base'},
  {id: 'auth', label: 'auth (2)', group: 'base'},
  {id: 'footers', label: 'footers (3)', group: 'base'},
  {id: 'content', label: 'content (15)', group: 'extended'},
  {id: 'cards', label: 'cards (15)', group: 'extended'},
  {id: 'ui', label: 'ui (15)', group: 'extended'},
  {id: 'blogarchives', label: 'blogarchives (10)', group: 'extended'},
  {id: 'blogposts', label: 'blogposts (10)', group: 'extended'},
];

const ECHO_LABELS: {id: 'all' | EchoType; label: string}[] = [
  {id: 'all', label: 'All 6 Echoes'},
  {id: 'squeegee-pass', label: 'Squeegee Pass'},
  {id: 'microfibre-fold', label: 'Microfibre Fold'},
  {id: 'eucalyptus-vapor', label: 'Eucalyptus Vapor'},
  {id: 'checklist-notch', label: 'Checklist Notch'},
  {id: 'sapling-ring', label: 'Sapling Ring'},
  {id: 'parting-horizon', label: 'Parting Horizon'},
];

const FOUNDATION_PILLARS = [
  {
    code: '01',
    title: 'Brand World',
    body: 'A sunlit inner-Melbourne architectural studio at 7:50 a.m.—steamed eucalyptus in the air, 000 PPM streak-free glass partitions, folded colour-coded microfibre, and a police-checked crew finishing before the key turns the door.',
  },
  {
    code: '02',
    title: 'Six-Fold Echo Suite',
    body: 'All six signature devices recur evenly with strictly ONE Echo per element: Squeegee Pass (14deg sheen), Microfibre Fold (corner peel), Eucalyptus Vapor (breathing brackets), Checklist Notch (42deg tick), Sapling Ring (60deg arc), Parting Horizon (threshold split).',
  },
  {
    code: '03',
    title: 'Colour Palette',
    body: `Ground ${SYSTEM_TOKENS.ground} (mineral mist white), Ink ${SYSTEM_TOKENS.ink} (deep eucalyptus charcoal), Accent ${SYSTEM_TOKENS.accent} (brand pine teal), Restrained Secondary ${SYSTEM_TOKENS.secondary} (soft leaf wash), plus #FFFFFF crisp cards.`,
  },
  {
    code: '04',
    title: 'Typography',
    body: 'Strictly ONE font family: Plus Jakarta Sans. Four voices derived by scale, weight, tracking, and case: Display (-0.03em), Editorial Body (1.72 leading), Tabular KPIs (tabular-nums), and Tracked Micro-Headers (+0.06em uppercase).',
  },
  {
    code: '05',
    title: 'Texture & Surface',
    body: 'Dry pressed linen-paper contrast against optically wiped glass—flat tonal surfaces anchored by hairline #166F64/12 rules, zero heavy drop shadows, and zero pill clutter.',
  },
  {
    code: '06',
    title: 'Motion Language',
    body: 'Measured 180–220ms cubic-bezier(0.16, 1, 0.3, 1) transitions animating only transform and opacity—quietly composed at rest, responsive only when touched.',
  },
];

const VALID_FOLDER_IDS = new Set<string>(['all', ...FOLDER_ORDER.map((f) => f.id)]);

export function DesignSystemShowcase() {
  const [activeFolder, setActiveFolder] = useState<'all' | ExtendedFolder>('heroes');
  const [activeEcho, setActiveEcho] = useState<'all' | EchoType>('all');
  const [foundationOpen, setFoundationOpen] = useState(false);

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace(/^#/, '');
      if (hash && VALID_FOLDER_IDS.has(hash)) {
        setActiveEcho('all');
        setActiveFolder(hash as 'all' | ExtendedFolder);
      }
    };
    const raf = window.requestAnimationFrame(syncFromHash);
    window.addEventListener('hashchange', syncFromHash);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('hashchange', syncFromHash);
    };
  }, []);

  const selectFolder = (folder: 'all' | ExtendedFolder) => {
    setActiveEcho('all');
    setActiveFolder(folder);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#${folder}`);
    }
  };

  const visibleEntries = ALL_SYSTEM_REGISTRY.filter((item) => {
    if (activeEcho !== 'all') {
      return item.echo === activeEcho;
    }
    if (activeFolder === 'all') {
      return true;
    }
    return item.folder === activeFolder;
  });

  return (
    <div className="min-h-screen bg-[#F8FBFA] text-[#122623]">
      <header className="border-b border-[#166F64]/15 bg-[#F8FBFA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#166F64] text-white shrink-0">
                <Leaf className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#166F64]">
                  {WHISTLE_FACTS.brandName} · Melbourne (Est. {WHISTLE_FACTS.founded})
                </p>
                <h1 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-[#122623]">
                  Design System Showcase · {ALL_SYSTEM_REGISTRY.length} Components Across 21 Folders
                </h1>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setFoundationOpen((prev) => !prev)}
              aria-expanded={foundationOpen}
              className="inline-flex items-center gap-2 rounded-xl border border-[#166F64]/20 bg-white px-4 py-2 text-xs font-semibold text-[#122623] hover:border-[#166F64] transition-colors cursor-pointer"
            >
              <Layers className="h-3.5 w-3.5 text-[#166F64]" />
              <span>{foundationOpen ? 'Hide Foundation' : 'View Foundation Spec'}</span>
              {foundationOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            </button>
          </div>

          <nav aria-label="Component folders" className="flex flex-wrap items-center gap-1.5" role="tablist">
            <a
              href="#all"
              role="tab"
              aria-selected={activeEcho === 'all' && activeFolder === 'all'}
              onClick={(e) => {
                e.preventDefault();
                selectFolder('all');
              }}
              className="rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
              style={{
                backgroundColor: activeEcho === 'all' && activeFolder === 'all' ? '#122623' : '#E6F1EE',
                color: activeEcho === 'all' && activeFolder === 'all' ? '#FFFFFF' : '#166F64',
                border:
                  activeEcho === 'all' && activeFolder === 'all'
                    ? '1px solid #122623'
                    : '1px solid rgba(22, 111, 100, 0.25)',
              }}
            >
              All ({ALL_SYSTEM_REGISTRY.length})
            </a>
            {FOLDER_ORDER.map((folder) => {
              const selected = activeEcho === 'all' && activeFolder === folder.id;
              return (
                <a
                  key={folder.id}
                  href={`#${folder.id}`}
                  role="tab"
                  aria-selected={selected}
                  onClick={(e) => {
                    e.preventDefault();
                    selectFolder(folder.id);
                  }}
                  className="rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
                  style={{
                    backgroundColor: selected ? '#166F64' : '#FFFFFF',
                    color: selected ? '#FFFFFF' : '#122623',
                    border: selected ? '1px solid #166F64' : '1px solid rgba(22, 111, 100, 0.14)',
                  }}
                >
                  {folder.label}
                </a>
              );
            })}
          </nav>

          <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-[#166F64]/10">
            <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#546E6A]">
              Filter by Echo:
            </span>
            {ECHO_LABELS.map((echo) => {
              const selected = activeEcho === echo.id;
              return (
                <button
                  key={echo.id}
                  type="button"
                  onClick={() => setActiveEcho(echo.id)}
                  className="rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer"
                  style={{
                    backgroundColor: selected ? '#E6F1EE' : 'transparent',
                    color: selected ? '#166F64' : '#39524E',
                  }}
                >
                  {echo.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        {foundationOpen && (
          <section className="rounded-2xl bg-white border border-[#166F64]/15 p-6 md:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#166F64]/12 pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#166F64]">
                  Foundation Governing Specification
                </p>
                <h2 className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-[#122623]">
                  Whistle Clean Australia · Design Constitution
                </h2>
              </div>
              <p className="text-xs text-[#546E6A] tabular-nums">
                {WHISTLE_FACTS.treesPlanted} Trees Planted · {WHISTLE_FACTS.studioAddress}
              </p>
            </div>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {FOUNDATION_PILLARS.map((pillar) => (
                <div key={pillar.code} className="rounded-xl bg-[#F8FBFA] p-5 border border-[#166F64]/10">
                  <p className="text-xs font-semibold tabular-nums text-[#166F64]">
                    {pillar.code} · {pillar.title}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#39524E]">{pillar.body}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <section aria-live="polite" className="space-y-8">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#166F64]">
                {activeEcho !== 'all'
                  ? `Echo Filter / ${activeEcho}`
                  : activeFolder === 'all'
                  ? 'Complete System Index / All 21 Folders'
                  : `Folder / ${activeFolder}`}
              </p>
              <h2 className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-[#122623]">
                Showing {visibleEntries.length} {visibleEntries.length === 1 ? 'component' : 'components'}
              </h2>
            </div>
            <p className="text-xs text-[#546E6A] tabular-nums">
              Total Registry: {ALL_SYSTEM_REGISTRY.length} components
            </p>
          </div>

          {activeEcho === 'all' && activeFolder === 'all' ? (
            <div className="space-y-16">
              {FOLDER_ORDER.map((folder) => {
                const folderEntries = ALL_SYSTEM_REGISTRY.filter((e) => e.folder === folder.id);
                return (
                  <div key={folder.id} id={`section-${folder.id}`} className="space-y-6 pt-4 border-t border-[#166F64]/15">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-lg font-semibold tracking-[-0.015em] text-[#122623]">
                        {folder.label}
                      </h3>
                      <a
                        href={`#${folder.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          selectFolder(folder.id);
                        }}
                        className="text-xs font-semibold text-[#166F64] hover:underline"
                      >
                        Isolate folder
                      </a>
                    </div>
                    <div
                      className={
                        folder.id === 'cards'
                          ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 items-start'
                          : folder.id === 'ui'
                          ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-start'
                          : 'space-y-10'
                      }
                    >
                      {folderEntries.map((entry) => {
                        const Comp = COMPONENT_MAP[entry.id];
                        if (!Comp) return null;
                        return (
                          <div key={entry.id} data-component-id={entry.id} className="space-y-2.5">
                            <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs">
                              <span className="font-semibold text-[#122623] tabular-nums">
                                {entry.id} · {entry.label}
                              </span>
                              <span className="text-[#166F64] font-medium">
                                {entry.folder} / {entry.echo}
                              </span>
                            </div>
                            <div className="min-w-0">
                              <Comp />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div
              className={
                activeFolder === 'cards' && activeEcho === 'all'
                  ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 items-start'
                  : activeFolder === 'ui' && activeEcho === 'all'
                  ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-start'
                  : 'space-y-10'
              }
            >
              {visibleEntries.map((entry) => {
                const Comp = COMPONENT_MAP[entry.id];
                if (!Comp) return null;
                return (
                  <div key={entry.id} data-component-id={entry.id} className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs">
                      <span className="font-semibold text-[#122623] tabular-nums">
                        {entry.id} · {entry.label}
                      </span>
                      <span className="text-[#166F64] font-medium">
                        {entry.folder} / {entry.echo}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <Comp />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
