/* Mechanism: Microfibre Margin Bead Navigation Link | Interaction: Eucalyptus Droplet settles into meniscus and label shifts 2px into eucalyptus teal | Duration: 240ms */
import React from 'react';
import { EucalyptusDroplet } from '../echo/EchoPrimitives';

const LINKS = [
  { label: 'Commercial & Office', href: '#office', active: true },
  { label: 'Medical & Clinics', href: '#medical', active: false },
  { label: 'Childcare Centres', href: '#childcare', active: false },
];

export function Ui1() {
  return (
    <nav
      aria-label="Margin bead service links"
      className="flex flex-wrap items-center gap-6 rounded-2xl border border-[#DCE5E2] bg-white px-5 py-4"
    >
      {/* Mechanism: Microfibre Margin Bead Navigation Link | Interaction: Eucalyptus bead compresses into calm meniscus | Duration: 240ms */}
      {LINKS.map((link) => (
        <a
          key={link.label}
          href={link.href}
          className="group inline-flex items-center gap-2 text-sm font-medium text-[#526460] transition-colors duration-[240ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:text-[#166F64] focus-visible:outline-2 focus-visible:outline-[#166F64]"
        >
          <EucalyptusDroplet active={link.active} />
          <span className="transition-transform duration-[240ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5">
            {link.label}
          </span>
        </a>
      ))}
    </nav>
  );
}
