import { WorkSample } from "@/components/custom/SampleVisual";
import { WORK_SAMPLES } from "@/components/custom/WorkPage/WorkSampleComponent";
import { useState } from "react";

export interface FeaturedProject {
  id: string;
  title: string;
  category: string;
  image: WorkSample["image"];
  span: "lg:col-span-7" | "lg:col-span-5";
  sizes: string;
}

interface ProjectSlot {
  ids?: readonly string[];
  categories?: readonly string[];
  keywords?: readonly string[];
  fallbackTitle: string;
  span: "lg:col-span-7" | "lg:col-span-5";
  sizes: string;
}

export const PROJECT_SLOTS: readonly ProjectSlot[] = [
  // 1. Web & Tech (SaaS)
  {
    ids: ["slick_design_mordern_website_software_as_a_service"],
    categories: ["Web & Tech"],
    keywords: [
      "construction Custom Home Builder Website with all of the features",
      "Custom Home Builder Website",
    ],
    fallbackTitle: "software as a service",
    span: "lg:col-span-7",
    sizes: "(min-width: 1024px) 58vw, 100vw",
  },
  // 2. Design & Creative
  {
    ids: ["bali", "ferret", "ruggable", "kombuchia", "nymph"],
    categories: ["Design & Creative"],
    keywords: ["Collagen"],
    fallbackTitle: "Design & Creative",
    span: "lg:col-span-5",
    sizes: "(min-width: 1024px) 42vw, 100vw",
  },
  // 3. Paid Ads
  {
    ids: ["sage", "silk", "tasks", "interview", "food"],
    categories: ["Paid Ads"],
    keywords: ["interview"],
    fallbackTitle: "Paid Ads",
    span: "lg:col-span-5",
    sizes: "(min-width: 1024px) 42vw, 100vw",
  },
  // 4. Random extra from Web & Tech / Design & Creative / Paid Ads (no SEO)
  {
    categories: ["Web & Tech", "Design & Creative", "Paid Ads"],
    fallbackTitle: "Featured Work",
    keywords: ["Limited"],
    span: "lg:col-span-7",
    sizes: "(min-width: 1024px) 58vw, 100vw",
  },
];

export function buildFeaturedProjects(
  samples: readonly WorkSample[],
  slots: readonly ProjectSlot[] = PROJECT_SLOTS,
): FeaturedProject[] {
  const usedIds = new Set<string>();

  return slots.reduce<FeaturedProject[]>((acc, slot) => {
    const categorySet = new Set(
      (slot.categories ?? []).map((c) => c.toLowerCase()),
    );
    const keywords = (slot.keywords ?? []).map((k) => k.toLowerCase());

    const eligible = samples.filter(
      (s) => !usedIds.has(s.id) && s.category.toLowerCase() !== "seo",
    );

    let match: WorkSample | undefined;

    // 1. Keywords + category match (when keywords are provided)
    if (keywords.length > 0) {
      match = eligible.find((s) => {
        const catOk =
          categorySet.size === 0 || categorySet.has(s.category.toLowerCase());
        const text = `${s.id} ${s.title}`.toLowerCase();
        return catOk && keywords.some((kw) => text.includes(kw));
      });
    }

    // 2. Exact ID match in listed order
    if (!match && slot.ids?.length) {
      for (const id of slot.ids) {
        const found = eligible.find((s) => s.id === id);
        if (found) {
          match = found;
          break;
        }
      }
    }

    // 3. Category-only fallback
    if (!match && categorySet.size > 0) {
      match = eligible.find((s) => categorySet.has(s.category.toLowerCase()));
    }

    // 4. First unused non-SEO sample
    if (!match) {
      match = eligible[0];
    }

    if (!match) return acc;

    usedIds.add(match.id);
    acc.push({
      id: match.id,
      title: match.title || slot.fallbackTitle,
      category: match.category,
      image: match.image,
      span: slot.span,
      sizes: slot.sizes,
    });
    return acc;
  }, []);
}
// Inside your component:
// const [projects, setProjects] = useState<FeaturedProject[]>(() =>
//   buildFeaturedProjects(WORK_SAMPLES, PROJECT_SLOTS),
// );
