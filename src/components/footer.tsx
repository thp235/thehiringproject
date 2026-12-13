"use client";

import { useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { ChevronDownIcon } from "@/components/ui/icons";
import { footerColumns, contactEmail, contactPhone, contactAddress, calendlyUrl } from "@/data/content";

export function Footer() {
  return (
    <footer className="overflow-x-clip bg-[#F1F1EE] px-5 py-16 sm:px-6 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
          <div>
            <Logo variant="navy" className="h-14 w-14" />
            <p className="mt-5 max-w-xs text-sm text-ink/60">
              Helping ambitious professionals become ready for the
              opportunities they deserve.
            </p>
            <div className="mt-6 flex flex-col gap-2 text-sm">
              <a
                href={`tel:${contactPhone.replace(/\s+/g, "")}`}
                className="font-medium text-ink/70 transition-colors hover:text-cobalt"
              >
                {contactPhone}
              </a>
              <a
                href={`mailto:${contactEmail}`}
                className="font-medium text-ink/70 transition-colors hover:text-cobalt"
              >
                {contactEmail}
              </a>
              <p className="text-ink/50">{contactAddress}</p>
            </div>
            <a
              href={calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-fit items-center justify-center rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-ink"
            >
              Book a free call
            </a>
          </div>

          {/* Tablet+ : always-expanded columns */}
          <div className="hidden md:grid md:col-span-4 md:grid-cols-4 md:gap-8">
            {footerColumns.map((column) => (
              <div key={column.title}>
                {/* p, not h4 — these are link-group labels, not part of the
                    page's heading outline (which goes h1 -> h2 per section) */}
                <p className="eyebrow text-ink/70">{column.title}</p>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-ink/70 transition-colors hover:text-cobalt"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Mobile : accordion columns */}
          <div className="flex flex-col divide-y divide-ink/10 md:hidden">
            {footerColumns.map((column) => (
              <FooterAccordionColumn key={column.title} title={column.title} links={column.links} />
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 pt-6 text-xs text-ink/60">
          <span>© 2026 The Hiring Project. All rights reserved.</span>
          <button
            type="button"
            onClick={() =>
              window.dispatchEvent(new CustomEvent("openCookiePreferences"))
            }
            className="transition-colors hover:text-cobalt"
          >
            Cookie Preferences
          </button>
        </div>
      </div>
    </footer>
  );
}

function FooterAccordionColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex w-full items-center justify-between py-4 text-left"
      >
        <span className="eyebrow text-ink/70">{title}</span>
        <ChevronDownIcon
          className={`h-4 w-4 text-ink/40 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <ul className="space-y-2.5 pb-4">
          {links.map((link) => (
            <li key={link.label}>
              <Link href={link.href} className="text-sm text-ink/70">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
