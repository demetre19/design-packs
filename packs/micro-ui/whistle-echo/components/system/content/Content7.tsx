'use client';
/* Artifact: The ISO Clinical Zone Blueprint | Echo: Checklist Notch | Interactions: blueprint room stations pivot check mark and display clinical protocol */
import {useState} from 'react';

const ROOMS = [
  {id: 'reception', label: '01 · Patient Triage & Desk', spec: 'Low-odour eucalyptus wipe, EFTPOS & armrest sanitisation every visit.'},
  {id: 'consult', label: '02 · Consultation Suites', spec: 'ISO-compliant non-toxic surface pass using dedicated Gold-zone microfibre.'},
  {id: 'sterile', label: '03 · Sterilisation & Restrooms', spec: 'Hospital-grade botanical rinse with colour-coded mop separation.'},
];

export function Content7() {
  const [selected, setSelected] = useState(ROOMS[0]);

  return (
    <section className="rounded-2xl bg-white border border-[#166F64]/12 p-8 md:p-10">
      {/* Artifact: The ISO Clinical Zone Blueprint | Echo: Checklist Notch */}
      <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#166F64]">
        The ISO Clinical Zone Blueprint
      </p>
      <div className="mt-6 relative rounded-xl bg-[#F8FBFA] p-6 md:p-8 flex flex-col lg:flex-row gap-8">
        <div className="flex-1 space-y-2.5">
          {ROOMS.map((room) => {
            const active = selected.id === room.id;
            return (
              <button
                key={room.id}
                type="button"
                onClick={() => setSelected(room)}
                className="w-full rounded-xl px-4 py-3 text-left transition-colors cursor-pointer"
                style={{backgroundColor: active ? '#E6F1EE' : '#FFFFFF'}}
              >
                <div
                  className="flex items-center gap-3"
                  style={{
                    transform: active ? 'translateX(5px)' : 'translateX(0px)',
                    transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="block h-2.5 w-1.5 border-b-2 border-r-2 border-[#166F64] shrink-0"
                    style={{
                      transform: active ? 'rotate(42deg)' : 'rotate(0deg)',
                      transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  />
                  <span className="text-sm font-semibold text-[#122623]">{room.label}</span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex-1 rounded-xl bg-white p-6 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold text-[#166F64]">Active Clinical Protocol</p>
            <h3 className="mt-2 text-lg font-semibold text-[#122623]">{selected.label}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#39524E]">{selected.spec}</p>
          </div>
          <p className="mt-5 text-xs text-[#546E6A]">Police-Checked · ISO-Aligned · Melbourne Clinics</p>
        </div>
      </div>
    </section>
  );
}
