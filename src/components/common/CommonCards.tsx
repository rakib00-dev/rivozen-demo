"use client";

import React from "react";
import {
  Target,
  Zap,
  Users,
  Sparkles,
  MessageCircle,
  Check,
} from "lucide-react";
import { RevealItem } from "../custom/reveal";
import { allColorsArray } from "@/utils/ColorsArray";

interface CommonCardObj {
  number: string;
  icon: React.ElementType;
  title: string;
  description: string;
}

const defaultCards: CommonCardObj[] = [
  {
    number: "01",
    icon: Target,
    title: "Full-Service Digital Support",
    description:
      "From web design and SEO, GEO, AEO to Meta Ads, Google Ads, and digital marketing.",
  },
  {
    number: "02",
    icon: Zap,
    title: "Unlimited Revisions",
    description:
      "Keep refining your work until it feels right and meets your goals.",
  },
  {
    number: "03",
    icon: Users,
    title: "Fast Turnaround",
    description:
      "Stay productive with focused delivery times and a streamlined workflow.",
  },
  {
    number: "04",
    icon: Sparkles,
    title: "Clear Communication",
    description:
      "Simple, direct communication without unnecessary meetings or complexity.",
  },
  {
    number: "05",
    icon: MessageCircle,
    title: "Flexible Collaboration",
    description: "Work with Rivozen as an extension of your existing team.",
  },
  {
    number: "06",
    icon: Check,
    title: "Built Around Your Goals",
    description:
      "Every deliverable stays aligned with measurable business outcomes.",
  },
];

const CommonCards = ({ cards = defaultCards }: { cards?: CommonCardObj[] }) => {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card, index) => {
        const Icon = card.icon;
        const tint = allColorsArray[index % allColorsArray.length]?.hex ?? "#f5f5f4";
        return (
          <RevealItem
            key={`${card.number}-${card.title}`}
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-foreground/20 hover:shadow-[0_18px_40px_-26px_rgba(14,17,22,0.18)] md:p-7"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <div
                  style={{ backgroundColor: tint }}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-black/5 text-foreground transition-transform duration-300 group-hover:scale-105"
                >
                  <Icon className="h-5 w-5" />
                </div>
                <span className="font-mono text-xs tabular-nums text-muted-foreground/75">
                  {card.number}
                </span>
              </div>
              <h3 className="mt-6 text-lg font-semibold tracking-tight text-foreground">
                {card.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {card.description}
              </p>
            </div>
          </RevealItem>
        );
      })}
    </div>
  );
};

export default CommonCards;
