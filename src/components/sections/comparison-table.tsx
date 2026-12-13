"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SplitHeadline } from "@/components/ui/split-headline";
import { viewportOnce } from "@/lib/motion";
import { calendlyUrl } from "@/data/content";

type CellValue = string | "check" | "cta" | null;

const columns = [
  { label: "The Hiring Project", highlight: true },
  { label: "Doing it yourself", highlight: false },
  { label: "Recruitment agency", highlight: false },
  { label: "Other coaches", highlight: false },
];

const rows: { feature: string; cells: [CellValue, CellValue, CellValue, CellValue] }[] = [
  {
    feature: "Cost",
    cells: ["cta", "Free", "Free (employer pays)", "A$2,000–8,000"],
  },
  {
    feature: "Time to interviews",
    cells: ["4–8 weeks", "6+ months average", "Depends on open roles", "Varies widely"],
  },
  {
    feature: "1:1 industry mentors",
    cells: ["2 sessions included", null, null, "Rare"],
  },
  {
    feature: "Australian hiring focus",
    cells: ["Core specialty", "You figure it out", "Yes", "Usually generic"],
  },
  {
    feature: "Referral + outreach system",
    cells: ["check", null, null, "Rare"],
  },
  {
    feature: "Proof-of-work projects",
    cells: ["check", null, null, null],
  },
  {
    feature: "Mock interviews",
    cells: ["Unlimited", "Mirror only", "Phone screen only", "1–2 included"],
  },
  {
    feature: "Community support",
    cells: ["check", null, null, null],
  },
  {
    feature: "Visa advice",
    cells: ["We don't give it", null, "Sometimes", "Sometimes"],
  },
  {
    feature: "Works for",
    cells: ["You", "You", "The employer", "You"],
  },
];

function CheckMark() {
  return (
    <span className="inline-flex items-center justify-center gap-1.5 font-semibold text-cobalt">
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-cobalt/15">
        <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none">
          <path
            d="M2 6l3 3 5-5.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      Yes
    </span>
  );
}

function Cell({ value, isHighlight }: { value: CellValue; isHighlight: boolean }) {
  if (value === null) {
    return <span className="text-xl font-light text-ink/20">—</span>;
  }
  if (value === "check") {
    return <CheckMark />;
  }
  if (value === "cta") {
    return (
      <Link
        href={calendlyUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center rounded-full bg-cobalt px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-cobalt/90"
      >
        Talk to a mentor →
      </Link>
    );
  }
  return (
    <span className={isHighlight ? "font-semibold text-ink" : "text-ink/60"}>
      {value}
    </span>
  );
}

export function ComparisonTable() {
  return (
    <section className="overflow-x-clip px-5 py-16 sm:px-6 sm:py-20 md:px-10 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <Eyebrow>How we compare</Eyebrow>
          <SplitHeadline
            as="h2"
            segments={["The clearest decision", "you'll make this year."]}
            accentSegments={["you'll make this year."]}
            className="mx-auto mt-4 max-w-3xl text-heading font-bold"
          />
          <p className="mx-auto mt-5 max-w-2xl text-base text-ink/70">
            Three alternatives. One real question: who is it actually working for?
          </p>
        </motion.div>

        {/* Table — horizontally scrollable on small screens */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-12 overflow-x-auto rounded-card-lg shadow-card"
        >
          <table className="w-full min-w-[640px] border-collapse">
            <thead>
              <tr>
                {/* Feature label header */}
                <th
                  scope="col"
                  className="sticky left-0 z-10 bg-ink/5 px-5 py-5 text-left text-xs font-semibold uppercase tracking-widest text-ink/40 w-[200px]"
                >
                  Feature
                </th>

                {columns.map((col) => (
                  <th
                    key={col.label}
                    scope="col"
                    className={`w-[180px] px-5 py-5 text-center text-sm font-semibold transition-colors ${
                      col.highlight
                        ? "bg-cobalt text-white"
                        : "bg-ink/5 text-ink"
                    }`}
                  >
                    {col.highlight && (
                      <span className="mb-1 block text-[10px] font-bold uppercase tracking-widest text-cobalt-pale/80">
                        Recommended ✦
                      </span>
                    )}
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {rows.map((row, rowIdx) => {
                const isLast = rowIdx === rows.length - 1;
                const rowBg = "bg-card";

                return (
                  <tr
                    key={row.feature}
                    className={`${rowBg} ${!isLast ? "border-b border-ink/5" : ""}`}
                  >
                    <td
                      className={`sticky left-0 z-10 ${rowBg} px-5 py-4 text-sm font-semibold text-ink`}
                    >
                      {row.feature}
                    </td>

                    {row.cells.map((cell, cellIdx) => (
                      <td
                        key={cellIdx}
                        className={`px-5 py-4 text-center text-sm ${
                          columns[cellIdx].highlight ? "bg-cobalt/[0.04]" : ""
                        }`}
                      >
                        <Cell value={cell} isHighlight={columns[cellIdx].highlight} />
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </motion.div>

        {/* Caption */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mx-auto mt-6 max-w-2xl text-center text-sm italic text-ink/50"
        >
          "Recruiters only call when they already have a role that fits you. A coach fixes the reason no one's calling in the first place."
        </motion.p>
      </div>
    </section>
  );
}
