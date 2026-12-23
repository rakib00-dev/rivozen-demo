"use client";

import React from "react";
import { Reveal } from "../custom/reveal";
import Image from "next/image";
import { media } from "@/lib/media";

interface TwoSideCommonSectionProps {
  smallHeading?: string;
  bigHeading?: string;
  bigHeadingItalic?: string;
  paragraph?: string;
  primaryBtn?: string;
  primaryBtnLink?: string;
  secondaryBtn?: string;
  secondaryBtnLink?: string;
  Children?: React.ReactNode;
  imgSrc?: any;
  imgSrcStatus?: Boolean;
  ChildrenLeft?: React.ReactNode;
}

export default function TwoSideCommonSection({
  smallHeading = "Your Digital Storefront",
  bigHeading = "Make your first impression count, on every",
  bigHeadingItalic = "every screen",
  paragraph = "Tell us a little about what you're building, what you need, and where you want to go.",
  Children,
  imgSrc,
  imgSrcStatus = true,
  ChildrenLeft,
}: TwoSideCommonSectionProps) {
  return (
    <section className="px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              {ChildrenLeft ?? (
                <>
                  <p className="text-sm font-medium tracking-wide text-primary-ink">
                    {smallHeading}
                  </p>
                  <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-5xl">
                    {bigHeading}{" "}
                    <span className="font-serif italic font-normal text-primary-ink">
                      {bigHeadingItalic}
                    </span>
                  </h2>
                  <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
                    {paragraph}
                  </p>
                </>
              )}
            </div>
            <div>
              {Children ?? (
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border bg-card shadow-[0_24px_50px_-28px_rgba(14,17,22,0.2)]">
                  <Image
                    src={imgSrcStatus ? imgSrc : ""}
                    alt="RivoZen work showcase"
                    fill
                    className="object-cover"
                  />
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
