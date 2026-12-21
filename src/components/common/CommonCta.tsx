"use client";

import { ArrowUpRight } from "lucide-react";
import { Reveal } from "../custom/reveal";
import Link from "next/link";
import { allColorsArray } from "@/utils/ColorsArray";

type ColorRange = 0 | 1 | 2 | 3 | 4 | 5 | 6;

interface CommonCtaProps {
  currentColor?: ColorRange;
  bigHeading?: string;
  bigHeadingItalic?: string;
  paragraph?: string;
  primaryBtn?: string;
  primaryBtnLink?: string;
  secondaryBtn?: string;
  secondaryBtnLink?: string;
  secondaryBtnState?: boolean;
}

function CommonCta({
  currentColor = 0,
  bigHeading = "Your Growth Team",
  bigHeadingItalic = "One Call Away.",
  paragraph = "Get a free strategy consultation and discover how Rivozen's digital solutions can help your business grow - with no long-term contracts required.",
  primaryBtn = "Get a Free Consultation",
  primaryBtnLink = "/book-a-call",
  secondaryBtn = "Why Us",
  secondaryBtnLink = "/why-us",
  secondaryBtnState = true,
}: CommonCtaProps) {
  const bgHex =
    currentColor === 1
      ? "#b5f25b"
      : allColorsArray[currentColor]?.hex ?? "#efe4fb";

  return (
    <section className="px-4 py-10 md:px-6 md:py-16">
      <Reveal>
        <div
          style={{ backgroundColor: bgHex }}
          className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-black/8 px-6 py-16 text-center text-foreground md:px-12 md:py-24"
        >
          <div
            aria-hidden="true"
            className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,#000_25%,transparent_100%)]"
          />
          <div className="relative z-10">
            <h2 className="mx-auto max-w-3xl text-balance text-3xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-4xl md:text-6xl">
              {bigHeading}{" "}
              <span className="font-serif italic font-normal">
                {bigHeadingItalic}
              </span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-foreground/75 md:text-lg">
              {paragraph}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href={primaryBtnLink}
                className="group inline-flex h-12 items-center justify-center gap-1.5 rounded-xl bg-foreground px-7 text-base font-medium whitespace-nowrap text-background transition-all duration-200 hover:-translate-y-0.5 hover:bg-foreground/90"
              >
                {primaryBtn}
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              {secondaryBtnState && secondaryBtnLink && (
                <Link
                  href={secondaryBtnLink}
                  className="inline-flex h-12 items-center justify-center rounded-xl border border-black/15 bg-white/80 px-7 text-base font-medium whitespace-nowrap text-foreground backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-white"
                >
                  {secondaryBtn}
                </Link>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default CommonCta;
