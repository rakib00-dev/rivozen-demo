"use client";

import { Reveal, RevealStagger, RevealItem } from "./reveal";
import Link from "next/link";
import {
  Palette,
  Monitor,
  PenTool,
  Share2,
  Film,
  Presentation,
  Sparkles,
  Layers,
  Server,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    icon: Monitor,
    title: "Web Design & Development",
    desc: "Landing pages, marketing sites, and product UI designed to convert.",
    href: "/services/web-design-development",
  },
  {
    icon: Presentation,
    title: "SEO",
    desc: "Search engine optimization that improves rankings, increases relevant organic traffic, and drives sustainable long-term growth.",
    href: "/services/seo",
  },
  {
    icon: Sparkles,
    title: "Paid Advertising",
    desc: `Google Ads and Meta Ads campaigns built to drive qualified traffic and leads, and increase sales and ROI.`,
    href: "/services/paid-advertising",
  },
  {
    icon: PenTool,
    title: "CRO",
    desc: "key touchpoints-designed to increase conversions and maximize the value of every visitor.",
    href: "/services",
  },
  {
    icon: Palette,
    title: "Content & Creative",
    desc: `Strategic content, engaging visuals, video editing, and creative assets designed to achive your marketing goals.`,
    href: "/services/content-creative",
  },
  {
    icon: Share2,
    title: "Email & SMS Marketing",
    desc: `Personalized and automated campaigns designed to nurture leads, build stronger customer relationships, increase retention, and drive repeat sales.`,
    href: "/services/email-sms-marketing",
  },
  {
    icon: Film,
    title: "Social Media Marketing",
    desc: `Strategic social media management and targeted campaigns designed to build your brand.`,
    href: "/services/social-media-marketing",
  },
  {
    icon: Layers,
    title: "Business Growth Strategy",
    desc: `A tailored digital marketing roadmap that aligns SEO, paid media, and content with your business goals for focused, sustainable growth.`,
    href: "/services/business-growth-strategy",
  },
  {
    icon: Server,
    title: "Workflow AI Automation",
    desc: `A powerful AI automation workflow that integrates smart agents, machine learning, and triggers with your business goals for maximum efficiency and scalable growth.`,
    href: "/services/workflow-ai-automation",
  },
];

export function Services() {
  return (
    <section id="services" className="px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-sm font-medium tracking-wide text-primary-ink">
            What we do
          </p>
          <h2 className="mt-3 max-w-2xl text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            One Agency for All Your Digital{" "}
            <span className="font-serif italic font-normal text-primary-ink">
              Growth Needs
            </span>
          </h2>
          <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            Rivozen brings essential digital services together to help
            businesses build, grow, and succeed online.{" "}
          </p>
        </Reveal>

        <RevealStagger className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, idx) => (
            <RevealItem key={s.title}>
              <Link
                href={s.href}
                className="group relative flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-6 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-foreground/20 hover:shadow-[0_18px_40px_-24px_rgba(14,17,22,0.18)] md:p-7"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-secondary text-primary-ink transition-all duration-300 group-hover:border-primary/40 group-hover:bg-primary group-hover:text-primary-foreground">
                      <s.icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs tabular-nums text-muted-foreground/70">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 text-lg font-semibold tracking-tight text-foreground">
                    {s.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {s.desc}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors group-hover:text-foreground">
                  <span>Explore service</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
