'use client';
/* Artifact: The Tree-Nation Planting Dispatch | Echo: Sapling Ring | Interactions: dispatch milestone rows rotate open growth-ring markers on hover */
import {useState} from 'react';
import {WHISTLE_FACTS} from '@/lib/whistle-data';

const BATCHES = [
  {parcel: 'TN-2026-AU · Queensland Native Corridor', trees: '6,420 Trees', status: 'Verified'},
  {parcel: 'TN-2025-ID · Coastal Mangrove Belt', trees: '7,180 Trees', status: 'Verified'},
  {parcel: 'TN-2024-TZ · Agroforestry Watershed', trees: '4,600 Trees', status: 'Verified'},
];

export function Content5() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="rounded-2xl bg-white border border-[#166F64]/12 p-8 md:p-10 flex flex-col lg:flex-row gap-8">
      {/* Artifact: The Tree-Nation Planting Dispatch | Echo: Sapling Ring */}
      <div className="flex-[1] flex flex-col justify-between">
        <div>
          <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#166F64]">
            The Tree-Nation Planting Dispatch
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-[#122623] tabular-nums">
            {WHISTLE_FACTS.treesPlanted} Trees
          </h2>
          <p className="mt-2 text-sm text-[#39524E] leading-relaxed">
            Spanning {WHISTLE_FACTS.hectaresReforested} across {WHISTLE_FACTS.countriesImpacted} countries—funded automatically on every single cleaning visit.
          </p>
        </div>
        <p className="mt-6 text-xs font-medium text-[#546E6A]">1 Cleaning Visit = 1 Sapling Verified</p>
      </div>

      <div className="flex-[1.5] space-y-3">
        {BATCHES.map((b) => {
          const isHover = hovered === b.parcel;
          return (
            <div
              key={b.parcel}
              onMouseEnter={() => setHovered(b.parcel)}
              onMouseLeave={() => setHovered(null)}
              className="rounded-xl bg-[#F8FBFA] px-5 py-4 flex items-center justify-between gap-4 cursor-default"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span aria-hidden="true" className="relative flex h-6 w-6 shrink-0 items-center justify-center">
                  <span
                    className="absolute inset-0 rounded-full border-2 border-[#166F64] border-t-transparent"
                    style={{
                      transform: isHover ? 'rotate(60deg)' : 'rotate(-15deg)',
                      transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#166F64]" />
                </span>
                <span className="text-sm font-semibold text-[#122623] truncate">{b.parcel}</span>
              </div>
              <span className="text-xs font-semibold text-[#166F64] tabular-nums whitespace-nowrap">{b.trees}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
