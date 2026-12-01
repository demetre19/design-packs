'use client';
/* Echo: Parting Horizon — twin lower rules widen cleanly under each workspace atmosphere plate */
import {useState} from 'react';

const SCENES = [
  {room: 'Boardroom & Reception', tone: '#E6F1EE', note: 'Dust-free timber tables, streak-free glass doors, fresh eucalyptus air.'},
  {room: 'Clinical Treatment Suite', tone: '#F8FBFA', note: 'ISO-compliant surfaces, sealed sharps zones, colour-coded separation.'},
  {room: 'Early Learning Playroom', tone: '#E6F1EE', note: 'Non-toxic botanical sanitisation safe for floor-level play.'},
];

export function Gallery3() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="rounded-2xl bg-[#F8FBFA] p-8">
      {/* Echo: Parting Horizon — workspace triptych plates part their lower threshold rule on hover */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {SCENES.map((s) => {
          const isHover = hovered === s.room;
          return (
            <div
              key={s.room}
              onMouseEnter={() => setHovered(s.room)}
              onMouseLeave={() => setHovered(null)}
              className="rounded-xl bg-white p-6"
            >
              <div className="h-28 rounded-lg border border-[#166F64]/10" style={{backgroundColor: s.tone}} />
              <h3 className="mt-4 text-sm font-semibold text-[#122623]">{s.room}</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#39524E]">{s.note}</p>
              <div aria-hidden="true" className="mt-4 flex items-center gap-3 overflow-hidden">
                <span
                  className="h-[1px] flex-1 bg-[#166F64]"
                  style={{
                    opacity: isHover ? 0.85 : 0.2,
                    transform: isHover ? 'translateX(-8px)' : 'translateX(0px)',
                    transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
                  }}
                />
                <span
                  className="h-[1px] flex-1 bg-[#166F64]"
                  style={{
                    opacity: isHover ? 0.85 : 0.2,
                    transform: isHover ? 'translateX(8px)' : 'translateX(0px)',
                    transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1), opacity 200ms ease-out',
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
