import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, ChevronDown, X } from "lucide-react";
import { Reveal } from "../reveal";
import {
  SampleVisual,
  type WorkCategory,
  type WorkSample,
} from "../SampleVisual";

const CATEGORIES: WorkCategory[] = [
  "All",
  "Web & Tech",
  "Design & Creative",
  "SEO",
  "Paid Ads",
  // "Digital Marketing",
];

const WORK_SAMPLES: WorkSample[] = [
  // design
  {
    id: "northwind",
    title: "Northwind",
    category: "Design & Creative",
    image:
      "./assets/images/design/slide_12_Stop_Selling_Deliverables_Sell_Results.png",
  },
  {
    id: "6-1",
    title: "6 1",
    category: "Design & Creative",
    image: "./assets/images/design/6_1.webp",
  },
  {
    id: "bali",
    title: "Bali",
    category: "Design & Creative",
    image: "./assets/images/design/bali.webp",
  },
  {
    id: "binge",
    title: "Binge",
    category: "Design & Creative",
    image: "./assets/images/design/binge.webp",
  },
  {
    id: "business",
    title: "Business",
    category: "Design & Creative",
    image: "./assets/images/design/business.webp",
  },
  {
    id: "coffee",
    title: "Coffee",
    category: "Design & Creative",
    image: "./assets/images/design/coffee.webp",
  },
  {
    id: "collagen",
    title: "Collagen",
    category: "Design & Creative",
    image: "./assets/images/design/collagen.webp",
  },
  {
    id: "design",
    title: "Design",
    category: "Design & Creative",
    image: "./assets/images/design/design.webp",
  },
  {
    id: "entrepreneur",
    title: "Entrepreneur",
    category: "Design & Creative",
    image: "./assets/images/design/entrepreneur.webp",
  },
  {
    id: "fathers",
    title: "Fathers",
    category: "Design & Creative",
    image: "./assets/images/design/fathers.webp",
  },
  {
    id: "ferret",
    title: "Ferret",
    category: "Design & Creative",
    image: "./assets/images/design/ferret.webp",
  },
  {
    id: "furniture",
    title: "Furniture",
    category: "Design & Creative",
    image: "./assets/images/design/furniture.webp",
  },
  {
    id: "health",
    title: "Health",
    category: "Design & Creative",
    image: "./assets/images/design/health.webp",
  },
  {
    id: "high",
    title: "High",
    category: "Design & Creative",
    image: "./assets/images/design/high.webp",
  },
  {
    id: "kombuchia",
    title: "Kombuchia",
    category: "Design & Creative",
    image: "./assets/images/design/kombuchia.webp",
  },
  {
    id: "limited",
    title: "Limited",
    category: "Design & Creative",
    image: "./assets/images/design/limited.webp",
  },
  {
    id: "lubhasadh",
    title: "Lubhasadh",
    category: "Design & Creative",
    image: "./assets/images/design/lubhasadh.webp",
  },
  {
    id: "morning",
    title: "Morning",
    category: "Design & Creative",
    image: "./assets/images/design/morning.webp",
  },
  {
    id: "nymph",
    title: "Nymph",
    category: "Design & Creative",
    image: "./assets/images/design/nymph.webp",
  },
  {
    id: "offers",
    title: "Offers",
    category: "Design & Creative",
    image: "./assets/images/design/offers.webp",
  },
  {
    id: "proper",
    title: "Proper",
    category: "Design & Creative",
    image: "./assets/images/design/proper.webp",
  },
  {
    id: "ruggable",
    title: "Ruggable",
    category: "Design & Creative",
    image: "./assets/images/design/ruggable.webp",
  },
  {
    id: "salsa",
    title: "Salsa",
    category: "Design & Creative",
    image: "./assets/images/design/salsa.webp",
  },
  {
    id: "stout",
    title: "Stout",
    category: "Design & Creative",
    image: "./assets/images/design/stout.webp",
  },
  {
    id: "tagline",
    title: "Tagline",
    category: "Design & Creative",
    image: "./assets/images/design/tagline.webp",
  },
  {
    id: "yaysay",
    title: "Yaysay",
    category: "Design & Creative",
    image: "./assets/images/design/yaysay.webp",
  },

  {
    id: "SOMD_Repairs_Home_Repairs_Done_Right",
    title: "SOMD Repairs Home Repairs Done Right",
    category: "Design & Creative",
    image: "./assets/images/design/SOMD_Repairs_Home_Repairs_Done_Right.png",
  },
  // {
  //   id: "wander",
  //   title: "Wander",
  //   category: "Design & Creative",
  //   image: "./assets/images/work_wander_illustration_1796214590577.jpg",
  // },
  // {
  //   id: "roulodge",
  //   title: "Highland Cabins",
  //   category: "Web & Tech",
  //   image: "./assets/images/sample_timber_lodge_1796214590800.jpg",
  // },

  // web
  {
    id: "slick_design_mordern_website_software_as_a_service",
    title: "slick design mordern website software as a service",
    category: "Web & Tech",
    image:
      "./assets/images/web/slick_design_mordern_website_software_as_a_service.webp",
  },
  {
    id: "juud_healthcare_skinecare_MacBook_Pro_on_Modern_Folding_Chair_Minimalist_Tech_Studio",
    title:
      "juud healthcare skinecare MacBook Pro on Modern Folding Chair Minimalist Tech Studio",
    category: "Web & Tech",
    image:
      "./assets/images/web/juud_healthcare_skinecare_MacBook_Pro_on_Modern_Folding_Chair_Minimalist_Tech_Studio.png",
  },
  {
    id: "framer_univrsity_website_design",
    title: "framer univrsity website design",
    category: "Web & Tech",
    image: "./assets/images/web/framer_univrsity_website_design.png",
  },
  {
    id: "Elegant_Jewelry_jewelry_website_design_gold_and_diamond_Website_Design_Luxury_E_Commerce_UI",
    title:
      "Elegant Jewelry jewelry website design gold and diamond Website Design Luxury E Commerce UI",
    category: "Web & Tech",
    image:
      "./assets/images/web/Elegant_Jewelry_jewelry_website_design_gold_and_diamond_Website_Design_Luxury_E_Commerce_UI.jpg",
  },
  {
    id: "Custom_Home_Builder_Website",
    title: "Custom Home Builder Website",
    category: "Web & Tech",
    image: "./assets/images/web/Custom_Home_Builder_Website.png",
  },
  {
    id: "construction_Custom_Home_Builder_Website_with_all_of_the_features",
    title: "construction Custom Home Builder Website with all of the features",
    category: "Web & Tech",
    image:
      "./assets/images/web/construction_Custom_Home_Builder_Website_with_all_of_the_features.jpg",
  },
  {
    id: "Landing_page_for_Area_rental_platform",
    title: "Landing page for Area rental platform",
    category: "Web & Tech",
    image: "./assets/images/web/Landing_page_for_Area_rental_platform.jpg",
  },

  // {
  //   id: "veloce",
  //   title: "Veloce Running",
  //   category: "Paid Ads",
  //   image: "./assets/images/sample_veloce_ad_1796214592341.jpg",
  // },
  // {
  //   id: "bloom",
  //   title: "Bloom Co.",
  //   category: "Digital Marketing",
  //   image: "./assets/images/paid_ads/work_bloom_social_1796214589740.jpg",
  // },

  // seo
  {
    id: "Best-SEO-expert-in-Bangladesh-rivozen",
    title: "Best SEO expert in Bangladesh rivozen",
    category: "SEO",
    image: "./assets/images/seo/Best-SEO-expert-in-Bangladesh-rivozen.png",
  },
  {
    id: "rivozen-Local-SEO-Expert",
    title: "rivozen Local SEO Expert",
    category: "SEO",
    image: "./assets/images/seo/rivozen-Local-SEO-Expert.png",
  },
  {
    id: "rivozen-SEO-Expert",
    title: "rivozen SEO Expert",
    category: "SEO",
    image: "./assets/images/seo/rivozen-SEO-Expert.png",
  },
  {
    id: "rivozen-SEO-Expert-2",
    title: "rivozen SEO Expert 2",
    category: "SEO",
    image: "./assets/images/seo/rivozen-SEO-Expert2.png",
  },
  {
    id: "SEO-Expert-rivozen-Banglades-2",
    title: "SEO Expert rivozen Banglades 2",
    category: "SEO",
    image: "./assets/images/seo/SEO-Expert-rivozen-Banglades-2.png",
  },
  {
    id: "Showing-Google-Search Console-SEO-Results",
    title: "Showing Google Search Console SEO Results",
    category: "SEO",
    image: "./assets/images/seo/Showing_Google_Search_Console_SEO_Result.jpeg",
  },
  {
    id: "Showing_Google_Search_Console_SEO_Results_2",
    title: "Showing Google Search Console SEO Results 2",
    category: "SEO",
    image:
      "./assets/images/seo/Showing_Google_Search_Console_SEO_Results_2.jpeg",
  },
  // {
  //   id: "vanguard-seo",
  //   title: "Vanguard Health",
  //   category: "SEO",
  //   variant: "seo-growth",
  // },

  // paid ads
  {
    id: "Crypto",
    title: "Crypto",
    category: "Paid Ads",
    image: "./assets/images/paid_ads/Crypto.webp",
  },
  {
    id: "food",
    title: "food",
    category: "Paid Ads",
    image: "./assets/images/paid_ads/food.webp",
  },
  {
    id: "interview",
    title: "interview",
    category: "Paid Ads",
    image: "./assets/images/paid_ads/interview.webp",
  },
  {
    id: "realestate",
    title: "realestate",
    category: "Paid Ads",
    image: "./assets/images/paid_ads/realestate.webp",
  },
  {
    id: "sage",
    title: "sage",
    category: "Paid Ads",
    image: "./assets/images/paid_ads/sage.webp",
  },
  {
    id: "silk",
    title: "silk",
    category: "Paid Ads",
    image: "./assets/images/paid_ads/silk.webp",
  },
  {
    id: "sumbit",
    title: "sumbit",
    category: "Paid Ads",
    image: "./assets/images/paid_ads/sumbit.webp",
  },
  {
    id: "tasks",
    title: "tasks",
    category: "Paid Ads",
    image: "./assets/images/paid_ads/tasks.webp",
  },
  {
    id: "victim",
    title: "victim",
    category: "Paid Ads",
    image: "./assets/images/paid_ads/victim.webp",
  },
  {
    id: "Win",
    title: "Win",
    category: "Paid Ads",
    image: "./assets/images/paid_ads/Win.webp",
  },
  // {
  //   id: "folio-ads",
  //   title: "Folio Treasury",
  //   category: "Paid Ads",
  //   variant: "paid-search",
  // },
  // {
  //   id: "cinder-email",
  //   title: "Cinder Coffee",
  //   category: "Digital Marketing",
  //   variant: "email-marketing",
  // },
];

export function WorkSampleComponents() {
  const [activeCategory, setActiveCategory] = useState<WorkCategory>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const filteredSamples = useMemo(() => {
    if (activeCategory === "All") return WORK_SAMPLES;
    return WORK_SAMPLES.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const activeItem =
    selectedIndex !== null ? (filteredSamples[selectedIndex] ?? null) : null;

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setMobileMenuOpen(false);
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleEscape);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredSamples.length) % filteredSamples.length,
        );
      }
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredSamples.length,
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, filteredSamples.length]);

  const handleCategorySelect = (category: WorkCategory) => {
    setActiveCategory(category);
    setSelectedIndex(null);
    setMobileMenuOpen(false);
  };

  return (
    <section id="work" className="min-h-screen px-4 py-16 md:px-6 md:py-20">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-sm font-medium tracking-wide text-primary">
            Selected work
          </p>

          <h1 className="mt-3 max-w-2xl text-balance text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
            Work we&apos;re{" "}
            <span className="font-serif font-medium italic">proud of</span>
          </h1>

          <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
            A look at the websites, SEO projects, creative work, marketing
            campaigns, and digital solutions we&apos;ve created at Rivozen —
            each one built around a business&apos;s specific goals and
            challenges.
          </p>
        </Reveal>

        {/* Mobile category dropdown */}
        <div ref={dropdownRef} className="relative mt-8 md:hidden">
          <button
            type="button"
            aria-haspopup="listbox"
            aria-expanded={mobileMenuOpen}
            aria-label="Filter work samples by category"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex min-h-[46px] w-full items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium text-foreground shadow-[0_2px_8px_rgba(15,23,42,0.04)] transition-colors hover:border-slate-300"
          >
            <span className="truncate">{activeCategory}</span>
            <ChevronDown
              className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 ${
                mobileMenuOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.ul
                role="listbox"
                aria-label="Work sample categories"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="absolute left-0 right-0 z-30 mt-2 overflow-hidden rounded-xl border border-border bg-card p-1.5 shadow-lg"
              >
                {CATEGORIES.map((category) => {
                  const isActive = activeCategory === category;

                  return (
                    <li key={category} role="none">
                      <button
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        onClick={() => handleCategorySelect(category)}
                        className={`flex min-h-[44px] w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                          isActive
                            ? "bg-primary text-black"
                            : "text-slate-700 hover:bg-muted hover:text-foreground"
                        }`}
                      >
                        <span>{category}</span>
                        {isActive && <Check className="h-4 w-4 shrink-0" />}
                      </button>
                    </li>
                  );
                })}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>

        {/* Desktop & tablet ManyPixels-style category filter buttons */}
        <div
          role="group"
          aria-label="Filter work samples by category"
          className="mt-10 hidden flex-wrap items-center gap-3 md:flex"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleCategorySelect(category)}
                className={`min-h-[42px] shrink-0 whitespace-nowrap rounded-2xl px-5 py-2.5 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-primary text-black"
                    : "border border-border/80 bg-card text-slate-700 shadow-[0_2px_8px_rgba(15,23,42,0.04)] hover:border-slate-300 hover:text-foreground"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* ManyPixels-style 3-column framed image gallery */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredSamples.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  aria-label={`View ${item.title} (${item.category})`}
                  className="group block w-full rounded-2xl border border-border/70 bg-card p-2.5 text-left shadow-[0_2px_12px_rgba(15,23,42,0.05)] transition-all duration-200 hover:border-slate-300 hover:shadow-[0_12px_28px_-12px_rgba(15,23,42,0.14)]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[10px] bg-slate-100">
                    <SampleVisual item={item} />

                    {/* Subtle hover caption overlay */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent px-4 pb-3.5 pt-10 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <div>
                        {/* <p className="text-sm font-semibold text-white">
                          {item.title}
                        </p> */}
                        <p className="text-xs text-white/80">{item.category}</p>
                      </div>
                    </div>
                  </div>
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Simple fullscreen image preview modal */}
      <AnimatePresence>
        {activeItem && selectedIndex !== null && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => setSelectedIndex(null)}
              className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-3xl overflow-hidden rounded-2xl border border-border bg-card p-3 shadow-2xl"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-100">
                <SampleVisual item={activeItem} />
              </div>

              <div className="mt-3 flex items-center justify-between gap-4 px-1.5 pb-1">
                <div>
                  {/* <h2 className="text-base font-semibold text-foreground">
                    {activeItem.title}
                  </h2> */}{" "}
                  <p className="text-xs text-muted-foreground">
                    {activeItem.category}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {filteredSamples.length > 1 && (
                    <>
                      <button
                        type="button"
                        aria-label="Previous image"
                        onClick={() =>
                          setSelectedIndex(
                            (selectedIndex - 1 + filteredSamples.length) %
                              filteredSamples.length,
                          )
                        }
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-slate-600 transition-colors hover:border-slate-300 hover:text-foreground"
                      >
                        <ArrowLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next image"
                        onClick={() =>
                          setSelectedIndex(
                            (selectedIndex + 1) % filteredSamples.length,
                          )
                        }
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-slate-600 transition-colors hover:border-slate-300 hover:text-foreground"
                      >
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    aria-label="Close preview"
                    onClick={() => setSelectedIndex(null)}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-slate-600 transition-colors hover:border-slate-300 hover:text-foreground"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
