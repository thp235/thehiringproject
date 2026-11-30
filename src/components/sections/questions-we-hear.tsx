"use client";

import { motion } from "framer-motion";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SplitHeadline } from "@/components/ui/split-headline";
import { viewportOnce } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { questionsWeHear, questionsClosingLine } from "@/data/content";

export function QuestionsWeHear() {
  const reduced = usePrefersReducedMotion();

  return (
    <section className="overflow-x-clip px-5 py-16 sm:px-6 sm:py-20 md:px-10 lg:py-32">
      <div className="mx-auto max-w-4xl text-center">
        <Eyebrow>Sound familiar?</Eyebrow>
        <SplitHeadline
          as="h2"
          segments={["The questions we hear", "every day."]}
          className="mx-auto mt-4 text-heading font-bold"
        />
      </div>

      <div className="mx-auto mt-12 flex max-w-3xl flex-col gap-4">
        {questionsWeHear.map((question, index) => (
          <motion.div
            key={question}
            initial={
              reduced
                ? { opacity: 0 }
                : { opacity: 0, y: 24, filter: "blur(10px)" }
            }
            whileInView={
              reduced
                ? { opacity: 1 }
                : { opacity: 1, y: 0, filter: "blur(0px)" }
            }
            viewport={viewportOnce}
            transition={{ duration: reduced ? 0.2 : 0.6, delay: index * 0.1 }}
            className="rounded-card-lg bg-card p-6 shadow-card sm:p-8"
          >
            <p className="text-[clamp(1.375rem,4vw,1.75rem)] font-bold leading-snug tracking-tightest text-ink">
              {question}
            </p>
          </motion.div>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={viewportOnce}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mx-auto mt-10 max-w-xl text-center text-base text-ink/60"
      >
        {questionsClosingLine}
      </motion.p>
    </section>
  );
}
