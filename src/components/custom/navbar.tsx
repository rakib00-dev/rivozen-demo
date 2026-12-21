"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ArrowUpRight,
  ChevronDown,
  Monitor,
  Search,
  Sparkles,
  Palette,
  Mail,
  Share2,
  Layers,
  Cpu,
} from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { media } from "@/lib/media";

const serviceIcons: Record<string, React.ElementType> = {
  "/services/web-design-development": Monitor,
  "/services/seo": Search,
  "/services/paid-advertising": Sparkles,
  "/services/content-creative": Palette,
  "/services/email-sms-marketing": Mail,
  "/services/social-media-marketing": Share2,
  "/services/business-growth-strategy": Layers,
  "/services/workflow-ai-automation": Cpu,
};

const links = [
  {
    label: "Services",
    href: "/services",
    subMenu: [
      {
        label: "Web Design & Development",
        href: "/services/web-design-development",
      },
      {
        label: "SEO",
        href: "/services/seo",
      },
      {
        label: "Paid Advertising",
        href: "/services/paid-advertising",
      },
      {
        label: "Content & Creative",
        href: "/services/content-creative",
      },
      {
        label: "Email & SMS Marketing",
        href: "/services/email-sms-marketing",
      },
      {
        label: "Social Media Marketing",
        href: "/services/social-media-marketing",
      },
      {
        label: "Business Growth Strategy",
        href: "/services/business-growth-strategy",
      },
      {
        label: "Workflow AI Automation",
        href: "/services/workflow-ai-automation",
      },
    ],
  },
  {
    label: "Pricing",
    href: "/pricing",
  },
  {
    label: "Work",
    href: "/work",
  },
  {
    label: "Why Us",
    href: "/why-us",
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setDropdownOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropdownOpen(false);
        setOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const isSubMenuActive = (href: string) => pathname === href;

  const closeMobileMenu = () => {
    setOpen(false);
    setMobileServicesOpen(false);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 transition-all duration-300 sm:px-4 md:px-6 md:pt-4">
        <nav
          aria-label="Main navigation"
          className={`mx-auto flex max-w-6xl items-center justify-between gap-6 rounded-2xl border px-4 py-2.5 transition-all duration-300 sm:px-5 ${
            scrolled
              ? "border-border/90 bg-card/88 shadow-[0_8px_30px_-12px_rgba(14,17,22,0.12)] backdrop-blur-xl"
              : "border-border/60 bg-card/75 backdrop-blur-md"
          }`}
        >
          {/* Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg py-0.5 transition-opacity hover:opacity-85"
            aria-label="RivoZen home"
          >
            <Image
              src={media.rivozenBlack}
              alt="RivoZen"
              priority
              width={140} height={40} className="h-8 w-auto object-contain sm:h-9"
            />
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden items-center gap-1 md:flex lg:gap-2">
            {links.map((l) => {
              const active = isActive(l.href);
              if (l.subMenu) {
                return (
                  <li
                    key={l.href}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                  >
                    <div className="flex items-center">
                      <Link
                        href={l.href}
                        className={`relative flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                          active
                            ? "text-foreground"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        <span>{l.label}</span>
                        {active && (
                          <motion.span
                            layoutId="nav-active-underline"
                            transition={{ type: "spring", stiffness: 420, damping: 32 }}
                            className="absolute inset-x-3.5 bottom-1 h-[2px] rounded-full bg-primary"
                          />
                        )}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setDropdownOpen((v) => !v)}
                        aria-expanded={dropdownOpen}
                        aria-label="Toggle Services menu"
                        className="-ml-2 inline-flex h-8 w-6 items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            dropdownOpen ? "rotate-180 text-foreground" : ""
                          }`}
                        />
                      </button>
                    </div>

                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.98 }}
                          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute left-1/2 top-full z-50 w-[520px] -translate-x-1/2 pt-3"
                        >
                          <div className="grid grid-cols-2 gap-1 rounded-2xl border border-border bg-card/98 p-2.5 shadow-[0_20px_50px_-20px_rgba(14,17,22,0.18)] backdrop-blur-xl">
                            {l.subMenu.map((sub) => {
                              const subActive = isSubMenuActive(sub.href);
                              const Icon = serviceIcons[sub.href] || Sparkles;
                              return (
                                <Link
                                  key={sub.href}
                                  href={sub.href}
                                  onClick={() => setDropdownOpen(false)}
                                  className={`group/item flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${
                                    subActive
                                      ? "bg-primary/20 font-medium text-foreground"
                                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                                  }`}
                                >
                                  <span
                                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                                      subActive
                                        ? "border-primary/40 bg-primary text-primary-foreground"
                                        : "border-border bg-background text-primary-ink group-hover/item:border-primary/40 group-hover/item:bg-primary/15"
                                    }`}
                                  >
                                    <Icon className="h-4 w-4" />
                                  </span>
                                  <span className="truncate leading-snug">{sub.label}</span>
                                </Link>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              }

              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className={`relative block rounded-lg px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                      active
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {l.label}
                    {active && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute inset-x-3.5 bottom-1 h-[2px] rounded-full bg-primary"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden shrink-0 items-center gap-3 md:flex">
            <Link
              href="/book-a-call"
              className="group inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-primary px-5 text-sm font-medium whitespace-nowrap text-primary-foreground shadow-sm shadow-primary/20 transition-all duration-200 hover:-translate-y-0.5 hover:brightness-95 active:translate-y-0"
            >
              Book A Call
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-background/80 text-foreground transition-colors hover:bg-secondary md:hidden"
            aria-label="Open menu"
            aria-expanded={open}
          >
            <Menu className="h-5 w-5" />
          </button>
        </nav>
      </header>

      {/* Mobile Fullscreen Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            data-lenis-prevent
            className="fixed inset-0 z-[70] overflow-y-auto bg-foreground text-background md:hidden"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-background/10 bg-foreground/95 px-5 py-4 backdrop-blur-md">
              <Link
                href="/"
                onClick={closeMobileMenu}
                className="flex items-center gap-2 text-lg font-semibold text-background"
              >
                <Image
                  src={media.rivozenWhite}
                  alt="RivoZen"
                  width={140} height={40} className="h-8 w-auto object-contain"
                />
              </Link>
              <button
                type="button"
                onClick={closeMobileMenu}
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-background/20 text-background transition-colors hover:bg-background/10"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="px-5 pt-6">
              <Link
                href="/book-a-call"
                onClick={closeMobileMenu}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-base font-medium text-primary-foreground transition-transform active:scale-[0.99]"
              >
                Book A Call
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <ul className="mt-8 flex flex-col divide-y divide-background/10 px-5 pb-16">
              {links.map((l, i) => {
                const active = isActive(l.href);
                return (
                  <motion.li
                    key={l.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i + 0.06, duration: 0.35 }}
                    className="py-1"
                  >
                    {l.subMenu ? (
                      <div>
                        <div className="flex items-center justify-between">
                          <Link
                            href={l.href}
                            onClick={closeMobileMenu}
                            className={`py-3 text-3xl font-medium tracking-tight transition-colors ${
                              active ? "text-primary" : "text-background"
                            }`}
                          >
                            {l.label}
                          </Link>
                          <button
                            type="button"
                            onClick={() => setMobileServicesOpen((prev) => !prev)}
                            aria-label={
                              mobileServicesOpen
                                ? "Close Services submenu"
                                : "Open Services submenu"
                            }
                            aria-expanded={mobileServicesOpen}
                            className={`flex h-11 w-11 items-center justify-center rounded-xl border border-background/15 transition-colors ${
                              active ? "text-primary" : "text-background"
                            }`}
                          >
                            <ChevronDown
                              className={`h-6 w-6 transition-transform duration-300 ${
                                mobileServicesOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                        </div>

                        <AnimatePresence initial={false}>
                          {mobileServicesOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                              className="overflow-hidden"
                            >
                              <div className="mb-3 grid gap-1 border-l border-background/15 pl-4">
                                {l.subMenu.map((sub) => {
                                  const subActive = isSubMenuActive(sub.href);
                                  return (
                                    <Link
                                      key={sub.href}
                                      href={sub.href}
                                      onClick={closeMobileMenu}
                                      className={`rounded-lg py-2.5 text-base transition-colors ${
                                        subActive
                                          ? "font-medium text-primary"
                                          : "text-background/75 hover:text-background"
                                      }`}
                                    >
                                      {sub.label}
                                    </Link>
                                  );
                                })}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <Link
                        href={l.href}
                        onClick={closeMobileMenu}
                        className={`block py-3 text-3xl font-medium tracking-tight transition-colors ${
                          active ? "text-primary" : "text-background"
                        }`}
                      >
                        {l.label}
                      </Link>
                    )}
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
