"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Reveal, RevealStagger } from "../custom/reveal";
import Link from "next/link";

type HeadingAlignType = "left" | "center" | "right";

const headingAlignClasses: Record<HeadingAlignType, string> = {
  left: "items-start text-left",
  center: "items-center text-center",
  right: "items-end text-right",
};

interface CommonSectionProps {
  smallHeading: string;
  bigHeading: string;
  bigHeadingItalic: string;
  HeadingAlign?: HeadingAlignType;
  paragraph?: string;
  arrow?: boolean;
  contentClass?: string;
  content: React.ReactElement;
}

const CommonSection = ({
  smallHeading = "Small Heading",
  bigHeading = "Here is your big heading",
  bigHeadingItalic = "Italic Part",
  HeadingAlign = "left",
  paragraph = "Every Rivozen plan is built around quality work, responsive collaboration, and a process that keeps your team moving.",
  contentClass,
  arrow = false,
  content,
}: CommonSectionProps) => {
  return (
    <section className="px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal
          className={`flex flex-wrap items-end justify-between gap-6 ${
            HeadingAlign === "center" ? "justify-center" : ""
          }`}
        >
          <div
            className={`flex w-full flex-col ${headingAlignClasses[HeadingAlign]}`}
          >
            <p className="text-sm font-medium tracking-wide text-primary-ink">
              {smallHeading}
            </p>
            <h2 className="mt-3 max-w-3xl text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-5xl">
              {bigHeading}{" "}
              <span className="font-serif italic font-normal text-primary-ink">
                {bigHeadingItalic}
              </span>
            </h2>
            {paragraph && (
              <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
                {paragraph}
              </p>
            )}
          </div>
          {arrow && (
            <Link
              href="/pricing"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-primary-ink"
            >
              View pricing
              <ArrowUpRight className="h-4 w-4 text-primary-ink transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          )}
        </Reveal>

        <RevealStagger className={contentClass ?? "mt-10"}>
          {content}
        </RevealStagger>
      </div>
    </section>
  );
};

export default CommonSection;
