'use client';
/* Mechanism: Colour-Coded Microfibre Swatch Picker | Interaction: selected cloth corner fold opens 1.35x and displays room rule | Duration: 180ms */
import {useState} from 'react';

const CLOTHS = [
  {id: 'Red', rule: 'Washrooms & Sanitary'},
  {id: 'Blue', rule: 'Desks & Glass'},
  {id: 'Green', rule: 'Kitchens & Childcare'},
  {id: 'Gold', rule: 'Medical Suites'},
];

export function Ui13() {
  const [picked, setPicked] = useState('Blue');
  const active = CLOTHS.find((c) => c.id === picked) ?? CLOTHS[0];

  return (
    <div className="rounded-xl bg-[#F8FBFA] border border-[#166F64]/12 p-4 max-w-sm">
      {/* Mechanism: Colour-Coded Microfibre Swatch Picker | Interaction: corner fold opens on active cloth | Duration: 180ms */}
      <div className="flex flex-wrap gap-2">
        {CLOTHS.map((cloth) => {
          const isSelected = cloth.id === picked;
          return (
            <button
              key={cloth.id}
              type="button"
              onClick={() => setPicked(cloth.id)}
              className={`relative overflow-hidden rounded-lg px-3.5 py-2 text-xs font-semibold cursor-pointer ${
                isSelected ? 'bg-[#166F64] text-white' : 'bg-white text-[#122623]'
              }`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 h-3.5 w-3.5 origin-top-right bg-[#E6F1EE]"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 100% 100%)',
                  transform: isSelected ? 'scale(1.35)' : 'scale(0.8)',
                  transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              />
              <span>{cloth.id}</span>
            </button>
          );
        })}
      </div>
      <p className="mt-3 text-xs text-[#39524E]">Assigned Zone · {active.rule}</p>
    </div>
  );
}
