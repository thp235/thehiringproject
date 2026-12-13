import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions governing your use of The Hiring Project website and coaching services.",
};

export default function TermsPage() {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-3xl px-5 py-16 sm:px-6 sm:py-20 md:px-10 lg:py-28">
        {/* Page header */}
        <div className="mb-12 border-b border-ink/8 pb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-cobalt">Legal</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tightest text-ink sm:text-5xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-3 text-sm text-ink/40">Last updated: 13 December 2026</p>
          <div className="mt-6 rounded-card border border-amber-200 bg-amber-50 px-5 py-4 text-sm leading-relaxed text-amber-800">
            <strong>Note for the team:</strong> Address has been filled in. Still outstanding:{" "}
            <strong>[LEGAL ENTITY NAME]</strong>, <strong>[ABN NUMBER]</strong>,{" "}
            <strong>[REFUND WINDOW]</strong>, and <strong>[STATE]</strong>. Have an Australian
            lawyer review before publishing.
          </div>
        </div>

        {/* Body */}
        <div className="prose-legal">
          <p>
            Welcome to The Hiring Project. These Terms and Conditions ("Terms") govern your use of{" "}
            <strong>thehiringproject.co</strong> and the coaching, mentorship, and community
            services we provide. By booking a free call, enrolling in a program, downloading a free
            resource, or using this website, you agree to these Terms.
          </p>
          <p>
            If you do not agree to these Terms, please do not use our website or services.
          </p>

          <Section id="about" number="1" title="About us">
            <p>
              The Hiring Project is operated by <strong>[LEGAL ENTITY NAME]</strong>, ABN{" "}
              <strong>[ABN NUMBER]</strong>, with its registered office at{" "}
              <strong>Collins Square, Docklands, Melbourne VIC 3008, Australia</strong>.
            </p>
            <p>
              <strong>Contact:</strong>
              <br />
              Email:{" "}
              <a href="mailto:support@thehiringproject.co">support@thehiringproject.co</a>
              <br />
              Phone:{" "}
              <a href="tel:+61347084182">+61 3 4708 4182</a>
            </p>
            <p>
              Throughout these Terms, "we", "us", and "our" refer to The Hiring Project. "You" and
              "your" refer to the person using our services.
            </p>
          </Section>

          <Section id="agreement" number="2" title="Agreement">
            <p>
              By accessing our website, booking a call, or enrolling in a program, you confirm
              that:
            </p>
            <ul>
              <li>You are at least 18 years old</li>
              <li>You have the legal capacity to enter into a binding contract</li>
              <li>
                You will use our services for your own career development, not for commercial resale
              </li>
              <li>
                You accept these Terms and our{" "}
                <Link href="/privacy">Privacy Policy</Link> and{" "}
                <Link href="/cookie-policy">Cookie Policy</Link>
              </li>
            </ul>
          </Section>

          <Section id="services" number="3" title="Our services">
            <p>
              We provide online career coaching, resume and LinkedIn optimisation, mentorship with
              industry professionals, interview preparation, and community support to international
              students, skilled migrants, and other job seekers with valid Australian work rights.
            </p>
            <p>Programs currently offered:</p>
            <ul>
              <li>
                <strong>7 Day Callback Sprint (LinkedIn Edition)</strong> — a 7-day intensive
                focused on LinkedIn rebuild, resume fix, and outreach
              </li>
              <li>
                <strong>7 Day Internship Sprint</strong> — a 7-day intensive for student visa
                holders
              </li>
              <li>
                <strong>The Job Ready Program</strong> — a full-system program covering
                positioning, proof of work, outreach, and interview preparation
              </li>
            </ul>
            <p>
              Specific program inclusions, duration, and fees are set out on our website and
              confirmed in your enrolment email.
            </p>
          </Section>

          <Section id="not" number="4" title="What we are not">
            <p>To avoid any confusion:</p>
            <ul>
              <li>
                <strong>We are not a recruitment agency.</strong> We do not place you with
                employers, submit your resume to employers on your behalf, or receive fees from
                employers for hiring you.
              </li>
              <li>
                <strong>We are not a migration agent.</strong> We do not provide visa, migration,
                or immigration advice. We do not assist with visa applications. For migration
                advice, please consult a MARA-registered migration agent.
              </li>
              <li>
                <strong>We do not guarantee jobs, interviews, or offers.</strong> No honest coach
                can. What we guarantee is a clear system, honest feedback, real mentors, and
                support until you are interview-ready.
              </li>
            </ul>
          </Section>

          <Section id="eligibility" number="5" title="Eligibility">
            <p>To enrol in a paid program, you must:</p>
            <ul>
              <li>Be at least 18 years old</li>
              <li>
                Hold valid Australian work rights (student visa, graduate visa, skilled visa, PR,
                or citizenship)
              </li>
              <li>Have a degree, trade qualification, or professional experience</li>
              <li>Provide accurate information about your background and goals</li>
              <li>Have reliable internet and a device capable of video calls</li>
            </ul>
            <p>
              We reserve the right to decline enrolment if we do not believe we can genuinely help
              you. In that case, any fees paid will be fully refunded.
            </p>
          </Section>

          <Section id="enrolment" number="6" title="Enrolment">
            <p>
              Enrolment begins with a free 30-minute strategy call. If we agree you are a fit for
              one of our programs, we will send you an enrolment email with the program details,
              fee, payment options, and start date. Your enrolment is confirmed once payment (or
              the first payment-plan instalment) is received.
            </p>
          </Section>

          <Section id="fees" number="7" title="Fees and payment">
            <ul>
              <li>
                All fees are quoted in Australian Dollars (AUD) and are inclusive of GST where
                applicable
              </li>
              <li>
                Payment is due before program access is granted, unless a payment plan has been
                agreed in writing
              </li>
              <li>
                Payment options include full payment, 3-month split (0% interest), Afterpay, and
                Zip (subject to availability)
              </li>
              <li>
                For clients paying from overseas, Razorpay or equivalent providers may be used,
                with the final charge in AUD at the current exchange rate
              </li>
              <li>
                Any payment-processing fees charged by third parties (such as Stripe or Afterpay)
                may be passed on to you where disclosed at checkout
              </li>
            </ul>

            <h3>7.1 Payment plans</h3>
            <p>If you choose a payment plan:</p>
            <ul>
              <li>
                You authorise us (or our payment provider) to charge the agreed amount on the
                agreed dates
              </li>
              <li>
                You remain responsible for the full program fee even if you do not complete the
                program
              </li>
              <li>
                Failed payments: if a scheduled payment fails, we will contact you to resolve it
                within 7 days. If unresolved after 14 days, program access may be paused until the
                balance is brought current
              </li>
              <li>
                Changes to payment-plan schedules must be requested in writing and agreed by us
              </li>
            </ul>
          </Section>

          <Section id="refunds" number="8" title="Cancellation and refunds">
            <h3>8.1 Before your program starts</h3>
            <p>
              You may cancel any time before your agreed program start date for a full refund,
              minus any non-recoverable third-party payment-processing fees.
            </p>

            <h3>8.2 After your program starts — our satisfaction policy</h3>
            <p>
              Our commitment: if you complete every step we set out in your first{" "}
              <strong>[REFUND WINDOW — e.g. 30]</strong> days and do not receive a single callback
              from an employer, we will continue to coach you at no additional cost until you do.
            </p>
            <p>To be eligible, you must:</p>
            <ul>
              <li>Attend every scheduled session</li>
              <li>Complete every assigned task on the agreed schedule</li>
              <li>Provide evidence of applications sent and outreach completed</li>
              <li>Keep in regular communication with your coach</li>
            </ul>
            <p>
              If you do not complete the agreed steps, no refund is payable, and the satisfaction
              policy does not apply.
            </p>

            <h3>8.3 Non-refundable scenarios</h3>
            <p>The following are not grounds for a refund:</p>
            <ul>
              <li>You decided not to complete the program after enrolling</li>
              <li>You became unavailable due to personal reasons after the program commenced</li>
              <li>You breached these Terms (see Section 23)</li>
              <li>
                You received the program outcomes we agreed to (regardless of your employment
                outcome)
              </li>
            </ul>

            <h3>8.4 How to request a refund</h3>
            <p>
              Email{" "}
              <a href="mailto:support@thehiringproject.co">support@thehiringproject.co</a> with
              your name, enrolment date, and the reason for your request. We will respond within 5
              business days.
            </p>
          </Section>

          <Section id="sessions" number="9" title="Session scheduling, rescheduling and no-shows">
            <ul>
              <li>
                You can book, reschedule, or cancel a session up to <strong>24 hours</strong>{" "}
                before the scheduled time
              </li>
              <li>
                Sessions cancelled with less than 24 hours' notice may be treated as attended and
                are not refundable
              </li>
              <li>
                Mentor sessions must be used within the program duration — unused sessions do not
                carry over
              </li>
              <li>We will reschedule any session cancelled by us at no cost to you</li>
            </ul>
          </Section>

          <Section id="delivery" number="10" title="Program delivery">
            <p>
              All coaching, mentorship, workshops, and community events are delivered{" "}
              <strong>online</strong> via video call, WhatsApp, email, and our community platform.
              You can join from anywhere in Australia (or anywhere in the world with reliable
              internet).
            </p>

            <h3>10.1 Technical requirements</h3>
            <p>You are responsible for:</p>
            <ul>
              <li>A reliable internet connection</li>
              <li>A device capable of video calls (laptop or mobile)</li>
              <li>A quiet, professional environment for calls</li>
              <li>
                Software required to access our community platform (WhatsApp, Slack, or similar —
                we will confirm)
              </li>
            </ul>
          </Section>

          <Section id="your-obligations" number="11" title="Your obligations">
            <p>As a client, you agree to:</p>
            <ul>
              <li>Attend every scheduled session on time</li>
              <li>
                Complete every assigned exercise, resume update, outreach task, and interview
                preparation activity as agreed
              </li>
              <li>
                Communicate honestly about your background, experience, visa, and goals
              </li>
              <li>
                Treat our coaches, mentors, community members, and other clients with respect
              </li>
              <li>Not share paid program content, templates, or materials outside the program</li>
              <li>Keep your contact details up to date</li>
            </ul>
            <p>
              Failure to meet these obligations may result in suspension or termination of your
              access without refund.
            </p>
          </Section>

          <Section id="our-obligations" number="12" title="Our obligations">
            <p>We commit to:</p>
            <ul>
              <li>Delivering the services described in your enrolment email</li>
              <li>Providing qualified coaches and industry mentors</li>
              <li>
                Giving you honest, constructive feedback — even when it's uncomfortable
              </li>
              <li>Maintaining confidentiality (see Section 14)</li>
              <li>Responding to emails within 2 business days during business hours</li>
              <li>Continuously improving our programs based on client feedback</li>
            </ul>
          </Section>

          <Section id="community" number="13" title="Community conduct">
            <p>
              If your program includes community access (WhatsApp, Slack, or similar), you agree
              to:
            </p>
            <ul>
              <li>
                Treat every member with respect — no harassment, discrimination, personal attacks,
                or hate speech
              </li>
              <li>Keep conversations relevant to career development</li>
              <li>
                Not share other members' personal information, messages, or stories outside the
                community
              </li>
              <li>
                Not promote your own services, products, or businesses without written permission
              </li>
              <li>Not engage in political, religious, or other debates that are off-topic</li>
            </ul>
            <p>
              We reserve the right to remove members who breach these rules without refund.
            </p>
          </Section>

          <Section id="confidentiality" number="14" title="Confidentiality">
            <ul>
              <li>
                What you share with us during coaching sessions stays between you, your coach, and
                your assigned mentor
              </li>
              <li>
                We do not share your personal details, resume, LinkedIn URL, or application history
                with any employer, recruiter, or third party without your written consent
              </li>
              <li>Our coaches and mentors are bound by confidentiality obligations</li>
              <li>
                You agree to keep confidential any information shared by other clients in group
                sessions or the community
              </li>
            </ul>
          </Section>

          <Section id="ip" number="15" title="Intellectual property">
            <p>
              All materials we provide — including frameworks, templates, workbooks, scripts,
              videos, community content, and the Job Ready System itself — are the intellectual
              property of The Hiring Project and are licensed to you for personal, non-commercial
              use only during your program and for 12 months after.
            </p>
            <p>You may <strong>not</strong>:</p>
            <ul>
              <li>Resell, republish, or redistribute our materials</li>
              <li>Use our materials to deliver your own coaching program</li>
              <li>Share login credentials or access with anyone else</li>
              <li>Record coaching or mentor sessions without written permission</li>
            </ul>
            <p>
              Materials you create (your resume, LinkedIn content, portfolio, outreach messages)
              remain your property.
            </p>
          </Section>

          <Section id="testimonials" number="16" title="Testimonials and content release">
            <p>With your written permission, we may publish:</p>
            <ul>
              <li>Your first name, last name, photo, new role, and employer</li>
              <li>A link to your LinkedIn profile</li>
              <li>A quote describing your experience with our program</li>
              <li>
                Screenshots of WhatsApp or LinkedIn messages (with personal details redacted as
                agreed)
              </li>
              <li>Video testimonials you provide</li>
            </ul>
            <p>
              You may withdraw permission at any time by emailing{" "}
              <a href="mailto:support@thehiringproject.co">support@thehiringproject.co</a>. We
              will remove the testimonial from our website within 14 days, though cached copies on
              third-party platforms may take longer to disappear.
            </p>
          </Section>

          <Section id="marketing" number="17" title="Marketing communications">
            <p>
              By enrolling, downloading a resource, or providing your contact details, you consent
              to receive marketing communications from us about new programs, free resources,
              events, and relevant career content via email, WhatsApp, and SMS.
            </p>
            <p>
              You can unsubscribe at any time by clicking the unsubscribe link in any email,
              replying STOP to any WhatsApp or SMS, or emailing{" "}
              <a href="mailto:support@thehiringproject.co">support@thehiringproject.co</a>. This
              complies with the Spam Act 2003 (Cth).
            </p>
          </Section>

          <Section id="liability" number="18" title="Limitation of liability">
            <p>To the maximum extent permitted by law:</p>
            <ul>
              <li>
                Our total liability for any claim arising from or related to our services is
                limited to the total fees you paid us in the 12 months preceding the claim
              </li>
              <li>
                We are not liable for any indirect, consequential, special, or incidental losses,
                including lost earnings, lost employment opportunities, or lost business
              </li>
              <li>
                We are not liable for outcomes outside our control, including an employer's hiring
                decision, visa outcomes, or economic conditions
              </li>
            </ul>
            <p>
              <strong>Australian Consumer Law:</strong> Nothing in these Terms excludes, restricts,
              or modifies any guarantee, right, or remedy you may have under the Australian
              Consumer Law that cannot be excluded.
            </p>
          </Section>

          <Section id="indemnity" number="19" title="Indemnity">
            <p>
              You agree to indemnify us against any claim, loss, or damage arising from:
            </p>
            <ul>
              <li>Your breach of these Terms</li>
              <li>Your misuse of our services, platform, or materials</li>
              <li>
                Any false or misleading information you provide to us or to employers
              </li>
              <li>
                Your breach of any third party's rights, including intellectual property or privacy
                rights
              </li>
            </ul>
          </Section>

          <Section id="termination" number="20" title="Termination">
            <p>
              We may suspend or terminate your access to our services without refund if:
            </p>
            <ul>
              <li>You breach these Terms</li>
              <li>
                You engage in harassment, abuse, or inappropriate behaviour toward coaches,
                mentors, staff, or community members
              </li>
              <li>
                You provide false information about your background, qualifications, or work rights
              </li>
              <li>Your payment is overdue by more than 30 days</li>
              <li>
                You act in a way that damages the reputation of The Hiring Project or our community
              </li>
            </ul>
            <p>
              You may terminate your enrolment at any time by notifying us in writing. Refund
              eligibility is governed by Section 8.
            </p>
          </Section>

          <Section id="force-majeure" number="21" title="Force majeure">
            <p>
              Neither party is liable for any failure or delay in performance caused by events
              beyond reasonable control, including natural disasters, pandemics, government
              actions, internet or power outages, or acts of third parties. In such cases, we will
              work with you in good faith to reschedule or adjust the program.
            </p>
          </Section>

          <Section id="disputes" number="22" title="Dispute resolution">
            <p>If you have a concern:</p>
            <ol>
              <li>
                <strong>Contact us first</strong> at{" "}
                <a href="mailto:support@thehiringproject.co">support@thehiringproject.co</a>. We
                will respond within 5 business days and work with you to resolve it.
              </li>
              <li>
                <strong>If unresolved</strong>, both parties agree to attempt mediation through
                the Australian Mediation Association before any legal proceedings.
              </li>
              <li>
                <strong>Legal proceedings</strong> will be subject to the exclusive jurisdiction
                of the courts of <strong>[STATE — e.g. Victoria]</strong>, Australia.
              </li>
            </ol>
          </Section>

          <Section id="governing-law" number="23" title="Governing law">
            <p>
              These Terms are governed by the laws of{" "}
              <strong>[STATE — e.g. Victoria]</strong>, Australia.
            </p>
          </Section>

          <Section id="changes" number="24" title="Changes to these Terms">
            <p>
              We may update these Terms from time to time to reflect changes in our services, law,
              or best practice. We will post the updated Terms on this page and update the "Last
              updated" date. For material changes, we will notify active clients by email at least
              14 days before the changes take effect.
            </p>
            <p>
              Continued use of our services after changes means you accept the updated Terms.
            </p>
          </Section>

          <Section id="other" number="25" title="Other provisions">
            <p>
              <strong>Severability.</strong> If any provision of these Terms is found to be
              unenforceable, the remaining provisions remain in full force.
            </p>
            <p>
              <strong>Waiver.</strong> Our failure to enforce any right does not waive that right.
            </p>
            <p>
              <strong>Assignment.</strong> You may not assign your rights or obligations under
              these Terms. We may assign ours in connection with a sale or restructure of our
              business.
            </p>
            <p>
              <strong>Entire agreement.</strong> These Terms, together with our Privacy Policy,
              Cookie Policy, and your enrolment email, constitute the entire agreement between you
              and us.
            </p>
          </Section>

          <Section id="contact" number="26" title="Contact">
            <p>Questions about these Terms? Get in touch:</p>
            <p>
              <strong>Email:</strong>{" "}
              <a href="mailto:support@thehiringproject.co">support@thehiringproject.co</a>
              <br />
              <strong>Phone:</strong>{" "}
              <a href="tel:+61347084182">+61 3 4708 4182</a>
            </p>
          </Section>
        </div>
      </main>
      <Footer />
    </>
  );
}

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
    <section id={id} className="mt-12 scroll-mt-24 first:mt-0">
      <h2 className="flex items-baseline gap-3 text-xl font-bold tracking-tightest text-ink sm:text-2xl">
        <span className="shrink-0 font-mono text-sm font-semibold text-cobalt">{number}.</span>
        {title}
      </h2>
      <div className="legal-body mt-4">{children}</div>
    </section>
  );
}
