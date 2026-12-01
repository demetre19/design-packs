'use client';
/* Artifact: The Morning Keyholder Handoff | Echo: Checklist Notch | Interactions: shift rows pivot registration tick and slide 5px right */
import {useState} from 'react';
import {KeyRound} from 'lucide-react';

const SHIFTS = [
  {time: '05:45', site: 'Southbank Level 14 Boardrooms', crew: 'M. Tran · Key #SB-14', status: 'Alarm cleared & glass polished'},
  {time: '06:30', site: 'Collins St Medical Suites', crew: 'R. Patel · Key #CS-08', status: 'ISO surface pass & clinical waste sealed'},
  {time: '07:15', site: 'Fitzroy Early Learning Wing', crew: 'S. Chen · Key #FZ-03', status: '90% eucalyptus mist & toy sanitisation'},
  {time: '08:00', site: 'Abbotsford Studio Atrium', crew: 'D. Kowalski · Key #AB-11', status: 'Air-dry complete before first arrival'},
];

export function Content1() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section className="rounded-2xl bg-white border border-[#166F64]/12 p-8 md:p-10 flex flex-col lg:flex-row gap-10">
      {/* Artifact: The Morning Keyholder Handoff | Echo: Checklist Notch */}
      <div className="lg:w-1/3 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.06em] uppercase text-[#166F64]">
            <KeyRound className="h-4 w-4" />
            <span>The Morning Keyholder Handoff</span>
          </div>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-[#122623]">
            Finished before your key turns the door.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#39524E]">
            Police-checked permanent cleaners carry coded site keys and complete final ventilation checks 15 minutes before staff arrive.
          </p>
        </div>
        <p className="mt-6 text-xs text-[#546E6A] tabular-nums">Ref · Shift Log WC-MEL-01</p>
      </div>

      <div className="lg:w-2/3 space-y-2.5">
        {SHIFTS.map((row) => {
          const isHover = active === row.time;
          return (
            <div
              key={row.time}
              onMouseEnter={() => setActive(row.time)}
              onMouseLeave={() => setActive(null)}
              className="rounded-xl px-5 py-3.5 transition-colors cursor-default"
              style={{backgroundColor: isHover ? '#E6F1EE' : '#F8FBFA'}}
            >
              <div
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                style={{
                  transform: isHover ? 'translateX(5px)' : 'translateX(0px)',
                  transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <div className="flex items-center gap-3.5">
                  <span
                    aria-hidden="true"
                    className="block h-2.5 w-1.5 border-b-2 border-r-2 border-[#166F64] shrink-0"
                    style={{
                      transform: isHover ? 'rotate(42deg)' : 'rotate(0deg)',
                      transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  />
                  <span className="text-xs font-semibold text-[#166F64] tabular-nums">{row.time}</span>
                  <span className="text-sm font-semibold text-[#122623]">{row.site}</span>
                </div>
                <span className="text-xs text-[#39524E]">{row.status}</span>
              </div>
              <p className="mt-1 pl-14 text-xs text-[#546E6A]">{row.crew}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
