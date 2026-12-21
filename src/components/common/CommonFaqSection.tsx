"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Reveal, RevealStagger, RevealItem } from "../custom/reveal";

export interface FAQItem {
  question: string;
  answer: string;
}

interface CommonFaqSectionProps {
  smallHeading?: string;
  bigHeading: string;
  bigHeadingItalic: string;
  paragraph: string;
  faqList: FAQItem[];
}

export default function CommonFaqSection({
  faqList,
  smallHeading = "Frequently asked questions",
  bigHeading,
  bigHeadingItalic,
  paragraph,
}: CommonFaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-4xl">
        <Reveal className="text-center">
          <p className="text-sm font-medium tracking-wide text-primary-ink">
            {smallHeading}
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            {bigHeading}{" "}
            <span className="font-serif italic font-normal text-primary-ink">
              {bigHeadingItalic}
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            {paragraph}
          </p>
        </Reveal>

        <RevealStagger className="mt-12 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
          {faqList.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <RevealItem key={`${item.question}-${i}`} y={10}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-secondary/40 md:px-7 md:py-6"
                >
                  <span className="text-base font-medium leading-snug text-foreground md:text-[17px]">
                    {item.question}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                      isOpen
                        ? "border-primary/40 bg-primary text-primary-foreground"
                        : "border-border bg-background text-muted-foreground"
                    }`}
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-sm leading-relaxed text-muted-foreground md:px-7 md:text-[15px]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </RevealItem>
            );
          })}
        </RevealStagger>
      </div>
    </section>
  );
}
