"use client";

import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { media } from "@/lib/media";

const cols = [
  {
    title: "Studio",
    links: [
      { label: "Services", href: "/services" },
      { label: "Work", href: "/work" },
      { label: "Process", href: "/#process" },
      { label: "Pricing", href: "/pricing" },
      { label: "Careers", href: "/contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "/work" },
      { label: "Help center", href: "/contact" },
      { label: "Brand assets", href: "/work" },
      { label: "Changelog", href: "/services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/why-us" },
      { label: "Contact", href: "/contact" },
      { label: "Terms", href: "/pricing" },
      { label: "Privacy", href: "/contact" },
    ],
  },
];

export function CtaFooter() {
  const pathname = usePathname();
  const isDark = pathname === "/book-a-call";

  return (
    <footer
      className={`px-4 pb-8 pt-10 md:px-6 ${
        isDark
          ? "bg-foreground text-background"
          : "border-t border-border/70 bg-background text-foreground"
      }`}
    >
      <div className="mx-auto max-w-6xl pt-4">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-5">
          <div className="col-span-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 rounded-lg transition-opacity hover:opacity-85"
              aria-label="Rivozen home"
            >
              <Image
                src={isDark ? media.rivozenWhite : media.rivozenBlack}
                alt="RivoZen"
                width={150} height={42} className="h-9 w-auto object-contain"
              />
            </Link>
            <p
              className={`mt-4 max-w-xs text-sm leading-relaxed ${
                isDark ? "text-background/65" : "text-muted-foreground"
              }`}
            >
              Full-service digital agency for ecommerce brands and local
              businesses. Strategy, design, and growth - all under one roof.
            </p>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <p
                className={`text-sm font-semibold tracking-tight ${
                  isDark ? "text-background" : "text-foreground"
                }`}
              >
                {c.title}
              </p>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className={`text-sm transition-colors ${
                        isDark
                          ? "text-background/65 hover:text-primary"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className={`mt-14 flex flex-col items-center justify-between gap-4 border-t py-6 text-sm sm:flex-row ${
            isDark
              ? "border-background/12 text-background/60"
              : "border-border text-muted-foreground"
          }`}
        >
          <p>© {new Date().getFullYear()} Rivozen Studio. All rights reserved.</p>
          <p>Designed with care, delivered on time.</p>
        </div>
      </div>
    </footer>
  );
}
