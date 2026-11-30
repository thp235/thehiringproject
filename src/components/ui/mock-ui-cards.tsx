// Built HTML/CSS mock UI components — resume, LinkedIn, calendar invite,
// assessment score, recruiter message, job listing, checklist, message
// thread, document cover. All names are fictional (e.g. "Priya Sharma").
// No real people, companies, or logos are referenced.

import { LinkedinIcon, CheckIcon } from "@/components/ui/icons";

function MockShell({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex h-full w-full flex-col overflow-hidden rounded-card-lg bg-card p-4 shadow-card ${className}`}
    >
      {children}
    </div>
  );
}

export function ResumeMock({ className = "" }: { className?: string }) {
  return (
    <MockShell className={className}>
      <p className="text-[11px] font-bold text-ink">Priya Sharma</p>
      <p className="text-[9px] text-ink/70">Data Analyst</p>
      <div className="mt-3 space-y-1.5">
        <div className="h-1 w-full rounded bg-ink/10" />
        <div className="h-1 w-5/6 rounded bg-ink/10" />
        <div className="h-1 w-4/6 rounded bg-ink/10" />
      </div>
      <p className="mt-3 text-[8px] font-semibold uppercase tracking-wide text-cobalt">
        Experience
      </p>
      <div className="mt-1.5 space-y-1.5">
        <div className="h-1 w-full rounded bg-ink/10" />
        <div className="h-1 w-3/5 rounded bg-ink/10" />
      </div>
    </MockShell>
  );
}

export function ResumeBeforeAfterMock({ className = "" }: { className?: string }) {
  return (
    <MockShell className={className}>
      <p className="text-[9px] font-semibold uppercase tracking-wide text-ink/60">
        Resume, repositioned
      </p>
      <div className="mt-2 grid flex-1 grid-cols-2 gap-2">
        <div className="rounded-lg border border-ink/10 bg-paper p-2">
          <p className="text-[8px] font-semibold text-ink/60">Before</p>
          <div className="mt-1.5 space-y-1">
            <div className="h-1 w-full rounded bg-ink/15" />
            <div className="h-1 w-4/5 rounded bg-ink/15" />
            <div className="h-1 w-3/5 rounded bg-ink/15" />
          </div>
        </div>
        <div className="rounded-lg border border-cobalt/30 bg-cobalt-pale p-2">
          <p className="text-[8px] font-semibold text-navy">After</p>
          <div className="mt-1.5 space-y-1">
            <div className="h-1 w-full rounded bg-navy/25" />
            <div className="h-1 w-full rounded bg-navy/25" />
            <div className="h-1 w-4/5 rounded bg-navy/25" />
          </div>
        </div>
      </div>
    </MockShell>
  );
}

export function LinkedInHeaderMock({ className = "" }: { className?: string }) {
  return (
    <MockShell className={`p-0 ${className}`}>
      <div className="h-8 w-full bg-gradient-to-r from-cobalt to-navy" />
      <div className="flex-1 p-3">
        <div className="-mt-6 h-9 w-9 rounded-full border-2 border-white bg-cobalt-pale" />
        <p className="mt-1.5 text-[11px] font-bold text-ink">Priya Sharma</p>
        <p className="text-[9px] text-ink/70">Data Analyst</p>
        <div className="mt-2 flex items-center gap-1 text-[8px] font-semibold text-cobalt">
          <LinkedinIcon className="h-2.5 w-2.5" />
          500+ connections
        </div>
      </div>
    </MockShell>
  );
}

export function CalendarInviteMock({ className = "" }: { className?: string }) {
  return (
    <MockShell className={className}>
      <p className="text-[8px] font-semibold uppercase tracking-wide text-cobalt">
        Interview
      </p>
      <p className="mt-1 text-[11px] font-bold leading-tight text-ink">
        Interview — Senior Analyst
      </p>
      <div className="mt-3 space-y-1 text-[9px] text-ink/60">
        <p>Thu, 10:30 AM – 11:00 AM</p>
        <p>Video call · Google Meet</p>
      </div>
      <div className="mt-auto flex gap-1.5 pt-3">
        <span className="rounded-full bg-navy px-2.5 py-1 text-[8px] font-semibold text-white">
          Accept
        </span>
        <span className="rounded-full border border-ink/15 px-2.5 py-1 text-[8px] font-semibold text-ink/70">
          Propose new time
        </span>
      </div>
    </MockShell>
  );
}

export function AssessmentScoreMock({ className = "" }: { className?: string }) {
  return (
    <MockShell className={className}>
      <p className="text-[9px] font-semibold uppercase tracking-wide text-ink/60">
        Profile score
      </p>
      <div className="mt-3 flex flex-1 items-center justify-center gap-3">
        <div className="text-center">
          <p className="text-xl font-bold text-ink/50">62</p>
          <p className="text-[8px] text-ink/60">Before</p>
        </div>
        <span className="text-cobalt">→</span>
        <div className="text-center">
          <p className="text-xl font-bold text-navy">91</p>
          <p className="text-[8px] text-ink/60">After</p>
        </div>
      </div>
      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-ink/10">
        <div className="h-full w-[91%] rounded-full bg-cobalt" />
      </div>
      <p className="mt-1.5 text-center text-[8px] text-ink/60">Illustrative example</p>
    </MockShell>
  );
}

export function RecruiterMessageMock({ className = "" }: { className?: string }) {
  return (
    <MockShell className={className}>
      <p className="text-[8px] font-semibold uppercase tracking-wide text-ink/60">
        Message
      </p>
      <div className="mt-2 flex items-start gap-2">
        <div className="h-6 w-6 shrink-0 rounded-full bg-cobalt-pale" />
        <div className="rounded-2xl rounded-tl-sm bg-paper px-3 py-2 text-[9px] text-ink/70">
          Hi Priya, are you open to a chat?
        </div>
      </div>
      <div className="mt-auto flex justify-end pt-3">
        <span className="rounded-full bg-cobalt px-3 py-1.5 text-[8px] font-semibold text-white">
          Reply
        </span>
      </div>
    </MockShell>
  );
}

export function MessageThreadMock({ className = "" }: { className?: string }) {
  return (
    <MockShell className={className}>
      <p className="text-[8px] font-semibold uppercase tracking-wide text-ink/60">
        Recruiter outreach
      </p>
      <div className="mt-2 space-y-2">
        <div className="ml-auto max-w-[75%] rounded-2xl rounded-tr-sm bg-navy px-3 py-1.5 text-[9px] text-white">
          Hi Arjun, I came across your profile —
        </div>
        <div className="max-w-[75%] rounded-2xl rounded-tl-sm bg-paper px-3 py-1.5 text-[9px] text-ink/70">
          Thanks for reaching out! Happy to chat.
        </div>
      </div>
    </MockShell>
  );
}

export function JobListingMock({ className = "" }: { className?: string }) {
  return (
    <MockShell className={className}>
      <p className="text-[8px] font-semibold uppercase tracking-wide text-cobalt">
        Job listing
      </p>
      <p className="mt-1 text-[11px] font-bold text-ink">Business Analyst</p>
      <p className="text-[9px] text-ink/70">Remote · Full relocation support</p>
      <div className="mt-3 flex gap-1.5">
        <span className="rounded-full bg-paper px-2 py-0.5 text-[8px] text-ink/70">
          Full-time
        </span>
        <span className="rounded-full bg-paper px-2 py-0.5 text-[8px] text-ink/70">
          Hybrid
        </span>
      </div>
    </MockShell>
  );
}

export function ChecklistMock({ className = "" }: { className?: string }) {
  const rows = ["ATS-friendly formatting", "Quantified achievements", "Keyword alignment"];
  return (
    <MockShell className={className}>
      <p className="text-[9px] font-semibold uppercase tracking-wide text-ink/60">
        Gap analysis
      </p>
      <div className="mt-2.5 space-y-2">
        {rows.map((row) => (
          <div key={row} className="flex items-center gap-2">
            <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-cobalt-pale text-navy">
              <CheckIcon className="h-2 w-2" />
            </span>
            <span className="text-[9px] text-ink/60">{row}</span>
          </div>
        ))}
      </div>
    </MockShell>
  );
}

const DOCUMENT_ACCENTS = ["bg-cobalt", "bg-navy", "bg-cobalt", "bg-navy", "bg-cobalt"];

export function DocumentCoverMock({
  title,
  index = 0,
  className = "",
}: {
  title: string;
  index?: number;
  className?: string;
}) {
  const accent = DOCUMENT_ACCENTS[index % DOCUMENT_ACCENTS.length];
  return (
    <div
      className={`flex h-32 w-full flex-col justify-between overflow-hidden rounded-card bg-paper p-4 ${className}`}
    >
      <span className={`h-1.5 w-8 rounded-full ${accent}`} />
      <p className="text-xs font-semibold leading-snug text-ink/80">{title}</p>
    </div>
  );
}
