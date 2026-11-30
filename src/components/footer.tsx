"use client";

import { useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { ChevronDownIcon, InstagramIcon, LinkedinIcon } from "@/components/ui/icons";
import { footerColumns, socialLinks } from "@/data/content";

const socialIcons = { instagram: InstagramIcon, linkedin: LinkedinIcon };

function SocialIcon({ id, label, href }: { id: string; label: string; href: string }) {
  const Icon = socialIcons[id as keyof typeof socialIcons];
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/10 text-ink/60 transition-colors hover:border-cobalt hover:text-cobalt"
    >
      <Icon className="h-4 w-4" />
    </a>
  );
}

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
            <div className="mt-6 flex gap-3">
              {socialLinks.map((social) => (
                <SocialIcon key={social.id} id={social.id} label={social.label} href={social.href} />
              ))}
            </div>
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

        <div className="mt-14 border-t border-ink/10 pt-6 text-xs text-ink/60">
          © 2026 The Hiring Project. All rights reserved.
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
