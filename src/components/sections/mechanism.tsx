import { Eyebrow } from "@/components/ui/eyebrow";

const pillars = [
  {
    id: "mentors",
    headline: "4 mentors who've hired the exact role you want",
    body: "Not career coaches reading a playbook. They've written the job spec you're applying to. They know what lands and what gets auto-rejected.",
  },
  {
    id: "proof",
    headline: `Proof of work replaces "no local experience"`,
    body: `A mini-project in your target role beats a resume tweak. Recruiters see it in 30 seconds. "No local experience" stops being the answer.`,
  },
  {
    id: "referrals",
    headline: "Referral-first outreach, not cold applications",
    body: "70% of corporate roles in Australia are filled through referrals. We build the map. You're not applying cold anymore.",
  },
  {
    id: "four-filters",
    headline: "All four filters, not one",
    body: "Resume, LinkedIn, local proof, referrals — recruiters apply all four as filters. Fixing one or two still leaves you invisible. We fix all four, in the right order.",
  },
];

export function Mechanism() {
  return (
    <section className="overflow-x-clip px-5 py-16 sm:px-6 sm:py-20 md:px-10 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>How it actually works</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold leading-[1.15] tracking-[-0.02em] text-ink sm:text-4xl lg:text-5xl">
            Why this works when nothing else did
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ink/60">
            Most career coaches hand you a nicer resume and a LinkedIn tune-up. That fixes one of four reasons you're being filtered out. We fix all four — with people who've actually hired the role you want.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p) => (
            <div
              key={p.id}
              className="rounded-card-lg border border-cobalt/20 bg-card p-8"
            >
              <h3 className="text-base font-bold leading-snug text-cobalt">{p.headline}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/70">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
