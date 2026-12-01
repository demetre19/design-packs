'use client';
/* Echo: Eucalyptus Vapor — interactive botanical layer selector framed by curved open brackets */
import {useState} from 'react';
import {Droplets} from 'lucide-react';

const LAYERS = [
  {id: 'oil', label: '90% Eucalyptus Oil', note: 'Natural antimicrobial solvency without harsh chlorine fumes.'},
  {id: 'bags', label: 'Biodegradable Liners', note: 'Compostable bin liners across kitchenettes and washrooms.'},
  {id: 'cloths', label: 'Colour-Coded Microfibre', note: 'Strict separation between washrooms, desks, and clinic zones.'},
];

export function Feature5() {
  const [selected, setSelected] = useState('oil');
  const activeLayer = LAYERS.find((l) => l.id === selected) ?? LAYERS[0];

  return (
    <section className="rounded-2xl bg-[#E6F1EE] p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      {/* Echo: Eucalyptus Vapor — active formulation selector framed by curved open brackets */}
      <div className="lg:col-span-6 space-y-3">
        <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#166F64]">
          Annotated Kit Specification
        </p>
        <h2 className="text-2xl md:text-3xl font-semibold tracking-[-0.02em] text-[#122623]">
          Inside every Whistle Clean trolley.
        </h2>
        <div className="pt-3 flex flex-wrap gap-3">
          {LAYERS.map((layer) => {
            const isSelected = layer.id === selected;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => setSelected(layer.id)}
                className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-[#122623] cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="h-7 w-2 rounded-l-full border-l-2 border-[#166F64]"
                  style={{
                    opacity: isSelected ? 1 : 0.25,
                    transform: isSelected ? 'translateX(-3px)' : 'translateX(0px)',
                    transition: 'transform 200ms ease-out, opacity 200ms ease-out',
                  }}
                />
                <span className="px-2 whitespace-nowrap">{layer.label}</span>
                <span
                  aria-hidden="true"
                  className="h-7 w-2 rounded-r-full border-r-2 border-[#166F64]"
                  style={{
                    opacity: isSelected ? 1 : 0.25,
                    transform: isSelected ? 'translateX(3px)' : 'translateX(0px)',
                    transition: 'transform 200ms ease-out, opacity 200ms ease-out',
                  }}
                />
              </button>
            );
          })}
        </div>
      </div>

      <div className="lg:col-span-6 rounded-xl bg-white p-7">
        <div className="flex items-center gap-2.5 text-xs font-semibold text-[#166F64]">
          <Droplets className="h-4 w-4" />
          <span>Active Specification</span>
        </div>
        <h3 className="mt-3 text-xl font-semibold text-[#122623]">{activeLayer.label}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#39524E]">{activeLayer.note}</p>
      </div>
    </section>
  );
}
