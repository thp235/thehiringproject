"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SplitHeadline } from "@/components/ui/split-headline";
import { PillButton } from "@/components/ui/pill-button";
import { FloatingTag } from "@/components/ui/floating-tag";
import { MockPhoto } from "@/components/ui/mock-photo";
import { viewportOnce } from "@/lib/motion";
import { useEnquiry } from "@/lib/enquiry-context";
import { founderStory, founder } from "@/data/content";

export function WhyIStartedThis() {
  const { open } = useEnquiry();
  const [expanded, setExpanded] = useState(false);
  const firstParagraphs = founderStory.paragraphs.slice(0, 3);
  const restParagraphs = founderStory.paragraphs.slice(3);

  return (
    <section
      id="why-i-started-this"
      className="overflow-x-clip px-5 py-16 sm:px-6 sm:py-20 md:px-10 lg:py-32"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12 lg:grid lg:grid-cols-[1fr_1.4fr] lg:items-start lg:gap-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6 }}
          className="relative mx-auto w-full max-w-[280px] sm:max-w-[360px] lg:sticky lg:top-24 lg:max-w-none"
        >
          <div className="aspect-[4/5] w-full">
            {/* [FOUNDER PHOTO] MOCK — replace with the founder's real portrait */}
            <MockPhoto
              alt="[FOUNDER PHOTO] — replace with the founder's real portrait"
              searchTerm="founder portrait, neutral background"
              tone="navy"
            />
          </div>
          <div className="absolute -bottom-4 left-4">
            <FloatingTag tone="navy" delay={0.3}>
              {founder.name}, {founder.role.split(",")[0]}
            </FloatingTag>
          </div>
        </motion.div>

        <div>
          <Eyebrow>Why I started this</Eyebrow>
          <SplitHeadline
            as="h2"
            segments={["Talent is everywhere.", "Positioning is", "the difference."]}
            accentSegments={["Positioning is", "the difference."]}
            className="mt-4 text-heading font-bold"
          />

          <div className="mt-6 space-y-4 text-base leading-relaxed text-ink/70">
            {firstParagraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
            <div className={`space-y-4 ${expanded ? "block" : "hidden"} lg:block`}>
              {restParagraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </div>

          {!expanded && (
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="mt-4 text-sm font-semibold text-cobalt-hover underline underline-offset-4 lg:hidden"
            >
              Read the full story
            </button>
          )}

          <blockquote className="mt-8 border-l-2 border-cobalt pl-5">
            <p className="font-accent text-[clamp(1.5rem,4vw,1.75rem)] text-navy">
              &ldquo;{founderStory.pullQuote}&rdquo;
            </p>
          </blockquote>

          <p className="mt-4 text-sm font-medium text-ink/70">{founderStory.signature}</p>

          <div className="mt-8">
            <PillButton onClick={() => open()}>Enquire now</PillButton>
          </div>
        </div>
      </div>
    </section>
  );
}
