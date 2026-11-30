"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { SplitHeadline } from "@/components/ui/split-headline";
import { PortraitIcon } from "@/components/ui/icons";
import { viewportOnce } from "@/lib/motion";

const DESKTOP_COUNT = 24;
const MOBILE_COUNT = 12;
const TEXT_MARGIN = 56; // keep-clear gap around the measured headline block

type SafeZone = { halfW: number; halfH: number };

/** Pushes a point straight outward (same direction from centre) just far
 * enough to clear the given half-width/half-height rectangle, so avatars
 * never land on top of the headline — whatever size that text renders at. */
function clearSafeZone(x: number, y: number, safe: SafeZone) {
  const w = safe.halfW + TEXT_MARGIN;
  const h = safe.halfH + TEXT_MARGIN;
  const fx = w > 0 ? Math.abs(x) / w : 0;
  const fy = h > 0 ? Math.abs(y) / h : 0;
  const f = Math.max(fx, fy);
  if (f >= 1 || f === 0) return { x, y };
  const scale = 1 / f;
  return { x: x * scale, y: y * scale };
}

function seeded(index: number, total: number, safe: SafeZone) {
  const angle = (index / total) * Math.PI * 2;
  const radiusJitter = ((index * 37) % 50) / 100; // 0..0.5
  const radius = 220 + radiusJitter * 140;
  const size = 44 + ((index * 17) % 24);
  const rawX = Math.cos(angle) * radius;
  const rawY = Math.sin(angle) * radius * 0.6;
  const { x: finalX, y: finalY } = clearSafeZone(rawX, rawY, safe);
  // Fly in from further out along the same direction.
  const fromX = finalX * 2.4;
  const fromY = finalY * 2.4;
  return { finalX, finalY, fromX, fromY, size };
}

function PortraitThumb({ size, className = "" }: { size: number; className?: string }) {
  return (
    <span
      // MOCK — replace with a real photo (Unsplash/Pexels: "south asian professional headshot")
      aria-hidden
      style={{ width: size, height: size }}
      className={`flex items-center justify-center rounded-full bg-cobalt-pale text-navy/60 ring-4 ring-paper ${className}`}
    >
      <PortraitIcon className="h-1/2 w-1/2" />
    </span>
  );
}

export function Community() {
  const textRef = useRef<HTMLDivElement>(null);
  const [safe, setSafe] = useState<SafeZone>({ halfW: 260, halfH: 110 });

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    function measure() {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      setSafe({ halfW: rect.width / 2, halfH: rect.height / 2 });
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="overflow-x-clip px-5 py-16 sm:px-6 sm:py-20 md:px-10 lg:py-40">
      {/* Desktop / large tablet: scattered cloud converging around the headline */}
      <div className="relative mx-auto hidden h-[560px] max-w-5xl items-center justify-center lg:flex">
        {Array.from({ length: DESKTOP_COUNT }).map((_, index) => {
          const { finalX, finalY, fromX, fromY, size } = seeded(index, DESKTOP_COUNT, safe);
          return (
            <motion.div
              key={index}
              initial={{ x: fromX, y: fromY, opacity: 0 }}
              whileInView={{ x: finalX, y: finalY, opacity: 1 }}
              viewport={viewportOnce}
              transition={{ duration: 0.9, delay: (index % 8) * 0.04, ease: "easeOut" }}
              className="absolute"
            >
              <PortraitThumb size={size} />
            </motion.div>
          );
        })}

        <HeadlineBlock ref={textRef} />
      </div>

      {/* Mobile / tablet: headline, then two auto-scrolling portrait strips */}
      <div className="lg:hidden">
        <HeadlineBlock />
        <div className="mt-10 space-y-4">
          <div className="marquee-group overflow-x-clip">
            <div className="marquee-track flex w-max gap-4">
              {Array.from({ length: MOBILE_COUNT }).map((_, i) => (
                <PortraitThumb key={`row1-${i}`} size={56} />
              ))}
              {Array.from({ length: MOBILE_COUNT }).map((_, i) => (
                <PortraitThumb key={`row1dup-${i}`} size={56} />
              ))}
            </div>
          </div>
          <div className="marquee-group overflow-x-clip">
            <div
              className="marquee-track flex w-max gap-4"
              style={{ animationDirection: "reverse" }}
            >
              {Array.from({ length: MOBILE_COUNT }).map((_, i) => (
                <PortraitThumb key={`row2-${i}`} size={56} />
              ))}
              {Array.from({ length: MOBILE_COUNT }).map((_, i) => (
                <PortraitThumb key={`row2dup-${i}`} size={56} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const HeadlineBlock = ({ ref }: { ref?: React.Ref<HTMLDivElement> }) => {
  return (
    <div ref={ref} className="relative z-10 mx-auto max-w-xl text-center">
      <SplitHeadline
        as="h2"
        segments={["You're not", "doing", "this", "alone."]}
        accentSegments={["alone."]}
        className="text-heading font-bold"
      />
      <p className="mt-5 text-sm text-ink/60 sm:text-base">
        [MOCK — replace with real photos] A community of job seekers working
        through the same search, at the same time, with the same coach in
        their corner.
      </p>
    </div>
  );
};
