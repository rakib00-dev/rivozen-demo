"use client";

import { ArrowUpRight, Check } from "lucide-react";
import { Reveal, RevealItem, RevealStagger } from "../reveal";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { media } from "@/lib/media";
import { allColorsArray } from "@/utils/ColorsArray";

const oneOffProjects = [
  "Website Design & Development",
  "Paid Advertising",
  "SEO Optimization",
  "Lead Generation",
  "Content & Creative",
  "AI Workflow Automation",
];

export default function OneOffProjects() {
  return (
    <section className="border-y border-border/70 px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-[0_20px_50px_-30px_rgba(14,17,22,0.12)] md:p-10 lg:p-14">
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              <Image
                src={media.bgGradient}
                alt=""
                fill
                className="object-cover opacity-35"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-transparent to-transparent" />
            </div>

            <div className="relative grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
              <div>
                <p className="text-sm font-medium tracking-wide text-primary-ink">
                  One-off projects
                </p>
                <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-5xl">
                  Not Looking for an{" "}
                  <span className="font-serif italic font-normal text-primary-ink">
                    Ongoing Plan?
                  </span>
                </h2>
                <p className="mt-4 max-w-md text-pretty leading-relaxed text-muted-foreground">
                  No problem. Rivozen also offers flexible project-based support
                  when a monthly digital service package isn’t the right fit.
                </p>
                <div className="mt-7">
                  <Button href="/book-a-call#booking" variant="btn" size="lg">
                    Discuss a project
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Button>
                </div>
              </div>

              <RevealStagger className="grid gap-3 sm:grid-cols-2">
                {oneOffProjects.map((project, i) => (
                  <RevealItem
                    key={project}
                    style={{ backgroundColor: allColorsArray[i]?.hex ?? "#f4f4f5" }}
                    className="flex items-center gap-3.5 rounded-xl border border-black/5 p-4 transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black/10 text-foreground">
                      <Check className="h-4 w-4" />
                    </div>
                    <span className="text-sm font-medium text-foreground">
                      {project}
                    </span>
                  </RevealItem>
                ))}
              </RevealStagger>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
