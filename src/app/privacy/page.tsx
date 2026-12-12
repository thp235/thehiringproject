import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How The Hiring Project collects, uses, and protects your personal information.",
};

function Section({
  id,
  number,
  title,
  children,
}: {
  id: string;
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <div className="flex gap-4">
        <span className="mt-0.5 shrink-0 font-mono text-xs text-cobalt/60">
          {number}
        </span>
        <div className="flex-1">
          <h2 className="text-lg font-semibold text-navy">{title}</h2>
          <div className="legal-body mt-3">{children}</div>
        </div>
      </div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <>
      <Nav />
      <main className="bg-paper pb-24 pt-32">
        <div className="mx-auto max-w-3xl px-5 sm:px-6">
          {/* Header */}
          <div className="mb-12">
            <p className="eyebrow text-cobalt">Legal</p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-navy sm:text-5xl">
              Privacy Policy
            </h1>
            <p className="mt-4 text-sm text-ink/50">
              Last updated: 1 January 2025 &nbsp;·&nbsp; Version 1.0
            </p>
          </div>

          {/* Team note */}
          <div className="mb-12 rounded-xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-900">
            <strong className="font-semibold">Team note:</strong> The following
            placeholders must be replaced before publishing:{" "}
            <code className="rounded bg-amber-100 px-1 font-mono text-xs">
              [LEGAL ENTITY NAME]
            </code>
            ,{" "}
            <code className="rounded bg-amber-100 px-1 font-mono text-xs">
              [ABN NUMBER]
            </code>
            ,{" "}
            <code className="rounded bg-amber-100 px-1 font-mono text-xs">
              [REGISTERED ADDRESS]
            </code>
            .
          </div>

          {/* Intro */}
          <div className="legal-body mb-12">
            <p>
              This Privacy Policy describes how <strong>[LEGAL ENTITY NAME]</strong>{" "}
              (ABN <strong>[ABN NUMBER]</strong>), trading as{" "}
              <strong>The Hiring Project</strong> (&ldquo;we&rdquo;,
              &ldquo;us&rdquo;, &ldquo;our&rdquo;), collects, uses, discloses,
              and manages your personal information in accordance with the{" "}
              <em>Privacy Act 1988</em> (Cth) and the Australian Privacy
              Principles (APPs).
            </p>
            <p>
              By using our website, services, or programs you consent to the
              practices described in this policy.
            </p>
          </div>

          <div className="space-y-10 divide-y divide-ink/8">
            <Section id="s1" number="01" title="Who we are">
              <p>
                The Hiring Project is a career coaching and professional
                development service based in Australia. We provide resume
                writing, LinkedIn optimisation, career strategy, and interview
                coaching services, primarily through our Job Ready Program.
              </p>
              <p>
                Our registered address is{" "}
                <strong>[REGISTERED ADDRESS]</strong>, Australia.
              </p>
              <p>
                For all privacy enquiries, contact us at{" "}
                <a href="mailto:support@thehiringproject.co">
                  support@thehiringproject.co
                </a>
                .
              </p>
            </Section>

            <Section id="s2" number="02" title="Information we collect">
              <p>
                We collect personal information that is reasonably necessary to
                deliver our services. This includes:
              </p>
              <ul>
                <li>
                  <strong>Identity and contact data:</strong> name, email
                  address, phone number, LinkedIn profile URL.
                </li>
                <li>
                  <strong>Career and professional data:</strong> current and
                  past employment, education, skills, resume documents,
                  LinkedIn profile content, career goals.
                </li>
                <li>
                  <strong>Programme data:</strong> quiz responses, session
                  notes, feedback, communication records.
                </li>
                <li>
                  <strong>Payment data:</strong> billing name, address, and
                  payment confirmation records (card details are processed by
                  our payment provider, not stored by us).
                </li>
                <li>
                  <strong>Technical data:</strong> IP address, browser type,
                  device information, pages visited, referring URLs, and
                  session duration, collected automatically when you visit our
                  website.
                </li>
                <li>
                  <strong>Communications:</strong> messages, emails, and other
                  correspondence you send us.
                </li>
              </ul>
              <p>
                We do not intentionally collect sensitive information (such as
                health, racial or ethnic origin, or financial account details
                beyond what is needed for payment processing).
              </p>
            </Section>

            <Section id="s3" number="03" title="How we collect information">
              <p>We collect information when you:</p>
              <ul>
                <li>fill in a form or quiz on our website;</li>
                <li>book a call or coaching session;</li>
                <li>purchase a programme or service;</li>
                <li>email, call, or message us;</li>
                <li>upload documents (e.g. your resume) for review;</li>
                <li>participate in coaching sessions; or</li>
                <li>visit and browse our website.</li>
              </ul>
              <p>
                We may also receive information about you from third parties
                such as LinkedIn, referral partners, or publicly available
                sources, where this is permitted by law.
              </p>
            </Section>

            <Section
              id="s4"
              number="04"
              title="How we use your information"
            >
              <p>
                We use your personal information for the following purposes:
              </p>
              <ul>
                <li>to deliver career coaching services and programmes;</li>
                <li>to respond to enquiries and provide customer support;</li>
                <li>to process payments and manage your account;</li>
                <li>
                  to send programme-related communications and updates;
                </li>
                <li>
                  to send marketing communications where you have consented
                  or where we have a legitimate interest (you can opt out at
                  any time);
                </li>
                <li>to improve our website, content, and services;</li>
                <li>to meet our legal and regulatory obligations; and</li>
                <li>to analyse usage trends and service effectiveness.</li>
              </ul>
              <p>
                We will only use your information for a purpose you would
                reasonably expect. We do not sell your personal information.
              </p>
            </Section>

            <Section
              id="s5"
              number="05"
              title="Legal bases for processing"
            >
              <p>
                We process your personal information on the following grounds:
              </p>
              <ul>
                <li>
                  <strong>Contract:</strong> processing is necessary to perform
                  the services you have requested.
                </li>
                <li>
                  <strong>Consent:</strong> where you have given clear consent
                  for a specific purpose (e.g. marketing emails, non-essential
                  cookies).
                </li>
                <li>
                  <strong>Legitimate interests:</strong> for website analytics,
                  service improvement, and fraud prevention, balanced against
                  your rights and expectations.
                </li>
                <li>
                  <strong>Legal obligation:</strong> where processing is
                  required by applicable law.
                </li>
              </ul>
            </Section>

            <Section id="s6" number="06" title="Cookies and tracking">
              <p>
                We use cookies and similar technologies to improve your
                experience on our website. For full details on the types of
                cookies we use, their purposes, and how to manage them, see our{" "}
                <Link href="/cookie-policy">Cookie Policy</Link>.
              </p>
              <p>
                You can manage your cookie preferences at any time by clicking
                &ldquo;Cookie Preferences&rdquo; in the footer of our website.
              </p>
            </Section>

            <Section
              id="s7"
              number="07"
              title="Disclosure of your information"
            >
              <p>
                We may share your personal information with:
              </p>
              <ul>
                <li>
                  <strong>Service providers:</strong> third parties who help us
                  operate our business, including payment processors, email
                  platforms, scheduling tools (e.g. Calendly), video
                  conferencing, cloud storage, and website analytics providers.
                  These parties are bound by confidentiality obligations and
                  may only use your information as directed by us.
                </li>
                <li>
                  <strong>Professional advisers:</strong> lawyers, accountants,
                  or auditors where required.
                </li>
                <li>
                  <strong>Regulatory authorities:</strong> government bodies or
                  law enforcement where required by law or to protect our legal
                  rights.
                </li>
                <li>
                  <strong>Business transfers:</strong> in connection with any
                  merger, acquisition, or sale of all or a portion of our
                  assets, subject to the acquiring party agreeing to protect
                  your personal information consistently with this policy.
                </li>
              </ul>
              <p>
                We do not sell, rent, or trade your personal information to
                third parties for their own marketing purposes.
              </p>
            </Section>

            <Section
              id="s8"
              number="08"
              title="Overseas disclosure"
            >
              <p>
                Some of our service providers are based outside Australia. By
                using our services, you acknowledge that your personal
                information may be transferred to, stored in, or processed in
                countries outside Australia, including the United States and
                the European Economic Area.
              </p>
              <p>
                We take reasonable steps to ensure overseas recipients protect
                your information in a manner consistent with the Australian
                Privacy Principles, including by entering into data processing
                agreements where required.
              </p>
            </Section>

            <Section id="s9" number="09" title="Data security">
              <p>
                We implement industry-standard security measures to protect
                your personal information from unauthorised access, disclosure,
                alteration, or destruction. These include:
              </p>
              <ul>
                <li>encrypted data transmission (TLS/HTTPS);</li>
                <li>access controls limiting who can view your data;</li>
                <li>secure cloud storage with reputable providers; and</li>
                <li>
                  regular review of our data handling and security practices.
                </li>
              </ul>
              <p>
                No method of transmission or storage is 100% secure. If you
                become aware of a security incident affecting your personal
                information, please notify us immediately.
              </p>
            </Section>

            <Section id="s10" number="10" title="Data retention">
              <p>
                We retain your personal information only for as long as
                necessary to fulfil the purposes for which it was collected,
                including to comply with legal, accounting, or reporting
                obligations.
              </p>
              <p>Typical retention periods:</p>
              <ul>
                <li>
                  <strong>Client records:</strong> 7 years from the end of the
                  client relationship (Australian tax law requirement).
                </li>
                <li>
                  <strong>Marketing data:</strong> until you withdraw consent
                  or opt out.
                </li>
                <li>
                  <strong>Website analytics:</strong> up to 26 months (Google
                  Analytics default).
                </li>
                <li>
                  <strong>Enquiry data:</strong> 2 years from last contact.
                </li>
              </ul>
              <p>
                When we no longer need your information, we will securely
                delete or de-identify it.
              </p>
            </Section>

            <Section id="s11" number="11" title="Your rights">
              <p>
                Under the Australian Privacy Act, you have the right to:
              </p>
              <ul>
                <li>
                  <strong>Access:</strong> request a copy of the personal
                  information we hold about you.
                </li>
                <li>
                  <strong>Correction:</strong> ask us to correct inaccurate or
                  out-of-date information.
                </li>
                <li>
                  <strong>Deletion:</strong> request deletion of your personal
                  information where we no longer have a lawful basis to retain
                  it.
                </li>
                <li>
                  <strong>Withdraw consent:</strong> withdraw any previously
                  given consent (including for marketing), which will not
                  affect the lawfulness of processing before withdrawal.
                </li>
                <li>
                  <strong>Complain:</strong> lodge a complaint with the Office
                  of the Australian Information Commissioner (OAIC) at{" "}
                  <a
                    href="https://www.oaic.gov.au"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    oaic.gov.au
                  </a>
                  .
                </li>
              </ul>
              <p>
                To exercise any of these rights, contact us at{" "}
                <a href="mailto:support@thehiringproject.co">
                  support@thehiringproject.co
                </a>
                . We will respond within 30 days of receiving your request.
                There is no charge for making a request unless it is
                manifestly unfounded or excessive.
              </p>
            </Section>

            <Section id="s12" number="12" title="Marketing communications">
              <p>
                We may send you marketing emails and messages where you have
                opted in or where we have a legitimate interest (e.g.
                following an enquiry). Every marketing message includes an
                unsubscribe link. You can also opt out at any time by
                contacting us directly.
              </p>
              <p>
                Opting out of marketing does not affect operational
                communications related to services you have purchased.
              </p>
            </Section>

            <Section id="s13" number="13" title="Children's privacy">
              <p>
                Our services are directed at adults (18 years and older). We
                do not knowingly collect personal information from children
                under 16. If we become aware that we have collected information
                from a child under 16 without parental consent, we will delete
                it promptly. If you believe we may hold information from a
                child, please contact us.
              </p>
            </Section>

            <Section id="s14" number="14" title="Third-party links">
              <p>
                Our website may contain links to third-party websites. This
                policy applies only to our website and services. We are not
                responsible for the privacy practices of any third-party site.
                We encourage you to review the privacy policies of any
                third-party site you visit.
              </p>
            </Section>

            <Section id="s15" number="15" title="Analytics and advertising">
              <p>
                With your consent, we use Google Analytics 4 to understand
                how visitors use our website. This service may set cookies
                and collect data including pages visited, session duration,
                and geographic region. Google&rsquo;s data is processed in
                accordance with their{" "}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Privacy Policy
                </a>
                .
              </p>
              <p>
                We may also use the Meta (Facebook) Pixel and Google Ads
                conversion tracking for advertising purposes, subject to your
                cookie preferences. You can opt out of these at any time
                through our Cookie Preferences panel.
              </p>
            </Section>

            <Section id="s16" number="16" title="Changes to this policy">
              <p>
                We may update this Privacy Policy from time to time to reflect
                changes in our practices, technology, or applicable law. We
                will post the revised policy on this page with an updated
                &ldquo;Last updated&rdquo; date.
              </p>
              <p>
                For material changes, we will notify you by email (where we
                hold your address) or by a prominent notice on our website.
                Your continued use of our services after any changes
                constitutes acceptance of the updated policy.
              </p>
            </Section>

            <Section id="s17" number="17" title="Contact us">
              <p>
                For all privacy-related enquiries, requests, or complaints,
                please contact our Privacy Officer:
              </p>
              <ul>
                <li>
                  <strong>Email:</strong>{" "}
                  <a href="mailto:support@thehiringproject.co">
                    support@thehiringproject.co
                  </a>
                </li>
                <li>
                  <strong>Post:</strong> Privacy Officer, The Hiring Project,{" "}
                  [REGISTERED ADDRESS], Australia
                </li>
              </ul>
              <p>
                We will acknowledge your request within 5 business days and
                respond within 30 days. If you are not satisfied with our
                response, you have the right to complain to the{" "}
                <a
                  href="https://www.oaic.gov.au"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Office of the Australian Information Commissioner
                </a>
                .
              </p>
            </Section>

            <Section
              id="s18"
              number="18"
              title="Governing law"
            >
              <p>
                This Privacy Policy is governed by the laws of Australia. Any
                disputes arising from this policy will be subject to the
                jurisdiction of the courts of Australia.
              </p>
            </Section>
          </div>

          <div className="mt-16 border-t border-ink/10 pt-8 text-sm text-ink/50">
            <p>
              This policy was last reviewed on 1 January 2025.{" "}
              <Link href="/terms" className="text-cobalt hover:underline">
                Terms &amp; Conditions
              </Link>{" "}
              &nbsp;·&nbsp;{" "}
              <Link
                href="/cookie-policy"
                className="text-cobalt hover:underline"
              >
                Cookie Policy
              </Link>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
