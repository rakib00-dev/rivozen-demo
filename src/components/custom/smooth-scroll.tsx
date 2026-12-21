"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

const LenisContext = createContext<Lenis | null>(null);
const LenisMountedContext = createContext<boolean>(false);

export function useLenis() {
  return useContext(LenisContext);
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const alreadyMounted = useContext(LenisMountedContext);
  const pathname = usePathname();
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);

  useEffect(() => {
    if (alreadyMounted) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
      wheelMultiplier: 0.95,
    });

    setLenisInstance(lenis);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    const handleHashClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const id = href.slice(1);
      const el = document.getElementById(id);
      if (el) {
        e.preventDefault();
        lenis.scrollTo(el, { offset: -96, duration: 1.0 });
      }
    };

    document.addEventListener("click", handleHashClick);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener("click", handleHashClick);
      lenis.destroy();
      setLenisInstance(null);
    };
  }, [alreadyMounted]);

  useEffect(() => {
    if (alreadyMounted || !lenisInstance) return;
    if (!window.location.hash) {
      lenisInstance.scrollTo(0, { immediate: true });
    }
  }, [pathname, lenisInstance, alreadyMounted]);

  if (alreadyMounted) {
    return <>{children}</>;
  }

  return (
    <LenisMountedContext.Provider value={true}>
      <LenisContext.Provider value={lenisInstance}>
        {children}
      </LenisContext.Provider>
    </LenisMountedContext.Provider>
  );
}
