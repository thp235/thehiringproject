import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { MobileEnquireBar } from "@/components/mobile-enquire-bar";
import { Hero } from "@/components/sections/hero";
import { PlacementLogos } from "@/components/sections/placement-logos";
import { QuestionsWeHear } from "@/components/sections/questions-we-hear";
import { Outcome } from "@/components/sections/outcome";
import { OurStory } from "@/components/sections/our-story";
import { JobReadyProgram } from "@/components/sections/job-ready-program";
import { Mechanism } from "@/components/sections/mechanism";
import { ValueStack } from "@/components/sections/value-stack";
import { ComparisonTable } from "@/components/sections/comparison-table";
import { Community } from "@/components/sections/community";
import { OurCoaches } from "@/components/sections/our-coaches";
import { Testimonials } from "@/components/sections/testimonials";
import { HowWeWork } from "@/components/sections/how-we-work";
import { Resources } from "@/components/sections/resources";
import { Guarantee } from "@/components/sections/guarantee";
import { WhatWeBelieve } from "@/components/sections/what-we-believe";
import { FAQ } from "@/components/sections/faq";
import { FinalCTA } from "@/components/sections/final-cta";
import { ExitIntentPopup } from "@/components/exit-intent-popup";

const siteUrl = "https://www.thehiringproject.co";

const schemaOrg = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "The Hiring Project",
      url: siteUrl,
      contactPoint: { "@type": "ContactPoint", telephone: "+61-3-4708-4182", contactType: "customer service", areaServed: "AU" },
    },
    {
      "@type": "LocalBusiness",
      "@id": `${siteUrl}/#localbusiness`,
      name: "The Hiring Project",
      url: siteUrl,
      telephone: "+61-3-4708-4182",
      email: "support@thehiringproject.co",
      address: { "@type": "PostalAddress", streetAddress: "Collins Square, Docklands", addressLocality: "Melbourne", addressRegion: "VIC", postalCode: "3008", addressCountry: "AU" },
      areaServed: { "@type": "Country", name: "Australia" },
      priceRange: "$$",
    },
    {
      "@type": "Service",
      name: "Job Ready Program",
      provider: { "@id": `${siteUrl}/#organization` },
      description: "An 8-week career coaching program for international professionals seeking corporate roles in Australia.",
      offers: { "@type": "Offer", price: "990", priceCurrency: "AUD", url: `${siteUrl}/book` },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        { "@type": "Question", name: "Do you guarantee a job?", acceptedAnswer: { "@type": "Answer", text: "No. If you complete every step in your first 30 days without a callback, we keep coaching at no extra cost." } },
        { "@type": "Question", name: "How much does it cost?", acceptedAnswer: { "@type": "Answer", text: "Programs start from A$990." } },
        { "@type": "Question", name: "How long does it take?", acceptedAnswer: { "@type": "Answer", text: "The full Job Ready Program runs 8 weeks. Most clients get callbacks within 3 weeks." } },
        { "@type": "Question", name: "Do I need to be in Australia already?", acceptedAnswer: { "@type": "Answer", text: "You need valid Australian work rights. We can speak offshore but start only once you've arrived." } },
        { "@type": "Question", name: "Which industries do you cover?", acceptedAnswer: { "@type": "Answer", text: "Technology, data, business, finance, engineering, marketing, healthcare, and other corporate roles." } },
      ],
    },
  ],
};

export default function Home() {
  return (
    <>
      {/* JSON-LD schema — Next.js App Router hoists server-rendered scripts */}
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
      />
      <Nav />
      <main>
        {/* 1. Hero */}
        <Hero />
        {/* 2 + 4. Results strip / Employer logo strip */}
        <PlacementLogos />
        {/* 5. Is this you? — pain points */}
        <QuestionsWeHear />
        {/* 6. 8 weeks from now — outcome */}
        <Outcome />
        {/* 7. Why good candidates get ignored — our story */}
        <OurStory />
        {/* 8. The Job Ready System */}
        <JobReadyProgram />
        {/* 9. Why this works when nothing else did */}
        <Mechanism />
        {/* 10. What's inside the Job Ready Program */}
        <ValueStack />
        {/* 11. How we compare */}
        <ComparisonTable />
        {/* 12. Community */}
        <Community />
        {/* 13. Meet your industry mentors */}
        <OurCoaches />
        {/* 14. Client results */}
        <Testimonials />
        {/* 15. How it works */}
        <HowWeWork />
        {/* 16. Free resources */}
        <Resources />
        {/* 17. Our promise — guarantee */}
        <Guarantee />
        {/* 18. What we do and what we don't */}
        <WhatWeBelieve />
        {/* 19. FAQ */}
        <FAQ />
        {/* 20. Final CTA */}
        <FinalCTA />
      </main>
      <Footer />
      <MobileEnquireBar />
      <ExitIntentPopup />
    </>
  );
}
