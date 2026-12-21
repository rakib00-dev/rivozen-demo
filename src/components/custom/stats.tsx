"use client";

import { Reveal } from "./reveal";

const stats = [
  { value: "150+", label: "Projects Delivered" },
  { value: "80+", label: "Businesses Supported" },
  { value: "300+", label: "Campaigns Launched" },
  { value: "5y+", label: "Years of Experience" },
];

export function Stats() {
  return (
    <section className="px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 divide-y divide-border rounded-3xl border border-border bg-card sm:divide-y-0 md:grid-cols-4 md:divide-x">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 0.06}
              className="flex flex-col items-center justify-center px-6 py-8 text-center md:py-11"
            >
              <p className="tabular-nums text-4xl font-semibold tracking-tight text-foreground md:text-5xl lg:text-6xl">
                {s.value}
              </p>
              <p className="mt-2.5 text-sm font-medium text-muted-foreground md:text-base">
                {s.label}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
