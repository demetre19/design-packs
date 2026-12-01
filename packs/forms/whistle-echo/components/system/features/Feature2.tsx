'use client';
/* Echo: Checklist Notch — leading registration tick pivots into an inspector check angle when each row shifts right */
import {useState} from 'react';
import {Check} from 'lucide-react';

const PILLARS = [
  {
    id: 'reliable',
    title: 'Dedicated Cleaners & Zero Ghosting',
    metric: '25% of clients switch to us over reliability',
    copy: 'The same police-checked face learns your security codes, layout, and quiet hours.',
  },
  {
    id: 'communication',
    title: 'Direct Line to Your Wellbeing Ambassador',
    metric: '30% cite poor communication elsewhere',
    copy: 'Reach Ivan or Katrina directly—no call-centre tickets or delayed handoffs.',
  },
  {
    id: 'proactive',
    title: 'Scheduled 60–90 Day Quality Audits',
    metric: '20% seek proactive upkeep',
    copy: 'We surface high-touch wear, carpet steam timing, and seasonal glass care before you ask.',
  },
];

export function Feature2() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section className="rounded-2xl bg-white border border-[#166F64]/12 p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
      {/* Echo: Checklist Notch — architectural registration mark transforms into check stroke on row hover */}
      <div className="lg:col-span-5 flex flex-col justify-between">
        <div>
          <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#166F64]">
            Why Businesses Switch
          </p>
          <h2 className="mt-3 text-2xl md:text-3xl font-semibold tracking-[-0.02em] text-[#122623]">
            Built around the three frustrations facilities managers report most.
          </h2>
        </div>
        <p className="mt-6 text-sm text-[#546E6A]">
          Every clean is logged against your site checklist and reviewed quarterly.
        </p>
      </div>

      <div className="lg:col-span-7 space-y-3">
        {PILLARS.map((pillar) => {
          const isHover = active === pillar.id;
          return (
            <div
              key={pillar.id}
              onMouseEnter={() => setActive(pillar.id)}
              onMouseLeave={() => setActive(null)}
              className="rounded-xl px-5 py-4 transition-colors duration-150 cursor-default"
              style={{
                backgroundColor: isHover ? '#E6F1EE' : '#F8FBFA',
              }}
            >
              <div
                className="flex items-start gap-4"
                style={{
                  transform: isHover ? 'translateX(5px)' : 'translateX(0px)',
                  transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <span aria-hidden="true" className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center">
                  <span
                    className="block h-2.5 w-1.5 border-b-2 border-r-2 border-[#166F64]"
                    style={{
                      transform: isHover
                        ? 'rotate(42deg) scale(1.15)'
                        : 'rotate(0deg) scale(0.95)',
                      transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  />
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-semibold text-[#122623]">{pillar.title}</h3>
                    <span className="text-xs font-medium text-[#166F64] tabular-nums">{pillar.metric}</span>
                  </div>
                  <p className="mt-1.5 text-sm text-[#39524E]">{pillar.copy}</p>
                </div>
                <Check
                  className="mt-1 h-4 w-4 text-[#166F64] shrink-0"
                  style={{
                    opacity: isHover ? 1 : 0.2,
                    transition: 'opacity 180ms ease-out',
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
