"use client";

import { Reveal, RevealStagger, RevealItem } from "./reveal";

const steps = [
  {
    no: "01",
    title: "Free Strategy Consultation",
    desc: "We take time to understand your business, goals, audience, and current digital presence with no obligation to move forward.",
  },
  {
    no: "02",
    title: "Custom Growth Strategy",
    desc: "We identify the right digital opportunities and channels, then build a tailored strategy around your business goals and target market.",
  },
  {
    no: "03",
    title: "Execution & Optimization",
    desc: "Our team puts the plan into action with the right mix of design, marketing, and content, while continuously testing and optimizing for better performance.",
  },
  {
    no: "04",
    title: "Measurable Results Delivered",
    desc: "We track key performance metrics and provide transparent reporting on traffic, leads, revenue, and ROI, so you always know what's working.",
  },
];

export function Process() {
  return (
    <section
      id="process"
      className="relative overflow-hidden bg-foreground px-4 py-20 text-background md:px-6 md:py-28"
    >
      <div
        aria-hidden="true"
        className="bg-subtle-grid-dark pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_50%,#000_40%,transparent_100%)]"
      />
      <div className="relative z-10 mx-auto max-w-6xl">
        <Reveal>
          <p className="text-sm font-medium tracking-wide text-primary">
            How it works
          </p>
          <h2 className="mt-3 max-w-2xl text-balance text-3xl font-semibold tracking-tight text-background sm:text-4xl md:text-5xl">
            From brief to delivery,{" "}
            <span className="font-serif italic font-normal text-background/75">
              made easy
            </span>
          </h2>
        </Reveal>

        <RevealStagger className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-background/15 bg-background/15 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <RevealItem
              key={s.no}
              className="group flex flex-col justify-between bg-foreground p-7 transition-colors duration-300 hover:bg-background/[0.045] md:p-8"
            >
              <div>
                <span className="font-mono text-sm font-medium tabular-nums text-primary">
                  {s.no}
                </span>
                <h3 className="mt-8 text-xl font-semibold tracking-tight text-background">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-background/70">
                  {s.desc}
                </p>
              </div>
              <div className="mt-8 h-[2px] w-10 rounded-full bg-background/15 transition-all duration-300 group-hover:w-16 group-hover:bg-primary" />
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
