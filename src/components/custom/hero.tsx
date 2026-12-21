"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { media } from "@/lib/media";

export const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const showcaseRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: showcaseRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [-18, 22]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.04, 1.0, 1.03]);

  return (
    <section
      id="top"
      className="relative overflow-hidden px-4 pb-16 pt-28 sm:pt-32 md:px-6 md:pb-24 md:pt-36"
    >
      {/* Ambient subtle gradient & architectural grid */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <Image src={media.bgGradient} alt="" fill priority className="object-cover object-top opacity-80" />
        <div className="bg-subtle-grid absolute inset-0 [mask-image:radial-gradient(ellipse_80%_65%_at_50%_0%,#000_55%,transparent_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Rating line */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}
          className="inline-flex items-center gap-2.5 text-xs font-medium text-muted-foreground sm:text-sm"
        >
          <span className="flex items-center gap-0.5" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className="h-3.5 w-3.5 fill-primary-ink text-primary-ink"
              />
            ))}
          </span>
          <span>Rated 4.9/5 by 2,000+ teams</span>
        </motion.div>

        {/* Subheadline */}
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease, delay: 0.08 }}
          className="mt-5 max-w-4xl text-balance text-xl font-light leading-[1.25] tracking-tight text-foreground/85 sm:text-2xl md:text-3xl"
        >
          Growth Solutions Without{" "}
          <span className="inline-block font-serif text-[1.16em] italic font-normal text-primary-ink">
            the headaches.
          </span>
        </motion.h2>

        {/* Primary Hero Headline */}
        <h1 className="mt-2.5 max-w-4xl text-balance text-[clamp(2.25rem,5vw,4.1rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-foreground">
          {[
            "Digital Service Agency",
            "for Ecommerce Brands",
            "& Local Businesses",
          ].map((line, i) => (
            <motion.span
              key={line}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease, delay: 0.14 + i * 0.09 }}
              className="mr-3 inline-block"
            >
              {line}
            </motion.span>
          ))}
        </h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease, delay: 0.36 }}
          className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg"
        >
          Build a stronger online presence, reach the right customers, and turn
          your digital efforts into real, measurable growth. At Rivozen, we
          combine strategy, creativity, and performance-driven execution to help
          businesses grow with confidence.
        </motion.p>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease, delay: 0.44 }}
          className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <Link
            href="/book-a-call"
            className="group inline-flex h-12 items-center justify-center gap-1.5 rounded-xl bg-primary px-7 text-base font-medium whitespace-nowrap text-primary-foreground shadow-[0_10px_28px_-10px_rgba(110,200,20,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-95 active:translate-y-0"
          >
            Get a Free Consultation
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <Link
            href="#work"
            className="inline-flex h-12 items-center justify-center rounded-xl border border-border bg-card px-7 text-base font-medium whitespace-nowrap text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground/25 hover:bg-secondary/60"
          >
            See our work
          </Link>
        </motion.div>
      </div>

      {/* Hero Visual Showcase with smooth scroll parallax */}
      <div ref={showcaseRef} className="relative z-10 mx-auto mt-14 max-w-6xl md:mt-16">
        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease, delay: 0.48 }}
          className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-border bg-card shadow-[0_32px_70px_-30px_rgba(14,17,22,0.2)] sm:aspect-[16/8.2] sm:rounded-3xl"
        >
          <motion.div style={{ y: imageY, scale: imageScale }} className="absolute inset-0">
            <Image
              src={media.heroShowcase}
              alt="A collage of design work including app UI, branding and illustration"
              fill
              priority
              className="object-cover"
            />
          </motion.div>
          <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-black/5 sm:rounded-3xl" />
        </motion.div>
      </div>
    </section>
  );
}
