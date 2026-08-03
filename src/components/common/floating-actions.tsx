"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function FloatingActions() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <div className="fixed bottom-6 right-4 z-100 flex flex-col items-end gap-3 md:bottom-8 md:right-8">
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            key="back-to-top"
            type="button"
            aria-label="Back to top"
            onClick={scrollToTop}
            initial={{ opacity: 0, scale: 0.6, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6, y: 10 }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.92 }}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-outline-variant bg-surface-container-lowest text-primary shadow-card hover:shadow-card-hover"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>

      <motion.a
        href={siteConfig.phoneHref}
        aria-label={`Call ${siteConfig.name}`}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0px_10px_40px_rgba(0,92,85,0.35)] md:h-14 md:w-14"
      >
        <Phone className="h-5 w-5 md:h-6 md:w-6" fill="currentColor" />
        <span className="pointer-events-none absolute right-full mr-4 hidden whitespace-nowrap rounded-lg bg-on-surface px-3 py-1.5 text-sm font-semibold text-surface opacity-0 shadow-lg transition-all group-hover:opacity-100 md:block">
          Call Now
        </span>
      </motion.a>

      <motion.a
        href={siteConfig.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        animate={{ y: [0, -6, 0] }}
        transition={{ y: { duration: 2.4, repeat: Infinity, ease: "easeInOut" } }}
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-[0px_10px_40px_rgba(37,211,102,0.4)] md:h-16 md:w-16"
      >
        <MessageCircle className="h-6 w-6 md:h-7 md:w-7" fill="currentColor" />
        <span className="pointer-events-none absolute right-full mr-4 hidden whitespace-nowrap rounded-lg bg-white px-4 py-2 font-bold text-whatsapp opacity-0 shadow-lg transition-all group-hover:opacity-100 md:block">
          Chat with Peter
        </span>
      </motion.a>
    </div>
  );
}
