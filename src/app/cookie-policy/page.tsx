import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { OpenCookiePrefsButton } from "@/components/open-cookie-prefs-button";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "How The Hiring Project uses cookies and similar technologies on our website.",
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

function CookieTable({
  rows,
}: {
  rows: {
    name: string;
    provider: string;
    purpose: string;
    expiry: string;
    type: string;
  }[];
}) {
  return (
    <div className="my-4 overflow-x-auto rounded-xl border border-ink/10">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-ink/10 bg-cobalt/5 text-left text-xs font-semibold uppercase tracking-wide text-ink/60">
            <th className="px-4 py-3">Name</th>
            <th className="px-4 py-3">Provider</th>
            <th className="px-4 py-3">Purpose</th>
            <th className="px-4 py-3 whitespace-nowrap">Expiry</th>
            <th className="px-4 py-3">Type</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-ink/8">
          {rows.map((r) => (
            <tr key={r.name} className="text-ink/70">
              <td className="px-4 py-3 font-mono text-xs text-cobalt">{r.name}</td>
              <td className="px-4 py-3">{r.provider}</td>
              <td className="px-4 py-3">{r.purpose}</td>
              <td className="px-4 py-3 whitespace-nowrap">{r.expiry}</td>
              <td className="px-4 py-3">{r.type}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const essentialCookies = [
  {
    name: "thp_cookie_consent",
    provider: "The Hiring Project",
    purpose: "Stores your cookie consent preferences",
    expiry: "180 days",
    type: "HTTP Cookie",
  },
  {
    name: "thp_quiz_popup_shown",
    provider: "The Hiring Project",
    purpose: "Prevents the quiz popup from repeating in the same session",
    expiry: "Session",
    type: "Session Storage",
  },
  {
    name: "__stripe_*",
    provider: "Stripe",
    purpose: "Fraud prevention and payment processing security",
    expiry: "Session / 1 year",
    type: "HTTP Cookie",
  },
];

const analyticsCookies = [
  {
    name: "_ga",
    provider: "Google Analytics",
    purpose: "Distinguishes unique users by assigning a randomly generated number",
    expiry: "2 years",
    type: "HTTP Cookie",
  },
  {
    name: "_ga_*",
    provider: "Google Analytics",
    purpose: "Maintains session state for Google Analytics 4",
    expiry: "2 years",
    type: "HTTP Cookie",
  },
  {
    name: "_gid",
    provider: "Google Analytics",
    purpose: "Distinguishes users over a short period",
    expiry: "24 hours",
    type: "HTTP Cookie",
  },
  {
    name: "_gat_gtag_*",
    provider: "Google Tag Manager",
    purpose: "Throttles request rate",
    expiry: "1 minute",
    type: "HTTP Cookie",
  },
];

const marketingCookies = [
  {
    name: "_fbp",
    provider: "Meta (Facebook)",
    purpose:
      "Used by Meta to deliver advertising and to track conversions from ads",
    expiry: "3 months",
    type: "HTTP Cookie",
  },
  {
    name: "_fbc",
    provider: "Meta (Facebook)",
    purpose: "Stores last Facebook click attribution for ad measurement",
    expiry: "2 years",
    type: "HTTP Cookie",
  },
  {
    name: "ads/ga-audiences",
    provider: "Google Ads",
    purpose: "Remarketing for Google Ads based on website behaviour",
    expiry: "Session",
    type: "Pixel",
  },
  {
    name: "IDE",
    provider: "Google DoubleClick",
    purpose:
      "Used by Google DoubleClick to register and report user actions after viewing an ad",
    expiry: "1 year",
    type: "HTTP Cookie",
  },
];

const embedCookies = [
  {
    name: "calendly_*",
    provider: "Calendly",
    purpose:
      "Required for Calendly booking widget to function and store session state",
    expiry: "Session / 30 days",
    type: "HTTP Cookie",
  },
  {
    name: "yt-player-*",
    provider: "YouTube",
    purpose: "Stores user preferences for embedded YouTube videos",
    expiry: "Session / 6 months",
    type: "HTTP Cookie",
  },
];

export default function CookiePolicyPage() {
  return (
    <>
      <Nav />
      <main className="bg-paper pb-24 pt-32">
        <div className="mx-auto max-w-3xl px-5 sm:px-6">
          {/* Header */}
          <div className="mb-12">
            <p className="eyebrow text-cobalt">Legal</p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-navy sm:text-5xl">
              Cookie Policy
            </h1>
            <p className="mt-4 text-sm text-ink/50">
              Last updated: 1 January 2025 &nbsp;·&nbsp; Version 1.0
            </p>
          </div>

          {/* Intro */}
          <div className="legal-body mb-12">
            <p>
              This Cookie Policy explains how{" "}
              <strong>The Hiring Project</strong> uses cookies and similar
              technologies when you visit our website at{" "}
              <strong>thehiringproject.co</strong>. It should be read alongside
              our{" "}
              <Link href="/privacy">Privacy Policy</Link>.
            </p>
            <p>
              We respect your right to privacy. You can choose which
              non-essential cookies we set by using the Cookie Preferences
              panel available in the footer of our website, or by clicking the
              button below.
            </p>
            <div className="mt-4">
              <OpenCookiePrefsButton />
            </div>
          </div>

          <div className="space-y-10 divide-y divide-ink/8">
            <Section id="s1" number="01" title="What are cookies?">
              <p>
                Cookies are small text files that are placed on your computer
                or mobile device when you visit a website. They are widely used
                to make websites work efficiently, provide a better user
                experience, and give site owners information about how their
                site is used.
              </p>
              <p>
                Alongside traditional cookies, we may also use similar
                technologies such as web beacons (pixels), local storage, and
                session storage.
              </p>
            </Section>

            <Section id="s2" number="02" title="Types of cookies we use">
              <p>
                We group cookies into four categories based on their purpose:
              </p>
              <ul>
                <li>
                  <strong>Essential:</strong> required for the website to
                  function. These cannot be disabled.
                </li>
                <li>
                  <strong>Analytics:</strong> help us understand how visitors
                  interact with our site. Disabled by default.
                </li>
                <li>
                  <strong>Marketing:</strong> used to deliver relevant ads and
                  measure campaign effectiveness. Disabled by default.
                </li>
                <li>
                  <strong>Embeds:</strong> set by third-party services
                  (Calendly, YouTube) embedded on our pages. Enabled by
                  default; you can disable these if preferred.
                </li>
              </ul>
            </Section>

            <Section id="s3" number="03" title="Essential cookies">
              <p>
                These cookies are strictly necessary for the website to
                operate. They include our consent preference store and
                security-related cookies. You cannot opt out of these.
              </p>
              <CookieTable rows={essentialCookies} />
            </Section>

            <Section id="s4" number="04" title="Analytics cookies">
              <p>
                With your consent, we use Google Analytics 4 to understand
                how visitors use our website &mdash; which pages are most
                visited, how long sessions last, and how users navigate the
                site. This helps us improve our content and user experience.
              </p>
              <p>
                All data collected by Google Analytics is aggregated and
                anonymised where possible. We have enabled IP anonymisation.
              </p>
              <CookieTable rows={analyticsCookies} />
            </Section>

            <Section id="s5" number="05" title="Marketing cookies">
              <p>
                With your consent, we use the Meta Pixel and Google Ads
                tracking to measure the effectiveness of our advertising and
                to show relevant ads to people who have visited our website.
                These cookies are set only when you accept marketing cookies.
              </p>
              <CookieTable rows={marketingCookies} />
            </Section>

            <Section id="s6" number="06" title="Embed cookies">
              <p>
                Our website embeds third-party tools such as Calendly for
                booking and YouTube for video content. These services may set
                their own cookies when you interact with the embedded content.
                We load these by default as they are needed for core
                functionality, but you can disable them in your cookie
                preferences.
              </p>
              <CookieTable rows={embedCookies} />
            </Section>

            <Section id="s7" number="07" title="Google Consent Mode">
              <p>
                We implement Google Consent Mode v2 on our website. This
                means that if you decline analytics or marketing cookies,
                Google&rsquo;s services operate in a restricted mode where
                they may use modelling to fill gaps in measurement data, rather
                than tracking individual behaviour. No personal cookies are
                set without your consent.
              </p>
              <p>
                The following consent signals are sent to Google based on your
                preferences:
              </p>
              <ul>
                <li>
                  <code>analytics_storage</code> — controlled by your
                  &ldquo;Analytics&rdquo; preference.
                </li>
                <li>
                  <code>ad_storage</code>, <code>ad_user_data</code>,{" "}
                  <code>ad_personalization</code> — controlled by your
                  &ldquo;Marketing&rdquo; preference.
                </li>
              </ul>
            </Section>

            <Section
              id="s8"
              number="08"
              title="Managing and disabling cookies"
            >
              <p>You have several ways to manage cookies:</p>
              <ul>
                <li>
                  <strong>Our Cookie Preferences panel:</strong> click
                  &ldquo;Cookie Preferences&rdquo; in the footer to review or
                  change your choices at any time. Your selection is saved for
                  180 days.
                </li>
                <li>
                  <strong>Browser settings:</strong> most browsers allow you
                  to block or delete cookies. See your browser&rsquo;s help
                  documentation for instructions. Note that blocking all
                  cookies may break some website functionality.
                </li>
                <li>
                  <strong>Opt-out tools:</strong> you can opt out of Google
                  Analytics at{" "}
                  <a
                    href="https://tools.google.com/dlpage/gaoptout"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    tools.google.com/dlpage/gaoptout
                  </a>{" "}
                  and manage ad preferences via{" "}
                  <a
                    href="https://adssettings.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    adssettings.google.com
                  </a>
                  .
                </li>
                <li>
                  <strong>Do Not Track / Global Privacy Control:</strong> we
                  honour the Global Privacy Control (GPC) signal. If your
                  browser sends a GPC signal, we will default to minimal data
                  collection.
                </li>
              </ul>
            </Section>

            <Section id="s9" number="09" title="Changes to this policy">
              <p>
                We may update this Cookie Policy from time to time. Changes
                will be posted on this page with a revised &ldquo;Last
                updated&rdquo; date. We will re-ask for your consent where
                required by law. Your continued use of our website after any
                update constitutes acceptance of the revised policy.
              </p>
              <p>
                Questions about this policy? Contact us at{" "}
                <a href="mailto:support@thehiringproject.co">
                  support@thehiringproject.co
                </a>
                .
              </p>
            </Section>
          </div>

          <div className="mt-16 border-t border-ink/10 pt-8 text-sm text-ink/50">
            <p>
              <Link href="/privacy" className="text-cobalt hover:underline">
                Privacy Policy
              </Link>{" "}
              &nbsp;·&nbsp;{" "}
              <Link href="/terms" className="text-cobalt hover:underline">
                Terms &amp; Conditions
              </Link>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
