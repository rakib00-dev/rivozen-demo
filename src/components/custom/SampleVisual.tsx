"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";

export type WorkCategory =
  | "All"
  | "Web & Tech"
  | "Design & Creative"
  | "SEO"
  | "Paid Ads"
  | "Digital Marketing";

export interface WorkSample {
  id: string;
  title: string;
  category: Exclude<WorkCategory, "All">;
  image?: StaticImageData | string;
  variant?: "seo-growth" | "paid-search" | "email-marketing";
}

export function SampleVisual({
  item,
  contain = false,
}: {
  item: WorkSample;
  contain?: boolean;
}) {
  const [imgError, setImgError] = useState(false);

  if (item.image && !imgError) {
    return (
      <div className="relative h-full w-full overflow-hidden">
        <Image
          src={item.image}
          alt={`${item.title} — ${item.category}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={
            contain
              ? "bg-secondary/40 object-contain"
              : "object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
          }
        />
      </div>
    );
  }

  if (item.variant === "seo-growth") {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#0f172a] p-5 text-white transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[11px] text-slate-400">Organic Search Growth</p>
            <p className="mt-1 font-mono text-2xl font-semibold tabular-nums">
              +318%
            </p>
          </div>
          <span className="font-mono text-xs tabular-nums text-sky-300">
            412 Top-3 Keywords
          </span>
        </div>
        <svg
          viewBox="0 0 320 110"
          className="my-2 h-28 w-full"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="workSeoGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0 98 C 45 92, 80 86, 120 70 C 160 54, 195 50, 235 28 C 268 12, 292 10, 320 6 L 320 110 L 0 110 Z"
            fill="url(#workSeoGrad)"
          />
          <path
            d="M0 98 C 45 92, 80 86, 120 70 C 160 54, 195 50, 235 28 C 268 12, 292 10, 320 6"
            fill="none"
            stroke="#60a5fa"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
        <div className="flex items-center justify-between border-t border-slate-800 pt-2.5 text-[11px] text-slate-400">
          <span>Technical SEO · Schema · Content</span>
          <span className="font-mono tabular-nums text-white">99/100 CWV</span>
        </div>
      </div>
    );
  }

  if (item.variant === "paid-search") {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#eef2f7] p-5 text-slate-900 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-medium text-slate-500">
            Paid Search Funnel
          </span>
          <span className="font-mono text-xs font-semibold tabular-nums text-slate-900">
            4.8× ROAS
          </span>
        </div>
        <div className="grid grid-cols-12 gap-2.5 py-2">
          <div className="col-span-7 flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-3">
            <span className="text-[10px] font-medium text-slate-500">
              Sponsored · Landing Page
            </span>
            <p className="mt-1 text-xs font-semibold leading-snug text-slate-900">
              Enterprise Treasury Automation
            </p>
            <span className="mt-2 w-fit rounded bg-primary px-2 py-0.5 text-[10px] font-medium text-primary-foreground">
              Compare Yield
            </span>
          </div>
          <div className="col-span-5 flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-3">
            <span className="text-[10px] text-slate-500">Cost / SQL</span>
            <div className="flex items-end gap-2 pt-2">
              <div className="h-14 flex-1 rounded-t bg-slate-200" />
              <div className="h-8 flex-1 rounded-t bg-primary" />
            </div>
            <span className="mt-1 font-mono text-[10px] font-medium tabular-nums">
              $2.1M Pipeline
            </span>
          </div>
        </div>
        <div className="flex items-center justify-between text-[11px] text-slate-500">
          <span>Google Search · LinkedIn</span>
          <span className="font-mono tabular-nums text-slate-800">9.4% CVR</span>
        </div>
      </div>
    );
  }

  if (item.variant === "email-marketing") {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#efeae2] p-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]">
        <div className="grid h-full w-full grid-cols-3 gap-2">
          {[
            {
              step: "01 Welcome",
              title: "Roast Profile",
              stat: "52% Open",
              dark: true,
            },
            {
              step: "02 Guide",
              title: "Brew Ratios",
              stat: "46% Open",
              dark: false,
            },
            {
              step: "03 Reorder",
              title: "Fresh Batch",
              stat: "38% Rev",
              dark: false,
            },
          ].map((panel) => (
            <div
              key={panel.step}
              className={`flex flex-col justify-between rounded-lg p-2.5 shadow-xs ${
                panel.dark
                  ? "bg-[#1c1917] text-stone-100"
                  : "border border-stone-200 bg-white text-stone-900"
              }`}
            >
              <span className="text-[9px] opacity-70">{panel.step}</span>
              <div className="space-y-1.5">
                <div className="h-10 rounded bg-current/10" />
                <p className="font-serif text-xs leading-tight">{panel.title}</p>
              </div>
              <span className="font-mono text-[9px] tabular-nums opacity-80">
                {panel.stat}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-center bg-slate-100 p-6 text-center">
      <span className="font-serif text-lg italic text-slate-700">
        {item.title}
      </span>
    </div>
  );
}
