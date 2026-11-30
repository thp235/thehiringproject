"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { toolDockItems } from "@/data/content";

function DockIcon({ label, mouseX }: { label: string; mouseX: ReturnType<typeof useMotionValue<number>> }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  const distance = useTransform(mouseX, (value) => {
    if (reduced || !ref.current) return 0;
    const rect = ref.current.getBoundingClientRect();
    const center = rect.left + rect.width / 2;
    return value - center;
  });

  const scale = useTransform(distance, [-140, 0, 140], [1, 1.35, 1]);
  const springScale = useSpring(scale, { stiffness: 300, damping: 20 });

  return (
    <motion.div
      ref={ref}
      style={reduced ? undefined : { scale: springScale }}
      className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-2xl bg-card text-sm font-bold text-navy shadow-card lg:h-14 lg:w-14"
      title={label}
    >
      {label.slice(0, 2).toUpperCase()}
    </motion.div>
  );
}

export function ToolsDock() {
  const mouseX = useMotionValue(Infinity);

  return (
    <section className="overflow-x-clip px-5 py-16 sm:px-6 sm:py-20 md:px-10 lg:py-32">
      <div className="mx-auto max-w-3xl text-center">
        {/* Horizontal scroll row on mobile with a fade at both edges; no scroll needed once it fits (lg+). */}
        <div className="relative">
          <div
            onMouseMove={(event) => mouseX.set(event.clientX)}
            onMouseLeave={() => mouseX.set(Infinity)}
            className="mx-auto flex items-end gap-4 overflow-x-auto rounded-card-lg px-8 py-5 lg:w-fit lg:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {toolDockItems.map((tool) => (
              <DockIcon key={tool.id} label={tool.label} mouseX={mouseX} />
            ))}
          </div>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-paper to-transparent lg:hidden"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-paper to-transparent lg:hidden"
          />
        </div>
        <p className="mt-8 text-sm text-ink/60 sm:text-base">
          We help you master the tools employers actually use.
        </p>
      </div>
    </section>
  );
}
