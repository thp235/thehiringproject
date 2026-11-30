"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isTouch = window.matchMedia("(pointer: coarse)").matches;

    // Lenis overrides native scroll physics, which fights touch scrolling
    // and momentum on phones/tablets — keep native scroll there.
    const useLenis = !prefersReduced && !isTouch;

    let lenis: Lenis | null = null;
    let update: ((time: number) => void) | null = null;

    if (useLenis) {
      lenis = new Lenis({
        lerp: 0.1,
        smoothWheel: true,
      });

      lenis.on("scroll", ScrollTrigger.update);

      update = (time: number) => lenis!.raf(time * 1000);
      gsap.ticker.add(update);
      gsap.ticker.lagSmoothing(0);
    }

    // Same-page #anchor links (nav, CTAs, footer) need to be driven through
    // Lenis explicitly — a native hash jump moves the real scroll position,
    // but Lenis doesn't know that happened and fights it back on the next
    // frame, so links to #how-it-works etc. appeared to do nothing.
    function handleAnchorClick(event: MouseEvent) {
      const anchor = (event.target as HTMLElement)?.closest("a[href^='#']");
      if (!(anchor instanceof HTMLAnchorElement)) return;

      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;

      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (!target) return;

      event.preventDefault();
      event.stopImmediatePropagation();

      if (lenis) {
        // Lenis reads `scroll-margin-top` off the target itself (see
        // globals.css) to clear the sticky nav, so no extra offset here.
        lenis.scrollTo(target, { duration: 1.2 });
      } else {
        target.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "start" });
      }

      if (history.pushState) {
        history.pushState(null, "", hash);
      }
    }

    // Capture phase so this runs before Next.js Link's own click handler.
    document.addEventListener("click", handleAnchorClick, true);

    return () => {
      document.removeEventListener("click", handleAnchorClick, true);
      if (lenis && update) {
        gsap.ticker.remove(update);
        lenis.destroy();
      }
    };
  }, []);

  return <>{children}</>;
}
