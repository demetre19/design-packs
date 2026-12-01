'use client';
/* Echo: Parting Horizon — row divider lines part cleanly on hover to spotlight each operational comparison */
import {useState} from 'react';
import {Check, Minus} from 'lucide-react';

const ROWS = [
  {criterion: 'Contract Flexibility', whistle: 'Month-to-month, zero lock-in', typical: '12–36 month rigid terms'},
  {criterion: 'Chemical Base', whistle: '90% eucalyptus biodegradable', typical: 'Synthetic ammonia & bleach'},
  {criterion: 'Accountability Cadence', whistle: '60–90 day Ambassador check-ins', typical: 'Reactive complaint tickets'},
  {criterion: 'Environmental Pledge', whistle: '1 cleaning visit = 1 tree planted', typical: 'No verified offset'},
];

export function Feature4() {
  const [hoverRow, setHoverRow] = useState<string | null>(null);

  return (
    <section className="rounded-2xl bg-white border border-[#166F64]/12 p-8 md:p-10">
      {/* Echo: Parting Horizon — comparison rows open a clean center clearing along their bottom hairline on hover */}
      <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#122623]">
        How Whistle Clean compares to conventional contractors
      </h2>

      <div className="mt-6 overflow-x-auto">
        <div className="min-w-[580px]">
          <div className="grid grid-cols-12 pb-3 text-xs font-semibold tracking-[0.06em] uppercase text-[#546E6A]">
            <div className="col-span-4">Standard</div>
            <div className="col-span-4 text-[#166F64]">Whistle Clean Australia</div>
            <div className="col-span-4">Conventional Agency</div>
          </div>

          {ROWS.map((row) => {
            const isHover = hoverRow === row.criterion;
            return (
              <div
                key={row.criterion}
                onMouseEnter={() => setHoverRow(row.criterion)}
                onMouseLeave={() => setHoverRow(null)}
                className="pt-4 pb-3"
              >
                <div className="grid grid-cols-12 items-center gap-4 text-sm">
                  <div className="col-span-4 font-semibold text-[#122623]">{row.criterion}</div>
                  <div className="col-span-4 flex items-center gap-2 font-medium text-[#166F64]">
                    <Check className="h-4 w-4 shrink-0" />
                    <span>{row.whistle}</span>
                  </div>
                  <div className="col-span-4 flex items-center gap-2 text-[#546E6A]">
                    <Minus className="h-4 w-4 shrink-0" />
                    <span>{row.typical}</span>
                  </div>
                </div>
                <div aria-hidden="true" className="mt-3 flex items-center gap-3 overflow-hidden">
                  <span
                    className="h-[1px] flex-1 bg-[#166F64]"
                    style={{
                      opacity: isHover ? 0.85 : 0.16,
                      transform: isHover ? 'translateX(-10px)' : 'translateX(0px)',
                      transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
                    }}
                  />
                  <span
                    className="h-[1px] flex-1 bg-[#166F64]"
                    style={{
                      opacity: isHover ? 0.85 : 0.16,
                      transform: isHover ? 'translateX(10px)' : 'translateX(0px)',
                      transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
