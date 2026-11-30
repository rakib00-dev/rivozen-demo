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
        bigHeading="From Diagnosis to Roadmap, Our Strategy Process Built "
        bigHeadingItalic="to Get Used 🚚"
        paragraph="A growth strategy only works if it gets acted on. Our four-step process starts by understanding your numbers, then builds a prioritized roadmap and keeps adjusting it as results come in."
        processList={process}
      />

      {/* clients reviews */}
      <CommonSection
        smallHeading="Customers stories"
        bigHeading="What it's like to work with"
        bigHeadingItalic=" Rivozen 👇"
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

      <CommonCta currentColor={1} />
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
