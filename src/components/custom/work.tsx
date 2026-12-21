"use client";

import { Reveal, RevealStagger, RevealItem } from "./reveal";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { media } from "@/lib/media";
import { WORK_SAMPLES } from "./WorkPage/WorkSampleComponent";
import { useEffect, useState } from "react";
import {
  buildFeaturedProjects,
  FeaturedProject,
  PROJECT_SLOTS,
} from "@/utils/getWorkSamples";

// const [projects, setProjects] = useState([
//   {
//     title: "Northwind",
//     category: "Brand Identity",
//     image: media.workBrand,
//     span: "lg:col-span-7",
//     sizes: "(min-width: 1024px) 58vw, 100vw",
//   },
//   {
//     title: "Flowstate",
//     category: "Web & Product",
//     image: media.workWeb,
//     span: "lg:col-span-5",
//     sizes: "(min-width: 1024px) 42vw, 100vw",
//   },
//   {
//     title: "Bloom Co.",
//     category: "Social Media",
//     image: media.workSocial,
//     span: "lg:col-span-5",
//     sizes: "(min-width: 1024px) 42vw, 100vw",
//   },
//   {
//     title: "Wander",
//     category: "Illustration",
//     image: media.workIllustration,
//     span: "lg:col-span-7",
//     sizes: "(min-width: 1024px) 58vw, 100vw",
//   },
// ]);

export function Work() {
  // const [projects, setProjects] = useState([
  //   WORK_SAMPLES.map((e) => {
  //     e.title
  //       ? "software as a service"
  //       : {
  //           title: WORK_SAMPLES.map((e) => (e.title = "software as a service")),
  //           category: WORK_SAMPLES[0].category,
  //           image: WORK_SAMPLES[0].image,
  //           span: "lg:col-span-7",
  //           sizes: "(min-width: 1024px) 58vw, 100vw",
  //         };
  //   }),

  //   {
  //     title: WORK_SAMPLES[1].title,
  //     category: WORK_SAMPLES[1].category,
  //     image: WORK_SAMPLES[1].image,
  //     span: "lg:col-span-5",
  //     sizes: "(min-width: 1024px) 42vw, 100vw",
  //   },
  //   {
  //     title: WORK_SAMPLES[2].title,
  //     category: WORK_SAMPLES[2].category,
  //     image: WORK_SAMPLES[2].image,
  //     span: "lg:col-span-5",
  //     sizes: "(min-width: 1024px) 42vw, 100vw",
  //   },
  //   {
  //     title: WORK_SAMPLES[3].title,
  //     category: WORK_SAMPLES[3].category,
  //     image: WORK_SAMPLES[3].image,
  //     span: "lg:col-span-7",
  //     sizes: "(min-width: 1024px) 58vw, 100vw",
  //   },
  // ]);

  const LAYOUT_CONFIG = [
    { span: "lg:col-span-7", sizes: "(min-width: 1024px) 58vw, 100vw" },
    { span: "lg:col-span-5", sizes: "(min-width: 1024px) 42vw, 100vw" },
    { span: "lg:col-span-5", sizes: "(min-width: 1024px) 42vw, 100vw" },
    { span: "lg:col-span-7", sizes: "(min-width: 1024px) 58vw, 100vw" },
  ];

  const [projects, setProjects] = useState<FeaturedProject[]>(() =>
    buildFeaturedProjects(WORK_SAMPLES, PROJECT_SLOTS),
  );

  console.log(projects);

  return (
    <section id="work" className="px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-sm font-medium tracking-wide text-primary-ink">
              Selected work
            </p>
            <h2 className="mt-3 max-w-2xl text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-5xl">
              Work we&apos;re{" "}
              <span className="font-serif italic font-normal text-primary-ink">
                proud of
              </span>
            </h2>
            <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
              A look at the websites, SEO projects, creative work, marketing
              campaigns, and digital solutions we&apos;ve created at Rivozen -
              each one built around a business&apos;s specific goals and
              challenges.
            </p>
          </div>
          <Link
            href="/work"
            className="group inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-5 py-2.5 text-sm font-medium whitespace-nowrap text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground/25"
          >
            View all projects
            <ArrowUpRight className="h-4 w-4 text-primary-ink transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </Reveal>

        <RevealStagger className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {projects.map((p) => (
            <RevealItem key={p.title} className={p.span}>
              <Link href="/work" className="group block h-full">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 group-hover:border-foreground/20 group-hover:shadow-[0_24px_50px_-28px_rgba(14,17,22,0.22)]">
                  {p.image && (
                    <Image
                      src={p.image}
                      alt={`${p.title}-${p.category}`}
                      fill
                      sizes={p.sizes}
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    />
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>
                <div className="mt-4 flex items-center justify-between gap-4 px-1">
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-foreground">
                      {p.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {p.category}
                    </p>
                  </div>
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-card text-foreground transition-all duration-200 group-hover:border-primary/60 group-hover:bg-primary group-hover:text-primary-foreground">
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
