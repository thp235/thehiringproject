"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SplitHeadline } from "@/components/ui/split-headline";
import { icons, CheckIcon, ChevronDownIcon } from "@/components/ui/icons";
import { MockPhoto } from "@/components/ui/mock-photo";
import {
  AssessmentScoreMock,
  ChecklistMock,
  ResumeBeforeAfterMock,
  LinkedInHeaderMock,
  MessageThreadMock,
} from "@/components/ui/mock-ui-cards";
import { viewportOnce } from "@/lib/motion";
import { jobReadyProgramSteps, jobReadyProgramTabs, whatYouGetItems } from "@/data/content";

const stepVisuals: Record<string, React.ReactNode> = {
  assessment: <AssessmentScoreMock />,
  "gap-analysis": <ChecklistMock />,
  resume: <ResumeBeforeAfterMock />,
  linkedin: <LinkedInHeaderMock />,
  "recruiter-strategy": <MessageThreadMock />,
  // MOCK — replace with a real photo (Unsplash/Pexels: "online job interview woman headset")
  interviews: (
    <MockPhoto
      alt="[MOCK — replace] Woman wearing a headset in an online job interview"
      searchTerm="online job interview woman headset"
    />
  ),
};

export function JobReadyProgram() {
  const [activeTab, setActiveTab] = useState<(typeof jobReadyProgramTabs)[number]["id"]>(
    "program"
  );
  const [expandedStep, setExpandedStep] = useState<string | null>(null);

  return (
    <section id="how-it-works" className="overflow-x-clip px-5 py-16 sm:px-6 sm:py-20 md:px-10 lg:py-32">
      <div className="mx-auto max-w-7xl text-center">
        <Eyebrow>The Job Ready Program</Eyebrow>
        <SplitHeadline
          as="h2"
          segments={["From where you are to", "job-ready."]}
          accentSegments={["job-ready."]}
          className="mx-auto mt-4 max-w-3xl text-heading font-bold"
        />
        <p className="mx-auto mt-5 max-w-2xl text-base text-ink/70">
          A structured, step-by-step program that takes you from uncertain to
          prepared, with a clear strategy at every stage.
        </p>
      </div>

      {/* Desktop / large tablet: tabbed folder panel + cascading grid */}
      <div className="mx-auto mt-16 hidden max-w-7xl gap-10 lg:grid lg:grid-cols-[220px_1fr] lg:gap-16">
        <IconCluster />
        <TabPanel activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>

      {/* Mobile / tablet: sticky segmented control + vertical accordion */}
      <div className="mt-10 lg:hidden">
        <div className="sticky top-16 z-30 -mx-5 bg-paper/95 px-5 py-3 backdrop-blur-sm sm:-mx-6 sm:px-6 md:-mx-10 md:px-10">
          <SegmentedControl activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>

        {activeTab === "program" ? (
          <div className="mt-5 flex flex-col gap-3">
            {jobReadyProgramSteps.map((step) => {
              const isOpen = expandedStep === step.id;
              return (
                <div
                  key={step.id}
                  className="overflow-hidden rounded-card border border-ink/5 bg-card"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedStep(isOpen ? null : step.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center gap-4 p-4 text-left"
                  >
                    <div className="h-14 w-20 shrink-0 overflow-hidden rounded-lg">
                      {stepVisuals[step.id]}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-cobalt">{step.number}</p>
                      <p className="text-base font-semibold text-ink">{step.title}</p>
                    </div>
                    <ChevronDownIcon
                      className={`h-5 w-5 shrink-0 text-ink/40 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="px-4 pb-4 text-sm leading-relaxed text-ink/60">
                          {step.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        ) : (
          <ul className="mt-5 flex flex-col gap-3">
            {whatYouGetItems.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 rounded-card border border-ink/5 bg-card p-4"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cobalt-pale text-navy">
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                <span className="text-sm font-medium text-ink">{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

function SegmentedControl({
  activeTab,
  setActiveTab,
}: {
  activeTab: string;
  setActiveTab: (id: (typeof jobReadyProgramTabs)[number]["id"]) => void;
}) {
  return (
    <div className="flex rounded-full bg-ink/5 p-1">
      {jobReadyProgramTabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => setActiveTab(tab.id)}
          className={`flex-1 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${
            activeTab === tab.id ? "bg-navy text-white" : "text-ink/60"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

const clusterIcons = [
  "resume",
  "linkedin",
  "compass",
  "handshake",
  "microphone",
  "briefcase",
] as const;

const scatter = [
  { x: -40, y: -60, rotate: -18 },
  { x: 50, y: -30, rotate: 12 },
  { x: -70, y: 20, rotate: 8 },
  { x: 30, y: 60, rotate: -10 },
  { x: -20, y: -90, rotate: 20 },
  { x: 70, y: 10, rotate: -14 },
];

function IconCluster() {
  return (
    <div className="relative mx-auto hidden h-56 w-56 lg:block" aria-hidden>
      {clusterIcons.map((name, index) => {
        const Icon = icons[name];
        const from = scatter[index % scatter.length];
        const col = index % 3;
        const row = Math.floor(index / 3);
        return (
          <motion.span
            key={name}
            initial={{ x: from.x, y: from.y, rotate: from.rotate, opacity: 0 }}
            whileInView={{ x: col * 64 - 64, y: row * 64 - 32, rotate: 0, opacity: 1 }}
            viewport={viewportOnce}
            transition={{ duration: 0.7, delay: index * 0.05, ease: "easeOut" }}
            className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ink/10 bg-card text-navy shadow-card"
          >
            <Icon className="h-5 w-5" />
          </motion.span>
        );
      })}
    </div>
  );
}

function TabPanel({
  activeTab,
  setActiveTab,
}: {
  activeTab: string;
  setActiveTab: (id: (typeof jobReadyProgramTabs)[number]["id"]) => void;
}) {
  return (
    <div className="rounded-card-lg bg-card p-6 shadow-card sm:p-10">
      <div className="mb-8 flex gap-2">
        {jobReadyProgramTabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
              activeTab === tab.id ? "bg-navy text-white" : "bg-paper text-ink/60 hover:text-ink"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {activeTab === "program" ? (
          <motion.div
            key="program"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {jobReadyProgramSteps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: -24, y: 24, rotate: -4 }}
                whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
                viewport={viewportOnce}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                className="rounded-card border border-ink/5 bg-paper p-5"
              >
                <div className="h-20 w-28 overflow-hidden rounded-lg">{stepVisuals[step.id]}</div>
                <p className="mt-4 text-xs font-semibold text-cobalt">{step.number}</p>
                <h3 className="mt-1 text-base font-semibold text-ink">{step.title}</h3>
                <p className="mt-1.5 text-sm text-ink/60">{step.description}</p>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.ul
            key="what-you-get"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 gap-3 sm:grid-cols-2"
          >
            {whatYouGetItems.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 rounded-card border border-ink/5 bg-paper p-4"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cobalt-pale text-navy">
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                <span className="text-sm font-medium text-ink">{item}</span>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
