'use client';
/* Echo: Microfibre Fold — upper-right compliance corner peels open 1.35x while hovering the audit form panel */
import {useState} from 'react';

export function Form3() {
  const [hovered, setHovered] = useState(false);
  const [facilityType, setFacilityType] = useState('Medical Clinic');
  const [notes, setNotes] = useState('');
  const [done, setDone] = useState(false);

  return (
    <section
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative overflow-hidden rounded-2xl bg-white border border-[#166F64]/12 p-8"
    >
      {/* Echo: Microfibre Fold — folded top-right corner expands gently while completing compliance brief */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-8 w-8 origin-top-right bg-[#E6F1EE]"
        style={{
          clipPath: 'polygon(0 0, 100% 0, 100% 100%)',
          transform: hovered ? 'scale(1.35)' : 'scale(1)',
          transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-8 w-8 origin-top-right bg-[#166F64]/20"
        style={{
          clipPath: 'polygon(0 0, 0 100%, 100% 100%)',
          transform: hovered ? 'scale(1.35)' : 'scale(1)',
          transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      />

      <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#166F64]">ISO & Early Learning Audit</p>
      <h2 className="mt-2 text-xl font-semibold text-[#122623]">Specialist Facility Hygiene Brief</h2>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setDone(true);
        }}
        className="mt-5 space-y-4"
      >
        <div className="flex flex-wrap gap-2">
          {['Medical Clinic', 'Childcare Centre', 'Dental Practice'].map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setFacilityType(type)}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold cursor-pointer transition-colors ${
                facilityType === type ? 'bg-[#166F64] text-white' : 'bg-[#F8FBFA] text-[#122623]'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
        <textarea
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Specify clinical rooms, cot sanitisation, or after-hours keyholder access..."
          className="w-full rounded-xl bg-[#F8FBFA] border border-[#166F64]/15 p-3.5 text-sm text-[#122623]"
        />
        <button
          type="submit"
          className="rounded-xl bg-[#166F64] px-5 py-2.5 text-xs font-semibold text-white cursor-pointer"
        >
          {done ? `Audit Brief Logged (${facilityType})` : `Request ${facilityType} Audit`}
        </button>
      </form>
    </section>
  );
}
