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
        content={<Cards />}
      />

      {/* Selected Work */}
      <section className="px-4 py-20 md:px-6 md:py-28 ">
        <div className="mx-auto max-w-6xl bg-white p-15 rounded-2xl">
          <Reveal className="grid w-full">
            <div className="grid place-items-center text-center">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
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
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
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
                    src="/work-brand.png"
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
                    src="/work-web.png"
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
        content={<ClientsReviewsCards />}
      />

      {/* faq section */}
      <CommonFaqSection
        bigHeading="Common questions you"
        bigHeadingItalic="may ask"
        paragraph=""
        faqList={faqs}
      />

      {/* cta */}

      <CommonCta currentColor={5} />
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
    question: "What digital services does RivoZen offer?",
    answer: `Rivozen provides a wide range of digital services, including Website Design & Development, SEO, Paid Advertising, Social Media Marketing, Content & Creative, Email & SMS Marketing, Conversion Rate Optimization, and Business Growth Strategy plus additional support as your business evolves.`,
  },
  {
    question:
      "Do you design and develop websites for ecommerce and local businesses?",
    answer:
      " Yes. We build websites ranging from business websites and landing pages to full ecommerce stores  including platforms like Shopify. Every website is designed to be modern, responsive, and user-friendly, tailored to your business, audience, and goals.",
  },
  {
    question: "Is the initial consultation really free?",
    answer:
      "Yes. Your first strategy consultation is completely free, with no obligation to move forward.",
  },
  {
    question: "How much does a Digital Service Agency cost?",
    answer:
      "Pricing depends on the scope and mix of services your business needs. After understanding your goals, we provide a custom quote based on your specific requirements.",
  },
  {
    question: "How long does it take to see SEO and marketing results?",
    answer:
      "Yes Timelines vary depending on your industry, competition, website, and chosen services. SEO typically takes longer to build momentum, while paid advertising can generate data and traffic much sooner.",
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
            className={`h-full rounded-2xl border border-border bg-[${allColorsArray[i].bgColor}] p-6`}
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
            className="rounded-2xl border border-border bg-card p-6"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
              <Image
                src={item.icon}
                alt="Cards Icons"
                height={40}
                width={40}
                className="h-10 w-10 text-primary"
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
