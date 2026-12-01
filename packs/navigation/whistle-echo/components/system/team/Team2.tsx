'use client';
/* Echo: Microfibre Fold — upper-right folded corner opens 1.35x on each police-checked crew card */
import {useState} from 'react';
import {ShieldCheck} from 'lucide-react';

const CREWS = [
  {title: 'CBD & Southbank Morning Crew', spec: 'Police-Checked · Dedicated Keyholders'},
  {title: 'Medical & Childcare Specialists', spec: 'ISO & Working With Children Verified'},
];

export function Team2() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="rounded-2xl bg-[#F8FBFA] p-8">
      {/* Echo: Microfibre Fold — folded top-right cloth corner marks verified team cards */}
      <h2 className="text-xl font-semibold text-[#122623]">Empowered, Police-Checked Cleaners</h2>
      <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
        {CREWS.map((c) => {
          const isHover = hovered === c.title;
          return (
            <div
              key={c.title}
              onMouseEnter={() => setHovered(c.title)}
              onMouseLeave={() => setHovered(null)}
              className="relative overflow-hidden rounded-xl bg-white p-6"
              style={{
                transform: isHover ? 'translateY(-2px)' : 'translateY(0px)',
                transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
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
              <div className="flex items-center gap-2 text-xs font-semibold text-[#166F64]">
                <ShieldCheck className="h-4 w-4" />
                <span>{c.spec}</span>
              </div>
              <h3 className="mt-2.5 text-base font-semibold text-[#122623]">{c.title}</h3>
            </div>
          );
        })}
      </div>
    </section>
  );
}
