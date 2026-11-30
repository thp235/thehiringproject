"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PassportIcon, HandshakeIcon, SkylineIcon } from "@/components/ui/icons";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { viewportOnce } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

type Token =
  | { type: "word"; value: string }
  | { type: "icon"; icon: "passport" | "handshake" | "skyline" };

const tokens: Token[] = [
  { type: "word", value: "Getting" },
  { type: "word", value: "a" },
  { type: "word", value: "job" },
  { type: "word", value: "isn't" },
  { type: "word", value: "just" },
  { type: "word", value: "about" },
  { type: "word", value: "having" },
  { type: "word", value: "a" },
  { type: "word", value: "degree." },
  { type: "icon", icon: "passport" },
  { type: "word", value: "It's" },
  { type: "word", value: "about" },
  { type: "word", value: "knowing" },
  { type: "word", value: "how" },
  { type: "word", value: "to" },
  { type: "word", value: "position" },
  { type: "word", value: "yourself," },
  { type: "icon", icon: "handshake" },
  { type: "word", value: "communicate" },
  { type: "word", value: "your" },
  { type: "word", value: "value" },
  { type: "icon", icon: "skyline" },
  { type: "word", value: "and" },
  { type: "word", value: "approach" },
  { type: "word", value: "the" },
  { type: "word", value: "right" },
  { type: "word", value: "opportunities." },
];

const iconMap = { passport: PassportIcon, handshake: HandshakeIcon, skyline: SkylineIcon };
type IconName = keyof typeof iconMap;

function InlineIcon({ icon }: { icon: IconName }) {
  const Icon = iconMap[icon];
  return (
    <span className="mx-1.5 inline-flex h-[1em] w-[1em] -translate-y-[0.1em] items-center justify-center rounded-full bg-cobalt align-middle">
      <Icon className="h-[0.6em] w-[0.6em] text-white" />
    </span>
  );
}

const mobileLines: Token[][] = [
  tokens.slice(0, 10), // "Getting ... degree." [passport]
  tokens.slice(10, 18), // "It's ... yourself," [handshake]
  tokens.slice(18), // "communicate ... opportunities."
];

function RenderTokens({ list }: { list: Token[] }) {
  return (
    <>
      {list.map((token, i) =>
        token.type === "icon" ? (
          <InlineIcon key={i} icon={token.icon} />
        ) : (
          <span key={i}>{token.value} </span>
        )
      )}
    </>
  );
}

export function StatementScene() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<HTMLSpanElement[]>([]);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;

    // Pin + scrub only at desktop widths — on phones/tablets this section
    // renders the simple stacked-line version below instead (no GSAP).
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const words = wordRefs.current.filter(Boolean);
      if (words.length === 0) return;

      const ctx = gsap.context(() => {
        gsap.set(words, { opacity: 0.12 });
        gsap.to(words, {
          opacity: 1,
          stagger: 0.04,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
            pin: true,
            pinSpacing: true,
          },
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [reduced]);

  let wordIndex = 0;

  return (
    <>
      {/* Desktop: pinned, scrubbed, word-by-word */}
      <section
        ref={sectionRef}
        className="relative hidden overflow-hidden bg-navy px-6 py-32 text-white lg:block lg:px-10"
      >
        <p className="relative mx-auto max-w-4xl text-center text-[clamp(1.75rem,4vw,3rem)] font-semibold leading-snug tracking-tightest">
          {tokens.map((token, i) => {
            if (token.type === "icon") return <InlineIcon key={i} icon={token.icon} />;
            const idx = wordIndex++;
            return (
              <span
                key={i}
                ref={(el) => {
                  if (el) wordRefs.current[idx] = el;
                }}
              >
                {token.value}{" "}
              </span>
            );
          })}
        </p>
      </section>

      {/* Mobile / tablet: no pin — simple line-by-line reveal */}
      <section className="overflow-x-clip bg-navy px-5 py-20 text-white sm:px-6 md:px-10 lg:hidden">
        <div className="mx-auto max-w-2xl space-y-3 text-center text-[clamp(1.5rem,6vw,2.25rem)] font-semibold leading-snug tracking-tightest">
          {mobileLines.map((line, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: reduced ? 0 : 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: reduced ? 0.2 : 0.5, delay: reduced ? 0 : i * 0.12 }}
            >
              <RenderTokens list={line} />
            </motion.p>
          ))}
        </div>
      </section>
    </>
  );
}
