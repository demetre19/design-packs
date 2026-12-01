'use client';
/* Echo: Checklist Notch — expandable commercial mega menu whose interactive sector rows pivot registration notch 42deg and translate 4px right */
import {useState} from 'react';
import {Building2, ChevronDown, ChevronUp, Leaf, MapPin, Phone, ShieldCheck, Trees} from 'lucide-react';
import {WHISTLE_FACTS} from '@/lib/whistle-data';

type MegaKey = 'services' | 'eco' | 'suburbs';

const SERVICE_ITEMS = [
  {
    code: '01',
    title: 'Commercial & Office Cleaning',
    detail: 'Daily & tailored routines for Melbourne CBD, Southbank, and inner-city studios.',
  },
  {
    code: '02',
    title: 'ISO Medical Clinics',
    detail: 'Four-colour gold-zone segregation with TGA-aligned surface sanitisation.',
  },
  {
    code: '03',
    title: 'Childcare & Early Learning',
    detail: 'Non-caustic plant-derived cleaning safe for cots, nap mats, and timber toys.',
  },
  {
    code: '04',
    title: 'End-of-Lease, Glass & Carpet Steam',
    detail: '000 PPM pure-water glazing and thermal extraction with bond-return checklists.',
  },
];

const ECO_ITEMS = [
  {code: '90%', title: 'Australian Eucalyptus Cineole', detail: 'Lifts desk biofilm cleanly without synthetic VOC lingering.'},
  {code: '1:40', title: 'Olive-Base Castile Surfactant', detail: 'pH-balanced kitchenette care safe on oak, stone, and terrazzo.'},
  {code: '000', title: 'De-Ionised Glazing Water', detail: 'Mineral-free partition rinsing across sunlit boardrooms.'},
  {code: '1:1', title: 'Tree-Nation Visit Pledge', detail: '18,200+ trees funded across 12.95 ha in 11 countries.'},
];

export function Navbar4() {
  const [openMenu, setOpenMenu] = useState<MegaKey | null>('services');
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const toggleMenu = (key: MegaKey) => {
    setOpenMenu((prev) => (prev === key ? null : key));
  };

  return (
    <header className="rounded-2xl bg-white border border-[#166F64]/15 overflow-hidden">
      {/* Echo: Checklist Notch — interactive sector rows inside mega drawer pivot registration tick 42deg */}
      <div className="px-6 py-4 flex flex-wrap items-center justify-between gap-4 border-b border-[#166F64]/10">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#166F64] text-white shrink-0">
            <Leaf className="h-4 w-4" />
          </span>
          <div>
            <a href="#top" className="text-base font-semibold tracking-tight text-[#122623]">
              {WHISTLE_FACTS.brandName}
            </a>
            <p className="text-[11px] text-[#546E6A]">Mega Menu 01 · Sector &amp; Zone Drawer</p>
          </div>
        </div>

        <nav aria-label="Mega menu navigation 4" className="flex flex-wrap items-center gap-2">
          {(
            [
              {id: 'services', label: 'Services & Sectors'},
              {id: 'eco', label: 'Eco Formulations'},
              {id: 'suburbs', label: 'Melbourne Suburbs'},
            ] as const
          ).map((tab) => {
            const isOpen = openMenu === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleMenu(tab.id)}
                className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer"
                style={{
                  backgroundColor: isOpen ? '#E6F1EE' : '#F8FBFA',
                  color: isOpen ? '#166F64' : '#122623',
                }}
              >
                <span>{tab.label}</span>
                {isOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={`tel:${WHISTLE_FACTS.phonePrimary.replace(/[^0-9]/g, '')}`}
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-[#166F64] tabular-nums"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>{WHISTLE_FACTS.phonePrimary}</span>
          </a>
          <a
            href="#quote"
            className="rounded-lg bg-[#166F64] px-4 py-2 text-xs font-semibold text-white hover:bg-[#125A51] transition-colors whitespace-nowrap"
          >
            24h Quote
          </a>
        </div>
      </div>

      {openMenu === 'services' && (
        <div className="bg-[#F8FBFA] p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#166F64] mb-3">
              Workplace &amp; Facility Care
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SERVICE_ITEMS.map((item) => {
                const isHover = hoveredItem === item.code;
                return (
                  <a
                    key={item.code}
                    href={`#service-${item.code}`}
                    onMouseEnter={() => setHoveredItem(item.code)}
                    onMouseLeave={() => setHoveredItem(null)}
                    className="rounded-xl bg-white border border-[#166F64]/10 p-4 block"
                  >
                    <div
                      className="flex items-center gap-2.5"
                      style={{
                        transform: isHover ? 'translateX(4px)' : 'translateX(0px)',
                        transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                      }}
                    >
                      <span
                        aria-hidden="true"
                        className="block h-2.5 w-1.5 border-b-2 border-r-2 border-[#166F64] shrink-0"
                        style={{
                          transform: isHover ? 'rotate(42deg)' : 'rotate(0deg)',
                          transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                        }}
                      />
                      <span className="text-xs font-semibold text-[#122623]">{item.title}</span>
                    </div>
                    <p className="mt-1.5 pl-4 text-xs leading-relaxed text-[#546E6A]">{item.detail}</p>
                  </a>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <div className="rounded-xl bg-white border border-[#166F64]/12 p-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#166F64]">
                <ShieldCheck className="h-4 w-4" />
                <span>Four-Colour Microfibre Zones</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#39524E]">
                Red (Restrooms) · Blue (Desks &amp; Glazing) · Green (Kitchenettes &amp; Cots) · Gold (Clinical Suites). Thermal laundered nightly at Truganina.
              </p>
            </div>
            <div className="rounded-xl bg-[#E6F1EE] p-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#122623]">Wellbeing Ambassador Audits</p>
                <p className="mt-1 text-xs leading-relaxed text-[#39524E]">
                  Ivan &amp; Katrina inspect every site every 60–90 days. Zero lock-in contracts.
                </p>
              </div>
              <Building2 className="h-5 w-5 text-[#166F64] shrink-0" />
            </div>
          </div>
        </div>
      )}

      {openMenu === 'eco' && (
        <div className="bg-[#F8FBFA] p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {ECO_ITEMS.map((item) => {
            const isHover = hoveredItem === item.code;
            return (
              <div
                key={item.code}
                onMouseEnter={() => setHoveredItem(item.code)}
                onMouseLeave={() => setHoveredItem(null)}
                className="rounded-xl bg-white border border-[#166F64]/12 p-5 cursor-default"
              >
                <div
                  className="flex items-center justify-between gap-2"
                  style={{
                    transform: isHover ? 'translateX(4px)' : 'translateX(0px)',
                    transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="block h-2.5 w-1.5 border-b-2 border-r-2 border-[#166F64] shrink-0"
                      style={{
                        transform: isHover ? 'rotate(42deg)' : 'rotate(0deg)',
                        transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                      }}
                    />
                    <span className="text-sm font-semibold text-[#166F64] tabular-nums">{item.code}</span>
                  </div>
                  <Trees className="h-4 w-4 text-[#166F64]" />
                </div>
                <p className="mt-3 text-xs font-semibold text-[#122623]">{item.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#546E6A]">{item.detail}</p>
              </div>
            );
          })}
        </div>
      )}

      {openMenu === 'suburbs' && (
        <div className="bg-[#F8FBFA] p-6 md:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="lg:w-1/3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[#166F64]">
              <MapPin className="h-3.5 w-3.5" />
              <span>Melbourne Coverage Dispatch</span>
            </div>
            <p className="mt-2 text-sm text-[#122623]">
              Headquartered in {WHISTLE_FACTS.hq} with South Melbourne ambassador dispatch across 12 core hubs.
            </p>
          </div>
          <div className="lg:w-2/3 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
            {WHISTLE_FACTS.suburbs.map((suburb) => {
              const isHover = hoveredItem === suburb;
              return (
                <a
                  key={suburb}
                  href={`#suburb-${suburb.toLowerCase().replace(/\s+/g, '-')}`}
                  onMouseEnter={() => setHoveredItem(suburb)}
                  onMouseLeave={() => setHoveredItem(null)}
                  className="rounded-lg bg-white border border-[#166F64]/12 px-3 py-2.5 flex items-center gap-2 text-xs font-medium text-[#122623]"
                >
                  <span
                    aria-hidden="true"
                    className="block h-2 w-1 border-b-2 border-r-2 border-[#166F64] shrink-0"
                    style={{
                      transform: isHover ? 'rotate(42deg)' : 'rotate(0deg)',
                      transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  />
                  <span className="truncate">{suburb}</span>
                </a>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
