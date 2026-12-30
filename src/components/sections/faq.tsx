import { Eyebrow } from "@/components/ui/eyebrow";
import { SplitHeadline } from "@/components/ui/split-headline";
import { faqItems } from "@/data/content";

export function FAQ() {
  return (
    <section id="faq" className="overflow-x-clip px-5 py-16 sm:px-6 sm:py-20 md:px-10 lg:py-32">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <Eyebrow>FAQ</Eyebrow>
          <SplitHeadline
            as="h2"
            segments={["Questions,", "answered."]}
            accentSegments={["answered."]}
            className="mx-auto mt-4 text-heading font-bold"
          />
        </div>

        <div className="mt-10 flex flex-col divide-y divide-ink/8">
          {faqItems.map((item) => (
            <div key={item.id} className="py-7 first:pt-0">
              <h3 className="text-[1.1rem] font-bold text-cobalt">{item.question}</h3>
              <p className="mt-3 text-base leading-relaxed text-ink/70">{item.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
