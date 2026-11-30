"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "@/components/ui/logo";
import { PillButton } from "@/components/ui/pill-button";
import { CloseIcon } from "@/components/ui/icons";
import { useEnquiry } from "@/lib/enquiry-context";
import { navLinks } from "@/data/content";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pushedHistory = useRef(false);
  const { open } = useEnquiry();

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function openMenu() {
    setMenuOpen(true);
    window.history.pushState({ menuOpen: true }, "");
    pushedHistory.current = true;
  }

  function closeMenu() {
    if (pushedHistory.current) {
      pushedHistory.current = false;
      window.history.back();
    }
    setMenuOpen(false);
  }

  // Back-gesture / back-button closes the menu instead of leaving the page.
  useEffect(() => {
    function onPopState() {
      pushedHistory.current = false;
      setMenuOpen(false);
    }
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") closeMenu();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 h-16 transition-all duration-300 ${
        scrolled
          ? "bg-paper/80 backdrop-blur-md shadow-[0_1px_0_rgba(11,11,18,0.06)]"
          : "bg-transparent"
      }`}
      style={{ paddingTop: "env(safe-area-inset-top)" }}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-6 md:px-10"
      >
        <Link href="#top" className="flex items-center gap-2">
          <Logo variant="navy" className="h-12 w-12 sm:h-14 sm:w-14" />
          <span className="sr-only">The Hiring Project — home</span>
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm font-medium text-ink/80 transition-colors hover:text-cobalt"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <PillButton onClick={() => open()} className="px-5 py-2.5 text-sm">
            Enquire now
          </PillButton>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <PillButton onClick={() => open()} className="px-4 py-2 text-xs">
            Enquire now
          </PillButton>
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={openMenu}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full"
          >
            <span className="relative block h-4 w-5">
              <span className="absolute left-0 top-0 h-[1.5px] w-5 bg-ink" />
              <span className="absolute left-0 top-[7px] h-[1.5px] w-5 bg-ink" />
              <span className="absolute left-0 top-[14px] h-[1.5px] w-5 bg-ink" />
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && <MobileMenuSheet onClose={closeMenu} />}
      </AnimatePresence>
    </header>
  );
}

function MobileMenuSheet({ onClose }: { onClose: () => void }) {
  const { open } = useEnquiry();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    closeButtonRef.current?.focus();
  }, []);

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Tab" || !containerRef.current) return;
    const focusable = containerRef.current.querySelectorAll<HTMLElement>(
      'a, button, [tabindex]:not([tabindex="-1"])'
    );
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return (
    <motion.div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      onKeyDown={handleKeyDown}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[90] flex flex-col bg-navy text-white lg:hidden"
      style={{
        paddingTop: "env(safe-area-inset-top)",
        paddingBottom: "env(safe-area-inset-bottom)",
      }}
    >
      <div className="flex h-16 items-center justify-between px-5 sm:px-6">
        <Logo variant="white" className="h-12 w-12" />
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="flex h-11 w-11 items-center justify-center rounded-full text-white"
        >
          <CloseIcon className="h-5 w-5" />
        </button>
      </div>

      <ul className="flex flex-1 flex-col justify-center gap-1 px-6">
        {navLinks.map((link, index) => (
          <motion.li
            key={link.href}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 + index * 0.05, duration: 0.4, ease: "easeOut" }}
          >
            <Link
              href={link.href}
              onClick={onClose}
              className="block py-3 text-[28px] font-bold tracking-tightest text-white sm:text-[32px]"
            >
              {link.label}
            </Link>
          </motion.li>
        ))}
      </ul>

      <div className="px-6 pb-8">
        <button
          type="button"
          onClick={() => {
            onClose();
            open();
          }}
          className="block w-full rounded-full bg-cobalt px-6 py-4 text-center text-base font-semibold text-white"
        >
          Enquire now
        </button>
      </div>
    </motion.div>
  );
}
