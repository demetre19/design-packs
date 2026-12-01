'use client';
/* Echo: Microfibre Fold — folded top-right corner peels open 1.35x on the hovered cleaning plan */
import {useState} from 'react';
import {Check} from 'lucide-react';

const PLANS = [
  {
    name: 'Studio & Small Office',
    cadence: '1–2 Visits / Week',
    rate: 'Custom 24h Quote',
    items: ['Dedicated police-checked cleaner', '90% eucalyptus formulas', '1 tree planted per visit'],
  },
  {
    name: 'Multi-Floor Workplace',
    cadence: '3–5 Visits / Week',
    rate: 'Custom 24h Quote',
    items: ['Colour-coded microfibre zones', '60–90 day Ambassador check-ins', 'Zero lock-in agreement'],
  },
  {
    name: 'Medical & Childcare',
    cadence: 'Daily Compliance Clean',
    rate: 'ISO-Compliant Quote',
    items: ['TGA-grade & child-safe chemistry', 'Audit-ready surface checklists', 'Biodegradable bin liners'],
  },
];

export function Pricing1() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="rounded-2xl bg-[#F8FBFA] p-6 md:p-10">
      {/* Echo: Microfibre Fold — upper-right eucalyptus fold opens on each tier card */}
      <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#122623]">
        Flexible commercial plans with zero lock-in contracts
      </h2>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
        {PLANS.map((plan) => {
          const isHover = hovered === plan.name;
          return (
            <div
              key={plan.name}
              onMouseEnter={() => setHovered(plan.name)}
              onMouseLeave={() => setHovered(null)}
              className="relative overflow-hidden rounded-xl bg-white p-6"
              style={{
                transform: isHover ? 'translateY(-2px)' : 'translateY(0px)',
                boxShadow: isHover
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
                  transform: isHover ? 'scale(1.35)' : 'scale(1)',
                  transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 h-6 w-6 origin-top-right bg-[#166F64]/20"
                style={{
                  clipPath: 'polygon(0 0, 0 100%, 100% 100%)',
                  transform: isHover ? 'scale(1.35)' : 'scale(1)',
                  transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              />
              <p className="text-xs font-semibold text-[#166F64]">{plan.cadence}</p>
              <h3 className="mt-2 text-lg font-semibold text-[#122623]">{plan.name}</h3>
              <p className="mt-1 text-sm font-medium text-[#546E6A]">{plan.rate}</p>
              <ul className="mt-5 space-y-2.5 text-sm text-[#39524E]">
                {plan.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-[#166F64] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
