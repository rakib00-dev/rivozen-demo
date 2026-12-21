"use client";

import { ArrowUpRight } from "lucide-react";
import { Hero } from "@/components/custom/hero";
import { Marquee } from "@/components/custom/marquee";
import { Stats } from "@/components/custom/stats";
import { Services } from "@/components/custom/services";
import { Work } from "@/components/custom/work";
import { Process } from "@/components/custom/process";
import { Testimonials } from "@/components/custom/testimonials";
import { Pricing } from "@/components/custom/pricing";
import { FaqSection } from "@/components/custom/Faq";
import { Reveal } from "@/components/custom/reveal";
import Link from "next/link";

function InLineCta() {
  return (
    <section id="contact" className="px-4 pb-16 pt-6 md:px-6 md:pb-24">
      <Reveal>
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-primary/40 bg-primary px-6 py-16 text-center text-primary-foreground shadow-[0_30px_70px_-34px_rgba(100,190,15,0.65)] md:px-12 md:py-24">
          <div
            aria-hidden="true"
            className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_75%_70%_at_50%_50%,#000_25%,transparent_100%)]"
          />
          <div className="relative z-10">
            <h2 className="mx-auto max-w-3xl text-balance text-3xl font-semibold leading-[1.08] tracking-tight sm:text-4xl md:text-6xl">
              Your Growth Team{" "}
              <span className="font-serif italic font-normal">
                One Call Away.
              </span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-primary-foreground/80 md:text-lg">
              Get a free strategy consultation and discover how Rivozen&apos;s
              digital solutions can help your business grow - with no long-term
              contracts required.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/book-a-call"
                className="group inline-flex h-12 items-center justify-center gap-1.5 rounded-xl bg-foreground px-7 text-base font-medium whitespace-nowrap text-background transition-all duration-200 hover:-translate-y-0.5 hover:bg-foreground/90"
              >
                Get a Free Consultation
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/why-us"
                className="inline-flex h-12 items-center justify-center rounded-xl border border-foreground/15 bg-white/85 px-7 text-base font-medium whitespace-nowrap text-foreground backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-white"
              >
                Why Us
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Marquee />
      <Stats />
      <Services />
      <Work />
      <Process />
      <Testimonials />
      <Pricing />
      <FaqSection />
      <InLineCta />
    </main>
  );
}
