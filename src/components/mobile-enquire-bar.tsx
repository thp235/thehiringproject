"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useEnquiry } from "@/lib/enquiry-context";
import { calendlyUrl } from "@/data/content";

/** Sticky "Book a free call" pill shown on mobile/tablet once the visitor
 * scrolls past the hero. Hides while the enquiry form is open or the footer
 * is in view, so it never sits on top of form fields or the footer content. */
export function MobileEnquireBar() {
  const { isOpen: formOpen } = useEnquiry();
  const [pastHero, setPastHero] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setPastHero(window.scrollY > window.innerHeight * 0.6);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;
    const observer = new IntersectionObserver(
      ([entry]) => setFooterVisible(entry.isIntersecting),
      { rootMargin: "0px 0px -10% 0px" }
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const visible = pastHero && !formOpen && !footerVisible;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="fixed inset-x-4 bottom-4 z-40 lg:hidden"
          style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        >
          <a
            href={calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full rounded-full bg-navy px-6 py-3.5 text-center text-sm font-semibold text-white shadow-card-hover active:scale-[0.98]"
          >
            Book a free call
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
