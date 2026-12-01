'use client';
/* Echo: Microfibre Fold — upper-right folded corner opens 1.35x on each asymmetric capability tile */
import {useState} from 'react';
import {Building2, HeartPulse, Baby, KeyRound, Maximize2} from 'lucide-react';

const SERVICES = [
  {
    id: 'office',
    title: 'Office & Commercial Cleaning',
    meta: 'Melbourne CBD · Dedicated Crew',
    detail: 'Tailored evening or early-morning routines with proactive 90-day wellbeing reviews.',
    icon: Building2,
    wide: true,
  },
  {
    id: 'medical',
    title: 'Medical & Clinic Sanitisation',
    meta: 'ISO-Compliant · Colour-Coded',
    detail: 'Clinical-grade hygiene using non-toxic botanical disinfectants and police-checked staff.',
    icon: HeartPulse,
    wide: false,
  },
  {
    id: 'childcare',
    title: 'Childcare & Early Learning',
    meta: 'Child-Safe · 90% Eucalyptus',
    detail: 'Earth-friendly sanitisation trusted by educators and parents across inner Melbourne.',
    icon: Baby,
    wide: false,
  },
  {
    id: 'lease',
    title: 'End-of-Lease & Bond Cleaning',
    meta: 'Property-Manager Verified',
    detail: 'Deep restoration cleans with steam carpet extraction and streak-free glazing.',
    icon: KeyRound,
    wide: true,
  },
];

export function Feature1() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section className="rounded-2xl bg-[#F8FBFA] p-6 md:p-10">
      {/* Echo: Microfibre Fold — folded top-right cloth corner peels gently on card hover */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#166F64]/12">
        <div>
          <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#166F64]">
            Core Capabilities
          </p>
          <h2 className="mt-2 text-2xl md:text-3xl font-semibold tracking-[-0.02em] text-[#122623]">
            Four disciplines, one consistent standard.
          </h2>
        </div>
        <span className="text-xs font-medium text-[#546E6A] inline-flex items-center gap-1.5 whitespace-nowrap">
          <Maximize2 className="h-3.5 w-3.5 text-[#166F64]" />
          <span>Plus Window & Carpet Steam Care</span>
        </span>
      </div>

      <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-5">
        {SERVICES.map((item) => {
          const Icon = item.icon;
          const isHovered = hoveredId === item.id;
          return (
            <div
              key={item.id}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              className={`relative overflow-hidden rounded-xl bg-white p-6 cursor-default ${
                item.wide ? 'md:col-span-2' : 'md:col-span-1'
              }`}
              style={{
                transform: isHovered ? 'translateY(-2px)' : 'translateY(0px)',
                boxShadow: isHovered
                  ? '0 12px 26px rgba(22, 111, 100, 0.09)'
                  : '0 1px 3px rgba(18, 38, 35, 0.05)',
                transition:
                  'transform 180ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 180ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 h-6 w-6 origin-top-right bg-[#E6F1EE]"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 100% 100%)',
                  transform: isHovered ? 'scale(1.35)' : 'scale(1)',
                  transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 h-6 w-6 origin-top-right bg-[#166F64]/20"
                style={{
                  clipPath: 'polygon(0 0, 0 100%, 100% 100%)',
                  transform: isHovered ? 'scale(1.35)' : 'scale(1)',
                  transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              />
              <div className="flex items-center gap-2.5 text-xs font-medium text-[#166F64]">
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.meta}</span>
              </div>
              <h3 className="mt-3 text-lg font-semibold text-[#122623]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#39524E]">{item.detail}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
