"use client";

import { Reveal, RevealStagger, RevealItem } from "../custom/reveal";

interface ProcessItem {
  title: string;
  solution: string;
}

interface CommonProcessSectionProps {
  smallHeading?: string;
  bigHeading: string;
  bigHeadingItalic: string;
  paragraph: string;
  processList: ProcessItem[];
}

export default function CommonProcessSection({
  processList,
  smallHeading = "How we work",
  bigHeading,
  bigHeadingItalic,
  paragraph,
}: CommonProcessSectionProps) {
  return (
    <section className="border-y border-border/70 bg-muted/40 px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-sm font-medium tracking-wide text-primary-ink">
              {smallHeading}
            </p>
            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-5xl">
              {bigHeading}{" "}
              <span className="font-serif italic font-normal text-primary-ink">
                {bigHeadingItalic}
              </span>
            </h2>
            <p className="mt-4 max-w-md text-pretty leading-relaxed text-muted-foreground">
              {paragraph}
            </p>
          </Reveal>

          <RevealStagger className="grid gap-4">
            {processList.map((problem, index) => (
              <RevealItem
                key={problem.title}
                className="group rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-[0_14px_34px_-24px_rgba(14,17,22,0.16)] md:p-7"
              >
                <div className="flex items-start gap-5">
                  <span className="font-mono text-xs font-medium tabular-nums text-primary-ink pt-1">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold tracking-tight text-foreground">
                      {problem.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-[15px]">
                      {problem.solution}
                    </p>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </div>
    </section>
  );
}
