'use client';
/* Artifact: The Five Core Values Pledge | Echo: Eucalyptus Vapor | Interactions: value tabs expand curved flank brackets and update active ethos note */
import {useState} from 'react';
import {WHISTLE_FACTS} from '@/lib/whistle-data';

export function Content13() {
  const [selected, setSelected] = useState<string>(WHISTLE_FACTS.values[0].name);
  const current = WHISTLE_FACTS.values.find((v) => v.name === selected) ?? WHISTLE_FACTS.values[0];

  return (
    <section className="rounded-2xl bg-white border border-[#166F64]/12 p-8 md:p-12">
      {/* Artifact: The Five Core Values Pledge | Echo: Eucalyptus Vapor */}
      <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#166F64]">
        The Five Core Values Pledge
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        {WHISTLE_FACTS.values.map((val) => {
          const active = val.name === selected;
          return (
            <button
              key={val.name}
              type="button"
              onClick={() => setSelected(val.name)}
              className="inline-flex items-center px-4 py-2 text-lg md:text-xl font-semibold text-[#122623] cursor-pointer"
            >
              <span
                aria-hidden="true"
                className="h-7 w-2 rounded-l-full border-l-2 border-[#166F64]"
                style={{
                  opacity: active ? 1 : 0.2,
                  transform: active ? 'translateX(-4px)' : 'translateX(0px)',
                  transition: 'transform 200ms ease-out, opacity 200ms ease-out',
                }}
              />
              <span className="px-2.5">{val.name}</span>
              <span
                aria-hidden="true"
                className="h-7 w-2 rounded-r-full border-r-2 border-[#166F64]"
                style={{
                  opacity: active ? 1 : 0.2,
                  transform: active ? 'translateX(4px)' : 'translateX(0px)',
                  transition: 'transform 200ms ease-out, opacity 200ms ease-out',
                }}
              />
            </button>
          );
        })}
      </div>

      <p className="mt-7 max-w-2xl text-base leading-relaxed text-[#39524E]">
        {current.detail}
      </p>
    </section>
  );
}
