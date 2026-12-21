import {
  buildFeaturedProjects,
  FeaturedProject,
  PROJECT_SLOTS,
} from "@/utils/getWorkSamples";
import { WORK_SAMPLES } from "../../WorkPage/WorkSampleComponent";
import { useState } from "react";
import { Reveal, RevealItem, RevealStagger } from "../../reveal";
import { Stats } from "../../stats";
import Button from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function ServicesSelectedWork() {
  const [projects, setProjects] = useState<FeaturedProject[]>(() =>
    buildFeaturedProjects(WORK_SAMPLES, PROJECT_SLOTS),
  );

  return (
    <section className="px-4 py-20 md:px-6 md:py-28 ">
      <div className="mx-auto max-w-6xl rounded-3xl border border-border bg-card p-6 shadow-xs sm:p-10 md:p-14">
        <Reveal className="grid w-full">
          <div className="grid place-items-center text-center">
            <p className="text-sm font-medium tracking-wide text-primary-ink">
              {`Results that speaks`}
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl w-[60%]">
              A trusted creative partner for
              <span className="font-serif italic">{"growing brands"}</span>
            </h2>
          </div>
          <div className="border-b mb-10">
            <Stats />
          </div>
        </Reveal>
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-medium tracking-wide text-primary-ink">
                Selected work
              </p>

              <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
                See the work
                <span className="font-serif italic"> in action.</span>
              </h2>
            </div>
            <Button variant={"link"} href="/work">
              See More{" "}
              <ArrowUpRight className="size-5 transition-transform group-hover:rotate-45" />
            </Button>
          </div>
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
