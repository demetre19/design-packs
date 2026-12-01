'use client';
/* Echo: Sapling Ring — step number ring rotates 60deg as each onboarding step is hovered or focused */
import {useState} from 'react';

const STEPS = [
  {step: '01', title: 'Short Site Brief', detail: 'Share your suburb, square meterage, and clinic or office hours.'},
  {step: '02', title: '10-Min Discovery Call', detail: 'Align on security protocols, natural chemical preferences, and scope.'},
  {step: '03', title: 'On-Site Walkthrough', detail: 'We inspect floors, glazing, and touchpoints alongside your facilities lead.'},
  {step: '04', title: '24-Hour Tailored Quote', detail: 'Receive a transparent, no-lock-in schedule ready to commence immediately.'},
];

export function Feature3() {
  const [hoverStep, setHoverStep] = useState<string | null>(null);

  return (
    <section className="rounded-2xl bg-[#F8FBFA] border border-[#166F64]/12 p-8 md:p-12">
      {/* Echo: Sapling Ring — open growth-ring step badges rotate smoothly when scanning each stage */}
      <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#166F64]">
        Onboarding Sequence
      </p>
      <h2 className="mt-2 text-2xl md:text-3xl font-semibold tracking-[-0.02em] text-[#122623]">
        From first enquiry to signed quote in 24 hours.
      </h2>

      <ol className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {STEPS.map((item) => {
          const isHover = hoverStep === item.step;
          return (
            <li
              key={item.step}
              onMouseEnter={() => setHoverStep(item.step)}
              onMouseLeave={() => setHoverStep(null)}
              className="rounded-xl bg-white p-6 cursor-default"
            >
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="relative flex h-8 w-8 items-center justify-center">
                  <span
                    className="absolute inset-0 rounded-full border-2 border-[#166F64] border-t-transparent"
                    style={{
                      transform: isHover ? 'rotate(60deg)' : 'rotate(-15deg)',
                      transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  />
                  <span className="text-xs font-semibold text-[#166F64] tabular-nums">{item.step}</span>
                </span>
                <h3 className="text-base font-semibold text-[#122623]">{item.title}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#39524E]">{item.detail}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
