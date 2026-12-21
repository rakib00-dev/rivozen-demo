import type { StaticImageData } from "next/image";
import rivozenBlack from "@/public/rivozen_black.png";
import rivozenWhite from "@/public/rivozen_white.png";
import bgGradient from "@/public/bg_gradient.svg";
import heroCollage from "@/public/hero-collage.png";
import workBrand from "@/public/work_brand.png";
import workWeb from "@/public/work_web.png";
import workSocial from "@/public/work_social.png";
import workIllustration from "@/public/work_illustration.png";

export const media = {
  rivozenBlack,
  rivozenWhite,
  bgGradient,
  heroCollage,
  // Original hero showcase image (falls back to local hero-collage.png if you prefer offline bundling)
  heroShowcase:
    "https://cdn.prod.website-files.com/69b15b68fb5a0ea0e6ef48b2/69f034d0beee479e7ee2414e_Frame%202147223617-p-800.png",
  workBrand,
  workWeb,
  workSocial,
  workIllustration,
} satisfies Record<string, StaticImageData | string>;
