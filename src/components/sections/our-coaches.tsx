"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SplitHeadline } from "@/components/ui/split-headline";
import { PillButton } from "@/components/ui/pill-button";
import { viewportOnce } from "@/lib/motion";
import { coachesInfo, coaches, calendlyUrl } from "@/data/content";

export function OurCoaches() {
  return (
    <section id="coaches" className="overflow-x-clip px-5 py-16 sm:px-6 sm:py-20 md:px-10 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>{coachesInfo.eyebrow}</Eyebrow>
          <SplitHeadline
            as="h2"
            segments={["Learn from people who", "lead the industries", "you want to break into"]}
            accentSegments={["lead the industries"]}
            className="mx-auto mt-4 text-heading font-bold"
          />
          <div className="mx-auto mt-5 max-w-2xl space-y-3 text-base text-ink/70">
            {coachesInfo.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {coaches.map((coach, index) => (
            <motion.div
              key={coach.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group flex flex-col overflow-hidden rounded-card-lg bg-card shadow-card transition-shadow hover:shadow-card-hover"
            >
              <div className="relative aspect-square overflow-hidden bg-cobalt-pale">
                <Image
                  src={coach.image}
                  alt={coach.name}
                  fill
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-bold text-ink">{coach.name}</h3>
                <p className="mt-1 text-sm font-medium text-cobalt">{coach.title}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/60">
                  {coach.bio}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {coach.specialities.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-cobalt-pale px-2.5 py-1 text-[11px] font-semibold text-navy"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-14 text-center"
        >
          <PillButton href={calendlyUrl}>
            Book a free consultation
          </PillButton>
        </motion.div>
      </div>
    </section>
  );
}
