"use client";

import { FileCheck, GraduationCap, Lock, MapPin, ShieldCheck, UserCheck } from "lucide-react";
import { motion } from "framer-motion";
import { Reveal, RevealGroup, revealItemVariants } from "@/components/common/reveal";

const items = [
  {
    icon: ShieldCheck,
    title: "Verified Properties",
    description: "Thoroughly vetted documentation and ownership checks for your peace of mind.",
    accent: "primary",
  },
  {
    icon: FileCheck,
    title: "Legal Documentation",
    description: "Certificate of Occupancy and Governor's Consent verified before any offer.",
    accent: "secondary",
  },
  {
    icon: UserCheck,
    title: "Trusted Agents",
    description: "A licensed, background-checked team representing your interests exclusively.",
    accent: "primary",
  },
  {
    icon: Lock,
    title: "Secure Transactions",
    description: "Transparent closing processes with legal oversight to protect your investment.",
    accent: "secondary",
  },
  {
    icon: GraduationCap,
    title: "Professional Guidance",
    description: "Expert market analysis and strategic advice for families and institutions.",
    accent: "primary",
  },
  {
    icon: MapPin,
    title: "Prime Locations",
    description: "Exclusive access to high-yield neighborhoods in Lagos and Owerri.",
    accent: "secondary",
  },
];

export function Trust() {
  return (
    <section
      id="trust"
      className="mx-auto max-w-[1280px] scroll-mt-20 px-5 py-20 sm:px-8 sm:py-24 lg:px-margin-desktop"
    >
      <Reveal className="mb-12 text-center sm:mb-16">
        <h2 className="font-display text-headline-md text-primary">Why Families &amp; Investors Choose Us</h2>
        <p className="mx-auto mt-2 max-w-xl text-on-surface-variant">
          A rigorous, transparent process built to protect your capital from inspection to
          closing.
        </p>
      </Reveal>

      <RevealGroup className="grid grid-cols-1 gap-gutter sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <motion.div
            key={item.title}
            variants={revealItemVariants}
            className={`rounded-r-xl border-l-4 bg-surface-container p-8 shadow-sm transition-colors hover:bg-surface-container-high ${
              item.accent === "primary" ? "border-primary" : "border-brand-secondary"
            }`}
          >
            <item.icon
              className={`mb-4 h-10 w-10 ${
                item.accent === "primary" ? "text-primary" : "text-brand-secondary"
              }`}
            />
            <h3 className="mb-2 font-display text-headline-sm">{item.title}</h3>
            <p className="text-on-surface-variant">{item.description}</p>
          </motion.div>
        ))}
      </RevealGroup>
    </section>
  );
}
