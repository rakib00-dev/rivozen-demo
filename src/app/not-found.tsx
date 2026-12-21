"use client";

import { ArrowLeft, TriangleAlert } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/custom/reveal";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-[75vh] items-center justify-center px-4 pb-20 pt-36">
      <Reveal className="mx-auto max-w-lg text-center">
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-card text-foreground shadow-xs">
          <TriangleAlert className="h-7 w-7" />
        </div>
        <h1 className="text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          404 - Page{" "}
          <span className="font-serif italic font-normal text-primary-ink">
            Not Found
          </span>
        </h1>
        <p className="mt-3 text-base text-muted-foreground">
          Could not find the requested resource.
        </p>
        <div className="mt-8 flex justify-center">
          <Link
            href="/"
            className="group inline-flex h-12 items-center justify-center gap-1.5 rounded-xl bg-primary px-7 text-base font-medium text-primary-foreground transition-all duration-200 hover:-translate-y-0.5 hover:brightness-95"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
            Return Home
          </Link>
        </div>
      </Reveal>
    </main>
  );
}
