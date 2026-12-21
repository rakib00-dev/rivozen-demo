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

export default function SocialMediaMarketing() {
  return (
    <>
      <CommonHeroSection
        smallHeading="Social Media"
        bigHeading={["Ready to ", "Turn Followers"]}
        bigHeadingItalic=" Into Customers?"
        paragraph="Tell us about your brand, your social channels, and your goals. RivoZen’s social media team will review what you are posting today and show you how to build an audience that actually buys."
        primaryBtn="Get a Free Social Media Audit"
        primaryBtnLink="/contact"
        secondaryBtn="Book A Call"
        secondaryBtnLink="/book-a-call"
      />
      <TwoSideCommonSection
        smallHeading="SOCIAL MEDIA MARKETING AGENCY"
        bigHeading="Social Media Marketing Services That Build an "
        bigHeadingItalic="Audience That Buys"
        paragraph="RivoZen is a social media marketing agency that plans, creates, and manages content for ecommerce brands and local businesses. From strategy and posting to community management and reporting, we build your presence on Instagram, Facebook, and TikTok around real business goals, not just likes."
      />

      {/* cards section */}
      <CommonSection
        smallHeading="What we do in SMM"
        bigHeading="Social Media Built to Do More "
        bigHeadingItalic="Than Collect Likes"
        paragraph="Social media marketing means using platforms like Instagram, Facebook, and TikTok to build awareness, earn trust, and turn followers into customers. RivoZen plans your strategy, creates and publishes your content, and manages your community, so your social presence supports real business goals instead of chasing vanity metrics."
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
        smallHeading="OUR SMM PROCESS"
        bigHeading="From Audit to Engagement, Our Social Media Process"
        bigHeadingItalic=" Built for Growth 🚚"
        paragraph="Great social media is planned, consistent, and measured. Our four-step process builds a clear strategy, publishes content your audience wants, and keeps improving with real data."
        // TODO: Process is not updated
        processList={process}
      />

      {/* clients reviews */}
      <CommonSection
        smallHeading="Customers stories"
        bigHeading="What It’s Like to Grow on Social "
        bigHeadingItalic="with RivoZen 👇"
        paragraph="Ecommerce brands and local businesses work with RivoZen to build engaged audiences, keep their social channels active, and turn followers into customers. Here is what the experience looks like."
        HeadingAlign="center"
        contentClass="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 md:gap-6"
        content={<ClientsReviewsCards />}
      />

      {/* faq section */}
      <CommonFaqSection
        bigHeading="Social Media Marketing Questions, "
        bigHeadingItalic="Answered"
        paragraph="Straight answers to what business owners ask most before working with RivoZen on social media."
        faqList={faqs}
      />

      {/* cta */}
      <CommonCta
        bigHeading="Ready to Turn Your Social Media Into a"
        bigHeadingItalic=" Customer Channel?"
        paragraph="Get a free social media audit from RivoZen. We will review your profiles, content, and engagement, then show you how to build an audience that actually buys, with no long-term contract required."
        primaryBtn="Get a Free Social Media Audit"
        secondaryBtn="See Our Social Work"
        secondaryBtnLink="/work"
        currentColor={0}
      />
    </>
  );
}

const process = [
  {
    title: "Understand.",
    solution:
      "We learn about your business, audience, goals, and current social profiles, and look at what your competitors are doing, so we know where you can stand out.",
  },
  {
    title: "Strategize",
    solution:
      "We choose the right platforms, set clear goals, and build a content plan with themes and formats, so every post has a purpose.",
  },
  {
    title: "Create & Engage",
    solution:
      "We create your posts, reels, and stories in your brand voice, and share drafts for your approval before anything goes live. We publish on a steady schedule and reply to comments and messages, so your audience feels heard and your channels stay active.",
  },
  {
    title: "Measure",
    solution:
      "You get clear reports on reach, engagement, website clicks, and leads, and we use the data to improve what we post next.",
  },
];

const faqs = [
  {
    question: "What do social media marketing services include?",
    answer: `Social media marketing services include planning, creating, publishing, and managing content on your social platforms to build awareness and customers. This covers strategy, content calendar, posts and short videos, community management, and reporting.`,
  },
  {
    question: "How much does social media management cost?",
    answer:
      "Cost depends on the number of platforms, posting volume, and whether content creation and community management are included. Ad spend, if you boost posts, is paid separately to the platform. Book a free call and we will recommend a plan after reviewing your goals.",
  },
  {
    question: "How long does it take to see results from social media?",
    answer:
      "Social media usually takes a few months of consistent posting to build engagement and a steady audience, though some posts can perform well sooner. Growth compounds as you publish and learn what your audience likes. No honest agency can promise a fixed result in a fixed time.",
  },
  {
    question: "How often should my business post on social media?",
    answer:
      "Consistency matters more than volume. For most small businesses, a steady schedule you can maintain, such as a few quality posts per week, works better than posting daily for a week and then going quiet. We set a realistic plan based on your platforms, resources, and audience.",
  },
  {
    question: "Which social media platforms should my business use?",
    answer:
      "Use the platforms where your customers already spend time. Instagram and Facebook suit most ecommerce and local businesses, TikTok suits businesses with strong visual or video content, and LinkedIn suits B2B. We recommend the right platforms after studying your audience, instead of spreading you across all of them.",
  },
  {
    question: "Do I approve posts before they go live?",
    answer:
      "Yes. We share your content calendar and drafts for approval before anything is published, so every post matches your brand and message. You can give feedback and request changes at each step.",
  },
  {
    question: "Will you reply to comments and messages for us?",
    answer:
      "Yes, if community management is part of your plan. We reply to comments and messages in your brand voice, and pass anything sensitive, like complaints or special requests, to you. This keeps your audience engaged and your response times short.",
  },
  {
    question: "Do I own my social media accounts?",
    answer:
      "Yes. Your social accounts, logins, and content stay in your name, and we work inside them with limited access. If you ever leave, you keep full control of your accounts, followers, and history. For help running ads on social, see our paid advertising services.",
  },
];

const ClientsReviewsCards = () => {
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
      {" "}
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
      title: "Social Media Strategy",
      description:
        "A clear plan for your platforms, audience, content themes, and goals, so every post has a purpose instead of random posting.",
    },
    {
      icon: "/services/69c66121f3b50821a0163bb8_🏆.avif",
      title: "Content Planning & Publishing",
      description:
        "A content calendar and consistent posting of reels, carousels, stories, and posts that match your brand and what your audience wants to see.",
    },
    {
      icon: "/services/69c6612157a7fd9f6e6f8a4c_🎯.avif",
      title: "Short-Form Video & Reels",
      description:
        "Scroll-stopping short videos for Instagram Reels, TikTok, and Facebook, built to earn attention and watch time.",
    },
    {
      icon: "/services/69c661211f90401d86869f42_🎛️.avif",
      title: "Community Management",
      description:
        "We reply to comments and messages, welcome new followers, and keep your brand voice active, so your audience feels heard and engaged.",
    },
    {
      icon: "/services/69c661211c98fb7a418c3d59_🛡️.avif",
      title: "Social Commerce & Lead Generation",
      description:
        "Shoppable posts, product tagging, and clear calls to action that move followers from scrolling to buying, booking, or enquiring.",
    },
    {
      icon: "/services/69c66121ad29b215144e535f_🧩.avif",
      title: "Analytics & Transparent Reporting",
      description:
        "Clear reports on reach, engagement, website clicks, leads, and sales, so you see what social is actually bringing your business.",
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
