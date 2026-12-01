'use client';
/* Echo: Squeegee Pass — team sign-in button passes a 14-degree daylight refraction sheen on hover */
import {useState} from 'react';
import {ShieldCheck} from 'lucide-react';

export function Auth2() {
  const [btnHover, setBtnHover] = useState(false);
  const [staffId, setStaffId] = useState('');
  const [entered, setEntered] = useState(false);

  return (
    <section className="rounded-2xl bg-[#F8FBFA] border border-[#166F64]/12 p-8 max-w-md">
      {/* Echo: Squeegee Pass — primary sign-in control glides a 14-degree specular pass */}
      <div className="flex items-center gap-2 text-xs font-semibold text-[#166F64]">
        <ShieldCheck className="h-4 w-4" />
        <span>Whistle Clean Team Hub</span>
      </div>
      <h3 className="mt-2 text-xl font-semibold text-[#122623]">Cleaner Shift & Checklist Sign-In</h3>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (staffId.trim()) setEntered(true);
        }}
        className="mt-5 space-y-4"
      >
        <input
          type="text"
          required
          aria-label="Crew Member ID"
          value={staffId}
          onChange={(e) => setStaffId(e.target.value)}
          placeholder="Truganina / CBD Crew Code"
          className="w-full rounded-xl bg-white border border-[#166F64]/18 px-3.5 py-2.5 text-sm"
        />
        <button
          type="submit"
          onMouseEnter={() => setBtnHover(true)}
          onMouseLeave={() => setBtnHover(false)}
          className="relative w-full overflow-hidden rounded-xl bg-[#166F64] py-2.5 text-sm font-semibold text-white cursor-pointer"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-white/45 to-transparent"
            style={{
              transform: btnHover ? 'translateX(260%) skewX(-14deg)' : 'translateX(-25%) skewX(-14deg)',
              opacity: btnHover ? 0.95 : 0.35,
              transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1), opacity 220ms ease-out',
            }}
          />
          <span className="relative z-10">
            {entered ? `Signed In · ${staffId}` : 'Open Shift Roster'}
          </span>
        </button>
      </form>
    </section>
  );
}
