"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import bgOverlayImg from "@/public/bg_gradient.svg";
import { Reveal } from "../custom/reveal";
import { Button } from "../ui/button";

export const ease = [0.22, 1, 0.36, 1] as const;

interface CommonHeroSection {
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
  paragraph = `Tell us a little about what you&apos;re building, what you need, and where you want to go. We&apos;ll take it from there.`,
  primaryBtn = "Start a conversation",
  primaryBtnLink = "/contact",
  secondaryBtn = "Book A Call",
  secondaryBtnLink = "/book-a-call",
  Children,
}: CommonHeroSection) {
  return (
    <section
      id="top"
      className="relative overflow-hidden px-4 pt-25 pb-20 md:px-6 md:pb-28"
    >
      {/* Background */}
      <div className="pointer-events-none absolute left-0 top-0 h-full w-full">
        <Image
          alt=""
          src={bgOverlayImg}
          width={0}
          loading="eager"
          height={0}
          className="h-full w-full object-cover"
          priority
        />

        <span className="absolute left-0 top-0 h-full w-svw bg-linear-to-b from-primary/10 to-primary/5" />
      </div>

      {/* main contents */}
      <Reveal delay={1.7}>
        <div className="relative mx-auto max-w-6xl border p-5 md:px-10 md:py-10 rounded-2xl bg-white">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-4 py-1.5 text-[10px] text-muted-foreground md:text-sm"
          >
            <span className="relative grid place-items-center h-3 w-3">
              <span className="absolute h-1.5 w-1.5 rounded-full bg-primary z-5"></span>
              <span className="absolute h-3.5 w-3.5 rounded-full bg-primary z-2 greenBallAnimation"></span>
            </span>
            {smallHeading}
          </motion.div>

          <h1 className="mt-6 max-w-4xl text-balance text-2xl font-semibold leading-[0.98] tracking-tight md:text-6xl lg:text-7xl">
            {bigHeading.map((word, i) => (
              <motion.span
                key={word}
                initial={{
                  opacity: 0,
                  y: 24,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.7,
                  ease,
                  delay: 0.08 * i,
                }}
                className="mr-3 inline-block"
              >
                {word}
              </motion.span>
            ))}

            <motion.span
              initial={{
                opacity: 0,
                y: 24,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.7,
                ease,
                delay: 0.24,
              }}
              className="inline-block font-serif italic text-primary"
            >
              {bigHeadingItalic}
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              ease,
              delay: 0.32,
            }}
            className="mt-6 max-w-xl text-pretty text-xs md:text-lg leading-relaxed text-muted-foreground"
          >
            {paragraph}
          </motion.p>

          {Children && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                ease,
                delay: 0.4,
              }}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              {Children}
            </motion.div>
          )}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              ease,
              delay: 0.4,
            }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <Button
              href={primaryBtnLink}
              type="button"
              size="lg"
              variant={"btn"}
              onClick={() => {}}
              className={"w-full"}
            >
              {primaryBtn}
              <ArrowUpRight className="ml-1 h-4 w-4" />
            </Button>

            {secondaryBtn && (
              <Button
                href={secondaryBtnLink}
                type="button"
                // size="lg"
                variant="btn_outline"
                // asChild={false}
                className={"w-full"}
              >
                {secondaryBtn}
                {/* <ArrowUpRight className="ml-1 h-4 w-4" /> */}
              </Button>
            )}
          </motion.div>
        </div>
      </Reveal>
    </section>
  );
}
