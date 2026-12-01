/* Mechanism: Breath-Mark Discipline Tab Group | Interaction: 06 The Breath Mark — twin open #166F64 arcs rotate 45deg around the active tab icon | Duration: 280ms */
'use client';

import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { BreathMark } from '@/components/echo/EchoDecorators';

export function Ui9() {
  const tabs = [
    { id: 'office', label: 'Office Care', note: 'Dedicated morning or evening routines with no lock-in.' },
    { id: 'medical', label: 'Medical ISO', note: 'Clinical-grade hygiene with non-toxic botanical mists.' },
    { id: 'childcare', label: 'Childcare', note: '90% eucalyptus child-safe disinfection across play zones.' },
  ];
  const [activeId, setActiveId] = useState('office');
  const active = tabs.find((t) => t.id === activeId) ?? tabs[0];

  return (
    <div className="max-w-lg rounded-2xl bg-white border border-[#D9E6E3] p-5">
      {/* Mechanism: Breath-Mark Discipline Tab Group | Interaction: 06 The Breath Mark — twin open #166F64 arcs rotate 45deg around the active tab icon | Duration: 280ms */}
      <div role="tablist" className="flex flex-wrap gap-2">
        {tabs.map((t) => {
          const isActive = t.id === activeId;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(t.id)}
              className={`group rounded-2xl border border-[#E1ECE9] px-4 py-2 text-xs font-semibold text-[#132A26] cursor-pointer inline-flex items-center gap-2.5 transition-colors duration-[220ms] ${
                isActive ? 'bg-[#E9F3F1]' : 'bg-[#F6F9F8]'
              }`}
            >
              <BreathMark active={isActive}>
                <Sparkles className="w-3 h-3 text-[#166F64]" />
              </BreathMark>
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>
      <p className="mt-4 text-sm text-[#4B6762]">{active.note}</p>
    </div>
  );
}
