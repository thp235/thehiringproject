"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Logo } from "@/components/ui/logo";
import { CheckIcon } from "@/components/ui/icons";

export function ThankYouContent() {
  const searchParams = useSearchParams();
  const resource = searchParams.get("resource");
  const file = searchParams.get("file");
  const downloadTriggered = useRef(false);

  useEffect(() => {
    if (!file || downloadTriggered.current) return;
    downloadTriggered.current = true;
    const link = document.createElement("a");
    link.href = file;
    link.download = "";
    document.body.appendChild(link);
    link.click();
    link.remove();
  }, [file]);

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-5 py-16 text-center sm:px-6">
      <Link href="/" className="mb-10">
        <Logo variant="navy" className="h-14 w-14" />
      </Link>

      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-cobalt-pale text-navy">
        <CheckIcon className="h-7 w-7" />
      </span>

      <h1 className="mt-6 text-3xl font-bold tracking-tightest text-ink sm:text-4xl">
        Thank you
      </h1>

      {file ? (
        <>
          <p className="mt-3 max-w-sm text-base text-ink/60">
            Your download of <span className="font-semibold text-ink">{resource ?? "your resource"}</span> should
            start automatically. We&apos;ll also follow up by email (and WhatsApp, if you opted in) within 24–48
            hours.
          </p>
          <a
            href={file}
            download
            className="mt-8 rounded-full bg-navy px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-navy-ink"
          >
            Download {resource ?? "your resource"}
          </a>
        </>
      ) : (
        <p className="mt-3 max-w-sm text-base text-ink/60">
          We&apos;ve got your enquiry. We&apos;ll get back to you within 24–48 hours with next steps.
        </p>
      )}

      <Link
        href="/"
        className="mt-10 text-sm font-semibold text-ink/50 underline underline-offset-4 transition-colors hover:text-ink"
      >
        Back to the site
      </Link>
    </main>
  );
}
