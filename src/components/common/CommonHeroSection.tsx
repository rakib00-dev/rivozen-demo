"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { media } from "@/lib/media";
import { Button } from "../ui/button";

export const ease = [0.22, 1, 0.36, 1] as const;

interface CommonHeroSectionProps {
  smallHeading: string;
  bigHeading: string[];
  bigHeadingItalic: string;
  paragraph: string;
  primaryBtn: string;
  primaryBtnLink: string;
  secondaryBtn?: string;
  secondaryBtnLink?: string;
  Children?: React.ReactNode;
}

export default function CommonHeroSection({
  smallHeading = "Get in touch",
  bigHeading = ["Have a", "project"],
  bigHeadingItalic = "in mind?",
  paragraph = "Tell us a little about what you're building, what you need, and where you want to go. We'll take it from there.",
  primaryBtn = "Start a conversation",
  primaryBtnLink = "/contact",
  secondaryBtn = "Book A Call",
  secondaryBtnLink = "/book-a-call",
  Children,
}: CommonHeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden px-4 pb-16 pt-32 sm:pt-36 md:px-6 md:pb-24 md:pt-40"
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <Image alt="" src={media.bgGradient} fill priority className="object-cover object-top opacity-75" />
        <div className="bg-subtle-grid absolute inset-0 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,#000_50%,transparent_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease }}
          className="text-sm font-medium tracking-wide text-primary-ink"
        >
          {smallHeading}
        </motion.p>

        <h1 className="mt-4 max-w-4xl text-balance text-[clamp(2.25rem,4.8vw,3.9rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-foreground">
          {bigHeading.map((word, i) => (
            <motion.span
              key={`${word}-${i}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease, delay: 0.06 + i * 0.06 }}
              className="mr-3 inline-block"
            >
              {word}
            </motion.span>
          ))}{" "}
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              ease,
              delay: 0.08 + bigHeading.length * 0.06,
            }}
            className="inline-block font-serif text-[1.08em] italic font-normal text-primary-ink"
          >
            {bigHeadingItalic}
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease, delay: 0.24 }}
          className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg"
        >
          {paragraph}
        </motion.p>

        {Children && <div className="mt-6">{Children}</div>}

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease, delay: 0.32 }}
          className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <Button href={primaryBtnLink} variant="btn" size="lg">
            {primaryBtn}
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Button>
          {secondaryBtn && secondaryBtnLink && (
            <Button href={secondaryBtnLink} variant="outline" size="lg">
              {secondaryBtn}
            </Button>
          )}
        </motion.div>
      </div>
    </section>
  );
}
