"use client";

import CommonSection from "@/components/common/CommonSection";
import TwoSideCommonSection from "@/components/common/TwoSideCommonSection";
import { Reveal, RevealItem, RevealStagger } from "@/components/custom/reveal";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  MessageCircle,
  Palette,
  RefreshCw,
  Users,
  Zap,
} from "lucide-react";
import Image from "next/image";
import CommonFaqSection from "@/components/common/CommonFaqSection";
import { allColorsArray } from "@/utils/ColorsArray";
import CommonProcessSection from "@/components/common/CommonProcessSection";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Stats } from "@/components/custom/stats";
import CommonCta from "@/components/common/CommonCta";
import CommonHeroSection from "@/components/common/CommonHeroSection";

export default function BusinessGrowthStrategy() {
  return (
    <>
      <CommonHeroSection
        smallHeading="Growth Strategy"
        bigHeading={["Ready for a Growth", "Plan That Actually Fits"]}
        bigHeadingItalic="Your Business?"
        paragraph="Tell us about your business, your goals, and what you have tried so far. RivoZen’s strategy team will review where you stand today and show you which channels to focus on first to grow. "
        primaryBtn="Book a Free Strategy Call"
        primaryBtnLink="/contact"
        secondaryBtn="Book A Call"
        secondaryBtnLink="/book-a-call"
      />

      <TwoSideCommonSection
        smallHeading="DIGITAL GROWTH STRATEGY AGENCY"
        bigHeading="Business Growth Strategy That Turns Your Marketing "
        bigHeadingItalic="Into a Clear Plan"
        paragraph="RivoZen is a digital growth strategy agency that helps ecommerce brands and local businesses decide where to invest, in what order, and how to measure it. We review your goals, numbers, and current marketing, then build a prioritized roadmap that connects SEO, paid ads, content, and email into one plan."
      />

      {/* included cards section */}
      <CommonSection
        smallHeading="What is included in strategy"
        bigHeading="Strategy Built to Do More Than "
        bigHeadingItalic="Fill a Slide Deck"
        paragraph="A business growth strategy is a clear plan that connects your goals, your numbers, and your marketing channels, so you know where to invest first and how to measure results. RivoZen builds that plan for ecommerce brands and local businesses, then helps you act on it, instead of handing over a document that sits unused."
        HeadingAlign="center"
        contentClass="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 md:gap-6"
        content={<Cards />}
      />

      {/* Selected Work */}
      <section className="px-4 py-20 md:px-6 md:py-28 ">
        <div className="mx-auto max-w-6xl rounded-3xl border border-border bg-card p-6 shadow-xs sm:p-10 md:p-14">
          <Reveal className="grid w-full">
            <div className="grid place-items-center text-center">
              <p className="text-sm font-medium tracking-wide text-primary-ink">
                {`Results that speaks`}
              </p>

              <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl w-[60%]">
                A trusted creative partner for
                <span className="font-serif italic">{"growing brands"}</span>
              </h2>
            </div>
            <div className="border-b mb-10">
              <Stats />
            </div>
          </Reveal>
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-medium tracking-wide text-primary-ink">
                  Selected work
                </p>

                <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
                  See the work
                  <span className="font-serif italic"> in action.</span>
                </h2>
              </div>
              <Button variant={"link"} href="/work">
                See More{" "}
                <ArrowUpRight className="size-5 transition-transform group-hover:rotate-45" />
              </Button>
            </div>
          </Reveal>

          <RevealStagger className="mt-10 grid gap-5 md:grid-cols-2">
            <RevealItem>
              <Link href="/work" className="group block">
                <div className="relative aspect-16/10 overflow-hidden rounded-3xl border border-border">
                  <Image
                    src="/work_brand.png"
                    alt="Northwind brand identity"
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-semibold">Northwind</h3>
                    <p className="text-sm text-muted-foreground">
                      Brand Identity
                    </p>
                  </div>

                  <ArrowUpRight className="size-5 transition-transform group-hover:rotate-45" />
                </div>
              </Link>
            </RevealItem>

            <RevealItem>
              <Link href="/work" className="group block">
                <div className="relative aspect-16/10 overflow-hidden rounded-3xl border border-border">
                  <Image
                    src="/work_web.png"
                    alt="Flowstate web design"
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-semibold">Flowstate</h3>
                    <p className="text-sm text-muted-foreground">
                      Web & Product
                    </p>
                  </div>

                  <ArrowUpRight className="size-5 transition-transform group-hover:rotate-45" />
                </div>
              </Link>
            </RevealItem>
          </RevealStagger>
        </div>
      </section>

      {/* Process Section */}
      <CommonProcessSection
        bigHeading="From Diagnosis to Roadmap, Our Strategy Process Built "
        bigHeadingItalic="to Get Used 🚚"
        paragraph="A growth strategy only works if it gets acted on. Our four-step process starts by understanding your numbers, then builds a prioritized roadmap and keeps adjusting it as results come in."
        processList={process}
      />

      {/* clients reviews */}
      <CommonSection
        smallHeading="Customers stories"
        bigHeading="What It’s Like to Plan Your Growth with "
        bigHeadingItalic="RivoZen 👇"
        paragraph="Ecommerce brands and local businesses work with RivoZen to stop guessing, focus their marketing budget, and follow a clear growth plan. Here is what the experience looks like."
        HeadingAlign="center"
        contentClass="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 md:gap-6"
        content={<ClientsReviewsCards />}
      />

      {/* faq section */}
      <CommonFaqSection
        bigHeading="Business Growth Strategy Questions, "
        bigHeadingItalic="Answered"
        paragraph="Straight answers to what business owners ask most before building a growth strategy with RivoZen."
        faqList={faqs}
      />

      {/* cta */}

      <CommonCta
        currentColor={1}
        bigHeading="Ready to Stop Guessing and "
        bigHeadingItalic="Start Growing?"
        paragraph="Book a free strategy call with RivoZen. We will look at your goals, your numbers, and your current marketing, then show you which channels to focus on first, with no long-term contract required."
        primaryBtn="Book a Free Strategy Call"
        secondaryBtn="See Our Services"
        secondaryBtnLink="/work"
      />
    </>
  );
}

const process = [
  {
    title: "Discovery & diagnosis",
    solution:
      "We learn your business model, margins, customers, and goals, then review your website, analytics, and current marketing to find what is working and what is holding growth back.",
  },
  {
    title: "Prioritization & roadmap",
    solution:
      "We rank opportunities by impact and effort, choose the right channels for your stage and budget, and build a clear roadmap with targets and timelines.",
  },
  {
    title: "Execution & alignment",
    solution:
      "We put the roadmap into action across SEO, paid ads, content, or email, or guide your team through it, so every channel works toward the same goals.",
  },
  {
    title: "Review, learn & scale",
    solution:
      "We review results on a regular schedule, compare them to your targets, and shift budget and effort toward what is working, so the plan keeps improving.",
  },
];

const faqs = [
  {
    question: "What is a business growth strategy?",
    answer: `A business growth strategy is a plan that connects your goals, your numbers, and your marketing channels, so you know where to invest and how to measure results. It covers who your best customers are, which channels to prioritize, how to split your budget, and which metrics to track. RivoZen builds this plan and can help you act on it.`,
  },
  {
    question: "How much does a growth strategy cost?",
    answer:
      "Cost depends on the size of your business, the number of channels involved, and whether the plan is one-time or ongoing. Book a free call and we will recommend the right scope after reviewing your goals.",
  },
  {
    question: "Do I need a strategy before hiring an agency for SEO or ads?",
    answer:
      "Not always, but it helps. If you already know your goals and your best channel, you can start with that service directly. If you are unsure where to invest, a strategy first prevents wasted budget on channels that do not fit your stage. We can start with either, based on where you are.",
  },
  {
    question: "How do you decide which marketing channels I should focus on?",
    answer:
      "We look at your goals, margins, customers, and budget, then rank channels by likely impact and effort. A new store with a small budget often starts with SEO foundations and email, while a business needing fast leads may start with paid ads. We then build a roadmap that adds channels in a sensible order.",
  },
  {
    question: "How long until a growth strategy shows results?",
    answer:
      "A strategy itself delivers clarity quickly, but business results come from executing it, and that takes time. Paid channels can show results within weeks, while SEO and content usually build over a few months. No honest agency can promise a fixed result in a fixed time.",
  },
  {
    question:
      "What is conversion rate optimization (CRO), and do you offer it?",
    answer:
      "Conversion rate optimization (CRO) is the process of improving your website so more visitors take action, such as buying or booking. It uses data like analytics and user behavior to test changes to pages, offers, and checkout. For website design itself, see our web design services.",
  },
  {
    question: "Which numbers and KPIs will you track?",
    answer:
      "We track the metrics tied to your goals, such as customer acquisition cost (CAC), conversion rate, revenue, and return on ad spend (ROAS), instead of only traffic or followers. We set targets at the start, share regular reports, and adjust the plan based on results.",
  },
  {
    question: "Will you execute the strategy, or just hand over a plan?",
    answer:
      "We can do either. Many clients want us to run SEO, ads, content, and email directly, while others prefer to use the roadmap with their own team, and we guide them through it. See our SEO and paid advertising services for execution.",
  },
];

export const ClientsReviewsCards = () => {
  const testimonials = [
    {
      quote:
        "Rivozen understood the direction immediately and turned it into something much stronger than we imagined.",
      name: "Sarah Mitchell",
      role: "Founder, Northwind",
    },
    {
      quote:
        "The process was clear, fast, and collaborative. Every detail felt intentional.",
      name: "Daniel Brooks",
      role: "Product Lead, Flowstate",
    },
    {
      quote:
        "We finally have a visual identity that feels consistent across everything we do.",
      name: "Maya Chen",
      role: "Creative Director, Bloom Co.",
    },
  ];

  return (
    <>
      {testimonials.map((testimonial, i) => (
        <RevealItem key={testimonial.name}>
          <div
            style={{ backgroundColor: allColorsArray[i % allColorsArray.length]?.hex }} className="flex h-full flex-col justify-between rounded-2xl border border-black/6 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-26px_rgba(14,17,22,0.16)] md:p-7"
          >
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, index) => (
                <span key={index} className={"font-bold"}>
                  ★
                </span>
              ))}
            </div>

            <p className="mt-6 leading-relaxed text-muted-foreground">
              “{testimonial.quote}”
            </p>

            <div className="mt-8 border-t border-border pt-5">
              <p className="font-medium">{testimonial.name}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {testimonial.role}
              </p>
            </div>
          </div>
        </RevealItem>
      ))}
    </>
  );
};

const Cards = () => {
  const included = [
    {
      icon: "/services/69c661209face95c278b48d3_⚡.avif",
      title: "Growth Audit",
      description:
        "A full review of your website, marketing channels, analytics, and competitors, so we find what is working, what is wasting budget, and where the biggest opportunities are.",
    },
    {
      icon: "/services/69c66121f3b50821a0163bb8_🏆.avif",
      title: "Goals & KPI Framework",
      description:
        "We turn your business goals into clear targets and the few metrics that matter, such as customer acquisition cost, conversion rate, and revenue, so progress is easy to measure.",
    },
    {
      icon: "/services/69c6612157a7fd9f6e6f8a4c_🎯.avif",
      title: "Channel Mix & Budget Plan",
      description:
        "A recommendation on which channels to prioritize, such as SEO, paid ads, content, or email, and how to split your budget based on your stage and goals.",
    },
    {
      icon: "/services/69c661211f90401d86869f42_🎛️.avif",
      title: "Prioritized Growth Roadmap",
      description:
        "A step-by-step plan that sequences quick wins and long-term bets, with clear owners and timelines, so your team always knows what comes next.",
    },
    {
      icon: "/services/69c661211c98fb7a418c3d59_🛡️.avif",
      title: "Conversion Rate Optimization",
      description:
        "We analyze how visitors move through your site, then test improvements to pages, offers, and checkout, so more of your existing traffic turns into leads and sales.",
    },
    {
      icon: "/services/69c66121ad29b215144e535f_🧩.avif",
      title: "Analytics & Transparent Reporting",
      description:
        "Clear dashboards and regular reviews that tie activity to results, so you see what is driving growth and can adjust the plan with real data.",
    },
  ];
  return (
    <>
      {included.map((item) => {
        const Icon = item.icon;

        return (
          <RevealItem
            key={item.title}
            className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-foreground/20 hover:shadow-[0_18px_40px_-26px_rgba(14,17,22,0.18)] md:p-7"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
              <Image
                src={item.icon}
                alt="Cards Icons"
                height={40}
                width={40}
                className="h-10 w-10 text-primary-ink"
              />
            </div>

            <h3 className="mt-7 text-lg font-semibold tracking-tight">
              {item.title}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {item.description}
            </p>
          </RevealItem>
        );
      })}
    </>
  );
};
