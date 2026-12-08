"use client";

import { useRef, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { SplitHeadline } from "@/components/ui/split-headline";
import { PillButton } from "@/components/ui/pill-button";
import { FloatingTag } from "@/components/ui/floating-tag";
import { MockPhoto } from "@/components/ui/mock-photo";
import {
  ResumeMock,
  LinkedInHeaderMock,
  CalendarInviteMock,
  AssessmentScoreMock,
  RecruiterMessageMock,
} from "@/components/ui/mock-ui-cards";
import { fanCard } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { usePointerCoarse } from "@/lib/use-pointer-coarse";
import { heroTags, calendlyUrl } from "@/data/content";

// MOCK — replace the two photo slots with real photos (Unsplash/Pexels)
const heroCardsDesktop = [
  <ResumeMock key="resume" />,
  <LinkedInHeaderMock key="linkedin" />,
  <CalendarInviteMock key="calendar" />,
  <AssessmentScoreMock key="assessment" />,
  <RecruiterMessageMock key="message" />,
  <MockPhoto
    key="photo-woman"
    alt="[MOCK — replace] Confident South Asian woman working on a laptop in an office"
    searchTerm="indian woman professional laptop office"
  />,
  <MockPhoto
    key="photo-man"
    alt="[MOCK — replace] South Asian man in a smart shirt, office portrait"
    searchTerm="indian man professional portrait office"
    tone="navy"
  />,
];

// Mobile fan: fewer cards, narrower spread, so nothing clips off screen.
const heroCardsMobile = [
  <ResumeMock key="resume" />,
  <LinkedInHeaderMock key="linkedin" />,
  <CalendarInviteMock key="calendar" />,
  <MockPhoto
    key="photo-woman"
    alt="[MOCK — replace] Confident South Asian woman working on a laptop in an office"
    searchTerm="indian woman professional laptop office"
  />,
  <MockPhoto
    key="photo-man"
    alt="[MOCK — replace] South Asian man in a smart shirt, office portrait"
    searchTerm="indian man professional portrait office"
    tone="navy"
  />,
];

export function Hero() {
  const reduced = usePrefersReducedMotion();
  const isTouch = usePointerCoarse();
  const ref = useRef<HTMLDivElement>(null);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRotateX = useSpring(rotateX, { stiffness: 120, damping: 16 });
  const springRotateY = useSpring(rotateY, { stiffness: 120, damping: 16 });

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    if (reduced || isTouch || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 10);
    rotateX.set(py * -10);
  }

  function handleMouseLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <section
      id="top"
      className="relative flex min-h-dvh flex-col justify-center overflow-x-clip px-5 pt-20 pb-16 sm:px-6 md:px-10 lg:min-h-0 lg:justify-start lg:pt-28 lg:pb-28"
    >
      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        <SplitHeadline
          as="h1"
          segments={["Your next", "career", "starts here."]}
          accentSegments={["career"]}
          className="text-hero font-bold text-ink"
        />
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-6 max-w-xl text-base text-ink/70 sm:text-lg"
        >
          Talent is everywhere. Knowing how to position it is what makes the
          difference. We help ambitious professionals become job-ready for
          careers in Australia.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.6 }}
          className="mt-8 flex w-full max-w-xs flex-col items-center gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-center sm:gap-4"
        >
          <PillButton href={calendlyUrl} className="w-full sm:w-auto">
            Book a free call
          </PillButton>
          <PillButton href="#how-it-works" variant="secondary">
            How it works
          </PillButton>
        </motion.div>
      </div>

      <div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ perspective: 1200 }}
        className="relative mx-auto mt-14 h-[220px] w-[85%] max-w-3xl sm:mt-20 sm:h-[340px] sm:w-full lg:h-[380px]"
      >
        {/* Mobile / tablet: 5 cards, narrow fan */}
        <motion.div className="relative mx-auto h-full w-[200px] lg:hidden">
          {heroCardsMobile.map((card, index) => {
            const variant = fanCard(index, heroCardsMobile.length, 8);
            return (
              <motion.div
                key={card.key}
                variants={variant}
                initial="hidden"
                animate="show"
                className="absolute left-0 top-0 h-[220px] w-[180px]"
              >
                {card}
              </motion.div>
            );
          })}
        </motion.div>

        {/* Desktop: full 7-card fan with mouse tilt */}
        <motion.div
          style={reduced || isTouch ? undefined : { rotateX: springRotateX, rotateY: springRotateY }}
          className="relative mx-auto hidden h-full w-[240px] lg:block"
        >
          {heroCardsDesktop.map((card, index) => {
            const variant = fanCard(index, heroCardsDesktop.length);
            return (
              <motion.div
                key={card.key}
                variants={variant}
                initial="hidden"
                animate="show"
                className="absolute left-0 top-0 h-[300px] w-[220px] origin-bottom"
                style={{ transformStyle: "preserve-3d" }}
              >
                {card}
              </motion.div>
            );
          })}
        </motion.div>

        <p className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[11px] text-ink/40">
          Illustrative example
        </p>

        {/* 2 floating tags on mobile, safely inset; all 4 from sm+ */}
        <div className="absolute left-0 top-0">
          <FloatingTag tone="navy" delay={1.0}>
            {heroTags[0]}
          </FloatingTag>
        </div>
        <div className="absolute right-0 top-0 hidden sm:block">
          <FloatingTag tone="cobalt" delay={1.2} duration={6}>
            {heroTags[1]}
          </FloatingTag>
        </div>
        <div className="absolute bottom-0 left-0 hidden sm:block lg:block">
          <FloatingTag tone="cobalt" delay={1.4} duration={5.5}>
            {heroTags[2]}
          </FloatingTag>
        </div>
        <div className="absolute bottom-0 right-0">
          <FloatingTag tone="navy" delay={1.6} duration={4.5}>
            {heroTags[3]}
          </FloatingTag>
        </div>
      </div>
    </section>
  );
}
