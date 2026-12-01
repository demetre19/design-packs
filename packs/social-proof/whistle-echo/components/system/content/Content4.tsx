'use client';
/* Artifact: The Eucalyptus Dilution Protocol | Echo: Eucalyptus Vapor | Interactions: ratio buttons open curved brackets and reveal formulation breakdown */
import {useState} from 'react';

const MIXES = [
  {id: 'everyday', label: 'Daily Desk & Timber (1:40)', oil: '90% Botanical Base', safety: 'Zero VOC haze, safe around electronics and papers.'},
  {id: 'clinic', label: 'Medical Touchpoint (1:20)', oil: '90% Eucalyptus + Plant Surfactant', safety: 'High-contact sanitisation for waiting rooms and consultation desks.'},
  {id: 'childcare', label: 'Early Learning Floor (1:50)', oil: '90% Steam-Distilled Cineole', safety: 'Hypoallergenic, non-irritating for crawling mats and timber toys.'},
];

export function Content4() {
  const [selected, setSelected] = useState('everyday');
  const active = MIXES.find((m) => m.id === selected) ?? MIXES[0];

  return (
    <section className="rounded-2xl bg-[#E6F1EE] p-8 md:p-10">
      {/* Artifact: The Eucalyptus Dilution Protocol | Echo: Eucalyptus Vapor */}
      <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#166F64]">
        The Eucalyptus Dilution Protocol
      </p>
      <h2 className="mt-2 text-2xl font-semibold text-[#122623]">
        Measured botanical strength—never chemical guesswork.
      </h2>

      <div className="mt-6 flex flex-wrap gap-3">
        {MIXES.map((mix) => {
          const isSelected = mix.id === selected;
          return (
            <button
              key={mix.id}
              type="button"
              onClick={() => setSelected(mix.id)}
              className="inline-flex items-center px-4 py-2 text-xs font-semibold text-[#122623] cursor-pointer"
            >
              <span
                aria-hidden="true"
                className="h-6 w-2 rounded-l-full border-l-2 border-[#166F64]"
                style={{
                  opacity: isSelected ? 1 : 0.25,
                  transform: isSelected ? 'translateX(-4px)' : 'translateX(0px)',
                  transition: 'transform 200ms ease-out, opacity 200ms ease-out',
                }}
              />
              <span className="px-2.5 whitespace-nowrap">{mix.label}</span>
              <span
                aria-hidden="true"
                className="h-6 w-2 rounded-r-full border-r-2 border-[#166F64]"
                style={{
                  opacity: isSelected ? 1 : 0.25,
                  transform: isSelected ? 'translateX(4px)' : 'translateX(0px)',
                  transition: 'transform 200ms ease-out, opacity 200ms ease-out',
                }}
              />
            </button>
          );
        })}
      </div>

      <div className="mt-6 rounded-xl bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#166F64]">{active.oil}</p>
          <p className="mt-1 text-sm text-[#122623]">{active.safety}</p>
        </div>
        <span className="text-xs font-medium text-[#546E6A] whitespace-nowrap">Biodegradable · Palm-Free</span>
      </div>
    </section>
  );
}
