"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "./reveal";
import { Check, ArrowUpRight } from "lucide-react";
import Link from "next/link";

const plans = [
  {
    name: "Standard",
    monthly: 2995,
    yearly: 2495,
    desc: "One request at a time. Perfect for growing teams.",
    features: [
      "One active request",
      "Avg. 2-day delivery",
      "Unlimited brands",
      "Unlimited revisions",
      "Source files included",
    ],
    featured: false,
  },
  {
    name: "Pro",
    monthly: 4995,
    yearly: 4295,
    desc: "Two requests at a time. For fast-moving teams.",
    features: [
      "Two active requests",
      "Avg. next-day delivery",
      "Dedicated designer",
      "Unlimited brands & revisions",
      "Motion & illustration",
      "Priority support",
    ],
    featured: true,
  },
  {
    name: "Custom",
    monthly: null,
    yearly: null,
    desc: "A scaled creative team built around your workflow.",
    features: [
      "Multiple active requests",
      "Dedicated design team",
      "Project manager",
      "Slack collaboration",
      "Custom onboarding",
    ],
    featured: false,
  },
];

export function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className="px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center">
          <p className="text-sm font-medium tracking-wide text-primary-ink">
            Pricing
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            One flat fee.{" "}
            <span className="font-serif italic font-normal text-primary-ink">
              No surprises.
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            Flexible, transparent pricing that reflects the scope of work your
            business actually needs with no hidden fees or long-term contracts.
          </p>

          {/* Animated Segmented Toggle */}
          <div className="mt-8 inline-flex items-center gap-1 rounded-xl border border-border bg-card p-1">
            <button
              type="button"
              onClick={() => setYearly(false)}
              className={`relative rounded-lg px-5 py-2 text-sm font-medium transition-colors ${
                !yearly
                  ? "text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {!yearly && (
                <motion.span
                  layoutId="billing-toggle-pill"
                  transition={{ type: "spring", stiffness: 450, damping: 32 }}
                  className="absolute inset-0 rounded-lg bg-primary shadow-sm"
                />
              )}
              <span className="relative z-10">Monthly</span>
            </button>
            <button
              type="button"
              onClick={() => setYearly(true)}
              className={`relative rounded-lg px-5 py-2 text-sm font-medium transition-colors ${
                yearly
                  ? "text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {yearly && (
                <motion.span
                  layoutId="billing-toggle-pill"
                  transition={{ type: "spring", stiffness: 450, damping: 32 }}
                  className="absolute inset-0 rounded-lg bg-primary shadow-sm"
                />
              )}
              <span className="relative z-10">
                Yearly{" "}
                <span
                  className={
                    yearly ? "text-primary-foreground/85" : "text-primary-ink"
                  }
                >
                  -15%
                </span>
              </span>
            </button>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <Reveal
              key={plan.name}
              delay={i * 0.08}
              className={`flex flex-col rounded-2xl border p-7 transition-all duration-300 md:p-8 ${
                plan.featured
                  ? "border-primary bg-primary text-primary-foreground shadow-[0_24px_55px_-26px_rgba(100,190,15,0.65)] lg:-translate-y-2"
                  : "border-border bg-card text-foreground hover:border-foreground/20 hover:shadow-[0_18px_40px_-26px_rgba(14,17,22,0.16)]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-semibold tracking-tight">
                  {plan.name}
                </h3>
                {plan.featured && (
                  <span className="text-xs font-semibold tracking-wide text-primary-foreground/90">
                    Most popular
                  </span>
                )}
              </div>
              <p
                className={`mt-2 text-sm leading-relaxed ${
                  plan.featured
                    ? "text-primary-foreground/80"
                    : "text-muted-foreground"
                }`}
              >
                {plan.desc}
              </p>

              <div className="mt-6 min-h-[48px]">
                {plan.monthly ? (
                  <p className="flex items-baseline gap-1.5">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={yearly ? "y" : "m"}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.18 }}
                        className="tabular-nums text-4xl font-semibold tracking-tight"
                      >
                        ${(yearly ? plan.yearly! : plan.monthly).toLocaleString()}
                      </motion.span>
                    </AnimatePresence>
                    <span
                      className={`text-sm ${
                        plan.featured
                          ? "text-primary-foreground/75"
                          : "text-muted-foreground"
                      }`}
                    >
                      /month
                    </span>
                  </p>
                ) : (
                  <p className="text-4xl font-semibold tracking-tight">
                    Let&apos;s talk
                  </p>
                )}
              </div>

              <Link
                href={plan.monthly ? "/contact" : "/book-a-call"}
                className={`mt-6 inline-flex h-11 items-center justify-center gap-1.5 rounded-xl px-6 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 ${
                  plan.featured
                    ? "bg-foreground text-background hover:bg-foreground/90"
                    : "bg-primary text-primary-foreground hover:brightness-95"
                }`}
              >
                {plan.monthly ? "Get started" : "Book a call"}
                <ArrowUpRight className="h-4 w-4" />
              </Link>

              <ul
                className={`mt-7 space-y-3 border-t pt-6 ${
                  plan.featured ? "border-primary-foreground/15" : "border-border"
                }`}
              >
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <Check
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        plan.featured
                          ? "text-primary-foreground"
                          : "text-primary-ink"
                      }`}
                    />
                    <span
                      className={
                        plan.featured ? "text-primary-foreground/90" : "text-foreground/90"
                      }
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
