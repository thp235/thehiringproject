"use client";

import { motion } from "framer-motion";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SplitHeadline } from "@/components/ui/split-headline";
import { viewportOnce } from "@/lib/motion";
import { ourStory } from "@/data/content";

function FadeBlock({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.6, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function OurStory() {
  const { whereItBegan, quotes, pattern, moment, whereWeAreGoing } = ourStory;

  return (
    <section
      id="our-story"
      className="overflow-x-clip px-5 py-16 sm:px-6 sm:py-20 md:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-3xl text-center">
        <Eyebrow>{ourStory.eyebrow}</Eyebrow>
        <SplitHeadline
          as="h2"
          segments={["Talent is everywhere.", "Positioning is", "the difference."]}
          accentSegments={["Positioning is", "the difference."]}
          className="mx-auto mt-4 text-heading font-bold"
        />
        <p className="mx-auto mt-6 max-w-xl text-base text-ink/70">{ourStory.intro}</p>
      </div>

      <div className="mx-auto mt-16 max-w-2xl">
        <FadeBlock>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-cobalt-hover">
            {whereItBegan.heading}
          </h3>
          <div className="mt-4 space-y-4 text-base leading-relaxed text-ink/70">
            {whereItBegan.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </FadeBlock>
      </div>

      <div className="mx-auto mt-16 max-w-4xl text-center">
        <FadeBlock>
          <h3 className="eyebrow text-cobalt-hover">{quotes.heading}</h3>
          <p className="mt-3 text-2xl font-bold tracking-tightest text-ink sm:text-3xl">
            {quotes.subheading}
          </p>
        </FadeBlock>
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {quotes.items.map((quote, i) => (
            <FadeBlock
              key={i}
              delay={i * 0.08}
              className="rounded-card-lg bg-card p-6 text-left shadow-card"
            >
              <p className="text-lg leading-snug text-ink/80">&ldquo;{quote}&rdquo;</p>
            </FadeBlock>
          ))}
        </div>
        <FadeBlock delay={0.3} className="mt-10">
          <p className="font-accent mx-auto max-w-xl text-2xl text-navy sm:text-3xl">
            {quotes.closingLine}
          </p>
        </FadeBlock>
      </div>

      <div className="mx-auto mt-20 max-w-5xl text-center">
        <FadeBlock>
          <h3 className="eyebrow text-cobalt-hover">{pattern.heading}</h3>
          <p className="mx-auto mt-3 max-w-2xl text-2xl font-bold tracking-tightest text-ink sm:text-3xl">
            {pattern.intro}
          </p>
        </FadeBlock>
        <div className="mt-10 grid grid-cols-1 gap-5 text-left sm:grid-cols-2 lg:grid-cols-4">
          {pattern.reasons.map((reason, i) => (
            <FadeBlock
              key={reason.number}
              delay={i * 0.08}
              className="rounded-card-lg bg-card p-6 shadow-card"
            >
              <p className="font-accent text-2xl text-cobalt">{reason.number}</p>
              <h4 className="mt-2 text-base font-semibold text-ink">{reason.title}</h4>
              <p className="mt-1.5 text-sm text-ink/60">{reason.description}</p>
            </FadeBlock>
          ))}
        </div>
        <FadeBlock delay={0.3} className="mt-8">
          <p className="mx-auto max-w-xl text-base font-medium text-ink/70">
            {pattern.closingLine}
          </p>
        </FadeBlock>
      </div>

      <div className="mx-auto mt-20 max-w-2xl">
        <FadeBlock>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-cobalt-hover">
            {moment.heading}
          </h3>
          <div className="mt-4 space-y-4 text-base leading-relaxed text-ink/70">
            {moment.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </FadeBlock>

        <FadeBlock delay={0.15} className="mt-8 border-l-2 border-cobalt pl-5">
          <p className="font-accent text-2xl text-navy sm:text-3xl">{ourStory.pullQuote}</p>
        </FadeBlock>
      </div>

      <div className="mx-auto mt-20 max-w-3xl rounded-card-lg bg-navy px-6 py-10 text-center text-white sm:px-10">
        <FadeBlock>
          <p className="eyebrow text-white/60">{whereWeAreGoing.heading}</p>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/80">
            {whereWeAreGoing.body}
          </p>
        </FadeBlock>
      </div>
    </section>
  );
}
