"use client";

import { Reveal, RevealStagger, RevealItem } from "./reveal";
import { Star } from "lucide-react";

const reviews = [
  {
    quote:
      "We couldn’t be happier with the results. The team understood our brief and delivered consistently high-quality work. The whole process has been smooth.",
    name: "Orlando Boquin",
    role: "Owner, Orbo Digital",
  },
  {
    quote:
      "Fast, communicative, and genuinely good designers. They are responsive, easy to work with, and deliver quality results quickly.",
    name: "Keren Fridman",
    role: "VP Marketing, Corsight",
  },
  {
    quote:
      "Great value to pay a flat monthly fee and get an entire design team, instead of hiring one designer who would cost more.",
    name: "Joe Howard",
    role: "Founder, WP Buffs",
  },
  {
    quote:
      "They’ve consistently delivered across a variety of projects, from social graphics to UI design. Communication is smooth and everything just works.",
    name: "Andrei Tiburca",
    role: "Co-Founder, Video Deck",
  },
  {
    quote:
      "Switching to the dedicated designer plan gave us a steady flow of quality designs that align perfectly with our agency’s needs.",
    name: "Jaylen Bledsoe",
    role: "CEO, The Potter’s House",
  },
  {
    quote:
      "I’ve been very happy with the additional colleagues who assist with our design projects. The experience keeps us coming back.",
    name: "Jeanette Knutti",
    role: "CEO, Moxie Marketing",
  },
];

export function ClientsReviewsCards() {
  return (
    <RevealStagger className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {reviews.map((r) => (
        <RevealItem
          key={r.name}
          className="flex flex-col rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/15 hover:shadow-[0_16px_38px_-26px_rgba(14,17,22,0.18)] md:p-7"
        >
          <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className="h-4 w-4 fill-primary-ink text-primary-ink"
                aria-hidden="true"
              />
            ))}
          </div>
          <p className="mt-5 flex-1 text-pretty text-[15px] leading-relaxed text-foreground/90">
            &ldquo;{r.quote}&rdquo;
          </p>
          <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
            <div>
              <p className="text-sm font-semibold text-foreground">{r.name}</p>
              <p className="text-xs text-muted-foreground sm:text-sm">{r.role}</p>
            </div>
          </div>
        </RevealItem>
      ))}
    </RevealStagger>
  );
}

export function Testimonials() {
  return (
    <section className="px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-sm font-medium tracking-wide text-primary-ink">
            Customer reviews
          </p>
          <h2 className="mt-3 max-w-2xl text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            Why teams choose{" "}
            <span className="font-serif italic font-normal text-primary-ink">
              Rivozen
            </span>
          </h2>
          <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            Hear from the businesses and teams we&apos;ve helped with practical
            digital solutions, clear communication, and focused execution.
          </p>
        </Reveal>
        <ClientsReviewsCards />
      </div>
    </section>
  );
}
