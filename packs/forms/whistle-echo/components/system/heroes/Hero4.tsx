'use client';
/* Echo: Sapling Ring — open-arc reforestation ring rotates 60deg around its eucalyptus seed core on hover */
import {useState} from 'react';
import {Trees} from 'lucide-react';
import {WHISTLE_FACTS} from '@/lib/whistle-data';

export function Hero4() {
  const [ringHover, setRingHover] = useState(false);

  return (
    <section className="rounded-2xl bg-white border border-[#166F64]/12 p-8 md:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
      {/* Echo: Sapling Ring — interactive botanical growth-ring plate paired with reforestation telemetry */}
      <div className="lg:col-span-6">
        <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#166F64]">
          One Cleaning Visit = One Tree Planted
        </p>
        <h1 className="mt-3 text-3xl md:text-5xl font-semibold tracking-[-0.025em] leading-[1.09] text-[#122623] text-balance">
          Workplace care that leaves forests fuller than we found them.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#39524E]">
          Every routine office, medical, and childcare clean funds verified reforestation via Tree-Nation while eliminating harsh petrochemicals indoors.
        </p>
        <div className="mt-7 flex items-center gap-6 text-sm">
          <button
            type="button"
            onMouseEnter={() => setRingHover(true)}
            onMouseLeave={() => setRingHover(false)}
            onFocus={() => setRingHover(true)}
            onBlur={() => setRingHover(false)}
            className="inline-flex items-center gap-3 rounded-xl bg-[#E6F1EE] px-5 py-3 font-semibold text-[#122623] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166F64]"
          >
            <span aria-hidden="true" className="relative flex h-6 w-6 items-center justify-center">
              <span
                className="absolute inset-0 rounded-full border-2 border-[#166F64] border-t-transparent"
                style={{
                  transform: ringHover ? 'rotate(60deg)' : 'rotate(-15deg)',
                  transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              />
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#166F64]"
                style={{
                  transform: ringHover ? 'scale(1.3)' : 'scale(1)',
                  transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              />
            </span>
            <span className="whitespace-nowrap">Inspect Tree-Nation Ledger</span>
          </button>
        </div>
      </div>

      <div className="lg:col-span-6 rounded-2xl bg-[#166F64] p-8 md:p-10 text-white">
        <div className="flex items-center justify-between text-xs font-medium text-[#E6F1EE]">
          <span>Verified Eco Footprint</span>
          <Trees className="h-4 w-4" />
        </div>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-white/20 pt-6">
          <div>
            <div className="text-3xl font-semibold tabular-nums">{WHISTLE_FACTS.treesPlanted}</div>
            <div className="mt-1 text-xs text-[#E6F1EE]">Trees Planted</div>
          </div>
          <div>
            <div className="text-3xl font-semibold tabular-nums">{WHISTLE_FACTS.hectaresReforested}</div>
            <div className="mt-1 text-xs text-[#E6F1EE]">Total Reforested</div>
          </div>
          <div>
            <div className="text-3xl font-semibold tabular-nums">{WHISTLE_FACTS.countriesImpacted}</div>
            <div className="mt-1 text-xs text-[#E6F1EE]">Countries</div>
          </div>
        </div>
      </div>
    </section>
  );
}
