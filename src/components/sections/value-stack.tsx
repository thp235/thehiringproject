import { Eyebrow } from "@/components/ui/eyebrow";
import { calendlyUrl } from "@/data/content";

const stackRows = [
  { component: "1:1 coaching calls (6 sessions with your assigned coach)", value: "A$1,500" },
  { component: "2 one-on-one industry mentor sessions", value: "A$600" },
  { component: "Full resume rebuild for Australian ATS", value: "A$400" },
  { component: "LinkedIn overhaul optimised for recruiters", value: "A$300" },
  { component: "Proof-of-work project build (portfolio piece in your target role)", value: "A$500" },
  { component: "Referral target list of 30 companies + outreach scripts", value: "A$400" },
  { component: "4 weeks of mock interviews until you're interview-ready", value: "A$500" },
  { component: "Community access for 6 months", value: "A$300" },
  { component: "Lifetime alumni network (ongoing referrals and intros)", value: "Priceless" },
];

export function ValueStack() {
  return (
    <section className="overflow-x-clip px-5 py-16 sm:px-6 sm:py-20 md:px-10 lg:py-24">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <Eyebrow>What you get</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold leading-[1.15] tracking-[-0.02em] text-ink sm:text-4xl lg:text-5xl">
            What&apos;s inside the Job Ready Program
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-ink/55">
            The full system. Every piece. See what you&apos;d be getting before you book the call.
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-card-lg border border-ink/8 bg-card">
          <table className="w-full">
            <thead>
              <tr className="border-b border-ink/8 bg-paper">
                <th className="px-6 py-4 text-left text-sm font-semibold text-ink">Component</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-ink">Value</th>
              </tr>
            </thead>
            <tbody>
              {stackRows.map((row, i) => (
                <tr key={i} className="border-b border-ink/5 last:border-0">
                  <td className="px-6 py-4 text-sm leading-snug text-ink/75">{row.component}</td>
                  <td className="px-6 py-4 text-right text-sm font-semibold text-ink/60 tabular-nums">
                    {row.value}
                  </td>
                </tr>
              ))}
              <tr className="border-b border-ink/8 bg-cobalt-pale">
                <td className="px-6 py-4 text-sm font-bold text-cobalt">Total value</td>
                <td className="px-6 py-4 text-right text-sm font-bold text-cobalt tabular-nums">
                  A$4,500+
                </td>
              </tr>
              <tr className="bg-navy">
                <td className="px-6 py-4 text-sm font-bold text-white">Your investment</td>
                <td className="px-6 py-4 text-right text-sm font-bold text-white tabular-nums">
                  From A$990
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="mt-5 text-center text-sm text-ink/45">
          Not sure which tier fits? The free 30-minute call includes a recommendation — or an honest
          "we're not the right help" if you'd be better served elsewhere.
        </p>

        <div className="mt-7 text-center">
          <a
            href={calendlyUrl}
            className="inline-flex items-center justify-center rounded-full bg-cobalt px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-cobalt-hover"
          >
            Book my free 30-minute call →
          </a>
        </div>
      </div>
    </section>
  );
}
