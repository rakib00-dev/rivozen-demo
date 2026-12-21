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

export default function WorkflowAIAutomation() {
  return (
    <>
      <CommonHeroSection
        smallHeading="Workflow AI Automation"
        bigHeading={["Ready to Stop Doing", "the Same Tasks "]}
        bigHeadingItalic="By Hand?"
        paragraph="Tell us about your business, the tasks that take up your team’s time, and the tools you already use. RivoZen’s automation team will review your workflows and show you where AI and automation can save hours each week."
        primaryBtn="Get a Free Automation Audit"
        primaryBtnLink="/contact"
        secondaryBtn="Book A Call"
        secondaryBtnLink="/book-a-call"
      />

      <TwoSideCommonSection
        smallHeading="AI WORKFLOW AUTOMATION AGENCY"
        bigHeading="Workflow AI Automation That Gives Your"
        bigHeadingItalic=" Team Their Time Back"
        paragraph="RivoZen is an AI workflow automation agency that helps ecommerce brands and local businesses automate repetitive tasks like lead follow-up, customer questions, order handling, and reporting. We connect the tools you already use and add AI where it helps, with people kept in the loop for anything important."
      />

      {/* what we provide cards section */}
      <CommonSection
        smallHeading="WORKFLOW AI AUTOMATION SERVICES"
        bigHeading="Automation Built to Save Time, Not"
        bigHeadingItalic=" Create More Work"
        paragraph="Workflow AI automation means using software and AI to handle repetitive tasks, such as routing leads, answering common questions, updating records, and sending reports, so your team can focus on work that needs judgment. RivoZen designs these workflows around the tools you already use, with people kept in the loop for anything important."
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
        smallHeading="OUR AUTOMATION PROCESS"
        bigHeading="From Workflow Audit to Live Automation, Our Process"
        bigHeadingItalic=" Built to Last 🚚"
        paragraph="Good automation starts by understanding the work, not by picking a tool. Our four-step process finds what is worth automating, builds it carefully, and keeps it running accurately."
        processList={process}
      />

      {/* clients reviews */}
      <CommonSection
        smallHeading="Customers stories"
        bigHeading="What It’s Like to Automate Your Workflows"
        bigHeadingItalic=" with RivoZen 👇"
        paragraph="Ecommerce brands and local businesses work with RivoZen to hand repetitive tasks to reliable automation, while keeping control of what matters. Here is what the experience looks like."
        HeadingAlign="center"
        contentClass="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 md:gap-6"
        content={<ClientsReviewsCards />}
      />

      {/* faq section */}
      <CommonFaqSection
        bigHeading="Workflow AI Automation Questions, "
        bigHeadingItalic="Answered"
        paragraph=""
        faqList={faqs}
      />

      {/* cta */}

      <CommonCta
        currentColor={5}
        bigHeading="Ready to Give Your Team Their "
        bigHeadingItalic="Time Back?"
        paragraph="Get a free automation audit from RivoZen. We will review your workflows and tools, then show you which tasks are worth automating first and where a person should stay in the loop, with no long-term contract required."
        primaryBtn="Get a Free Automation Audit"
        secondaryBtn="See Our Automation Work"
        secondaryBtnLink="/work"
      />
    </>
  );
}

const process = [
  {
    title: "Workflow audit & opportunity mapping",
    solution:
      "We map how work flows through your business, find the repetitive, time-consuming tasks, and rank them by time saved and risk, so we automate the right things first.",
  },
  {
    title: "Design & tool selection",
    solution:
      "We design each workflow step by step, decide where AI helps and where a person should review, and choose tools that fit your existing setup, instead of forcing a new one.",
  },
  {
    title: "Build, test & launch",
    solution:
      "We build the automation, test it with real examples, including edge cases, and launch it with approval steps in place, so mistakes get caught before they reach customers.",
  },
  {
    title: "Monitor, maintain & improve",
    solution:
      "We watch your workflows for errors, fix issues, and update them as your tools and business change, then look for the next task worth automating.",
  },
];

const faqs = [
  {
    question: "What is workflow AI automation?",
    answer: `Workflow AI automation is the use of software and AI to handle repetitive business tasks automatically, such as sorting enquiries, answering common questions, updating records, and building reports. Instead of someone doing these steps by hand, a workflow runs them for you and flags anything that needs a person. RivoZen designs and builds these workflows around the tools you already use.`,
  },
  {
    question: "What tasks can a small business automate?",
    answer:
      "Common examples include following up on new leads, booking appointments, answering routine customer questions, sending order updates, creating invoices, syncing data between tools, and producing weekly reports. A good starting point is any task that is repetitive, rule-based, and takes up regular time. For marketing email and SMS flows, see our Email & SMS marketing services.",
  },
  {
    question: "Do I need AI, or is regular automation enough?",
    answer:
      "Not every workflow needs AI. Simple, rule-based tasks, like moving a form entry into your CRM, are often cheaper and more reliable with regular automation. AI helps when the task involves language or judgment, such as understanding a customer message or summarizing a long email. We recommend the simplest approach that does the job.",
  },
  {
    question: "Will automation replace my team?",
    answer:
      "The goal is to take repetitive tasks off your team, not to replace them. Automation handles routine work, and people handle decisions, relationships, and anything sensitive. Most businesses use the saved time to respond faster and focus on higher-value work. We design each workflow so a person stays in control.",
  },
  {
    question: "What happens if the AI makes a mistake?",
    answer:
      "AI can make mistakes, so we build safeguards: approval steps for sensitive actions, testing with real examples including unusual cases, and clear handoffs to a person when the AI is unsure. We also monitor workflows after launch to catch and fix errors. No one can guarantee 100% accuracy, but good design keeps mistakes small and visible. ",
  },
  {
    question: "Is my customer data safe?",
    answer:
      "We only connect the tools you approve and use the minimum data each workflow needs. Because AI tools process data through third-party providers, we explain which provider is used and what data is shared before we build anything, so you can decide what is acceptable. If a chatbot talks to your customers, we recommend telling them they are chatting with an AI, and some markets require it.",
  },
  {
    question: "Which tools do you work with, and do I own the automations?",
    answer:
      "We build on the tools you already use, such as your store platform, CRM, spreadsheets, and helpdesk, using automation platforms or custom code where needed. The workflows and accounts are set up in your name, and we provide documentation so you are never locked in.",
  },
  {
    question: "How much does it cost, and how long does it take?",
    answer:
      "Cost depends on how many workflows you want, how complex they are, and the tools involved. A single simple workflow costs far less than a connected set across your business. Simple workflows can often launch within 4 weeks, while larger builds take longer. Book a free call and we will estimate after reviewing your workflows.",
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
      title: "Lead Capture & Follow-Up Automation",
      description:
        "New enquiries are logged in your CRM, sorted by quality, and followed up quickly, so no lead waits days for a reply.",
    },
    {
      icon: "/services/69c66121f3b50821a0163bb8_🏆.avif",
      title: "AI Chatbots & Support Assistants",
      description:
        "Assistants that answer common customer questions and book appointments, then hand off to your team when a person is needed.",
    },
    {
      icon: "/services/69c6612157a7fd9f6e6f8a4c_🎯.avif",
      title: "Order & Operations Automation",
      description:
        "Routine steps like order updates, invoices, and internal notifications run automatically, cutting manual data entry and errors.",
    },
    {
      icon: "/services/69c661211f90401d86869f42_🎛️.avif",
      title: "Tool Integrations & Data Sync",
      description:
        "We connect the tools you already use, such as your store, CRM, spreadsheets, and helpdesk, so information moves between them without copy and paste.",
    },
    {
      icon: "/services/69c661211c98fb7a418c3d59_🛡️.avif",
      title: "Reporting & Dashboard Automation",
      description:
        "Sales, leads, and performance data pulled into one dashboard or scheduled report, so you stop building weekly reports by hand.",
    },
    {
      icon: "/services/69c66121ad29b215144e535f_🧩.avif",
      title: "Human Review, Monitoring & Maintenance",
      description:
        "We build in approval steps and escalation for sensitive tasks, then monitor and fix your workflows, so automation stays accurate as your business changes.",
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
