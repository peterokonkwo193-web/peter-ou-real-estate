"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, ChevronDown, ShieldCheck } from "lucide-react";
import { SearchBar } from "@/components/sections/search-bar";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[92vh] items-center justify-center overflow-hidden pt-10 pb-16 sm:pt-16"
    >
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 12, ease: "easeOut" }}
          className="relative h-full w-full"
        >
          <Image
            src="/images/hero-lekki-mansion.png"
            alt="Cinematic view of a luxury modern mansion in Lekki Phase 1, Lagos"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/45 to-black/70" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-[1280px] flex-col items-center px-5 text-center text-white sm:px-8 lg:px-margin-desktop">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 flex flex-wrap justify-center gap-3"
        >
          <span className="flex items-center gap-2 rounded-full border border-secondary-fixed/30 bg-secondary-container/20 px-4 py-1.5 text-xs font-semibold tracking-wide text-secondary-fixed backdrop-blur-md sm:text-sm">
            <ShieldCheck className="h-4 w-4" /> Trusted Consultant
          </span>
          <span className="flex items-center gap-2 rounded-full border border-primary-fixed/30 bg-primary-container/25 px-4 py-1.5 text-xs font-semibold tracking-wide text-primary-fixed backdrop-blur-md sm:text-sm">
            <CheckCircle2 className="h-4 w-4" /> Verified Listings
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-6 max-w-4xl font-display text-display-lg-mobile leading-tight text-balance sm:text-display-lg"
        >
          Find Premium Properties in Lagos &amp; Owerri
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mb-10 max-w-2xl text-body-lg opacity-90"
        >
          Helping families and investors secure luxury homes, land, apartments, and commercial
          properties in Nigeria&apos;s fastest-growing cities.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mb-10 flex w-full flex-col justify-center gap-4 sm:flex-row"
        >
          <a
            href="#properties"
            className="flex items-center justify-center gap-2 rounded-xl bg-primary px-10 py-4 font-display text-headline-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90"
          >
            Browse Properties
          </a>
          <a
            href="#contact"
            className="flex items-center justify-center gap-2 rounded-xl border-2 border-secondary-fixed px-10 py-4 font-display text-headline-sm font-semibold text-secondary-fixed backdrop-blur-sm transition-all hover:bg-secondary-fixed/10"
          >
            Book Free Consultation
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="w-full max-w-4xl"
        >
          <SearchBar />
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 text-white/70 sm:block"
      >
        <ChevronDown className="h-6 w-6" />
      </motion.div>
    </section>
  );
}
