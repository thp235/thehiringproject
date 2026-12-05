"use client";

import Link from "next/link";
import { useRef, type MouseEvent, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { usePointerCoarse } from "@/lib/use-pointer-coarse";

type Variant = "primary" | "secondary" | "white";

type BaseProps = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
};

type PillButtonProps =
  | (BaseProps & { href: string; onClick?: never })
  | (BaseProps & { href?: undefined; onClick: () => void });

/** Pill button with a subtle magnetic pull toward the cursor on hover. */
export function PillButton(props: PillButtonProps) {
  const { children, variant = "primary", className = "" } = props;
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const reduced = usePrefersReducedMotion();
  const isTouch = usePointerCoarse();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 18 });
  const springY = useSpring(y, { stiffness: 200, damping: 18 });

  function handleMouseMove(event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) {
    if (reduced || isTouch || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = event.clientX - rect.left - rect.width / 2;
    const relY = event.clientY - rect.top - rect.height / 2;
    x.set(relX * 0.18);
    y.set(relY * 0.3);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  const base =
    "inline-flex items-center justify-center rounded-full px-7 py-3.5 text-[0.95rem] font-semibold tracking-tight transition-colors";
  const styles =
    variant === "primary"
      ? "bg-navy text-white hover:bg-navy-ink"
      : variant === "white"
        ? "bg-white text-navy hover:bg-white/90"
        : "bg-transparent text-ink underline underline-offset-4 decoration-ink/30 hover:text-cobalt hover:decoration-cobalt";

  return (
    <motion.span
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.98 }}
      className="inline-block"
    >
      {"href" in props && props.href ? (
        <Link
          ref={ref}
          href={props.href}
          {...(props.href.startsWith("http")
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className={`${base} ${styles} ${className}`}
        >
          {children}
        </Link>
      ) : (
        <button
          type="button"
          ref={ref}
          onClick={"onClick" in props ? props.onClick : undefined}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className={`${base} ${styles} ${className}`}
        >
          {children}
        </button>
      )}
    </motion.span>
  );
}
