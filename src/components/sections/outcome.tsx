import { Eyebrow } from "@/components/ui/eyebrow";

const outcomes = [
  "Forwarding your signed offer letter to your mum — this time without lying about the title",
  "Deleting SEEK off your phone",
  "Starting Monday at a Telstra-tier company in the role you actually trained for",
  `Watching your batchmate\u2019s "new role" post and not muting it this time`,
  "Coaching someone else through what you just finished",
];

export function Outcome() {
  return (
    <section className="overflow-x-clip px-5 py-16 sm:px-6 sm:py-20 md:px-10 lg:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <Eyebrow>Your outcome</Eyebrow>
        <h2 className="mt-4 text-3xl font-bold leading-[1.15] tracking-[-0.02em] text-ink sm:text-4xl lg:text-5xl">
          8 weeks from now, you could be…
        </h2>
      </div>

      <ul className="mx-auto mt-10 max-w-xl space-y-5">
        {outcomes.map((item, i) => (
          <li key={i} className="flex items-start gap-4 text-[1.1rem] leading-[1.6] text-ink/80">
            <span className="mt-[0.35em] h-2 w-2 shrink-0 rounded-full bg-cobalt" aria-hidden />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
