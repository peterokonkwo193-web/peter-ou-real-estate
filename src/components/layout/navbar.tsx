"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Menu, Phone, ShieldCheck } from "lucide-react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = siteConfig.nav
      .map((item) => document.querySelector(item.href))
      .filter((el): el is Element => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed top-0 z-50 w-full border-b border-transparent transition-all duration-300",
        scrolled
          ? "h-16 border-outline-variant/40 bg-surface/85 shadow-sm backdrop-blur-xl"
          : "h-20 bg-surface/60 backdrop-blur-md"
      )}
    >
      <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between px-5 md:px-8 lg:px-margin-desktop">
        <a href="#hero" className="flex items-center gap-2.5 md:gap-3">
          <Image
            src="/images/logo-mark.svg"
            alt="Peter O.U Real Estate logo"
            width={48}
            height={48}
            priority
            className={cn(
              "w-auto transition-all duration-300",
              scrolled ? "h-8" : "h-9 md:h-10"
            )}
          />
          <span className="font-display text-lg font-bold tracking-tight text-primary md:text-xl">
            Peter O.U
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {siteConfig.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={cn(
                "border-b-2 border-transparent pb-1 text-sm font-semibold text-on-surface-variant transition-colors hover:text-primary",
                activeSection === item.href && "border-brand-secondary text-primary"
              )}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="flex items-center gap-1.5 rounded-full bg-primary px-6 py-2.5 text-xs font-bold tracking-widest text-primary-foreground uppercase transition-all hover:shadow-card-hover active:scale-95"
          >
            <ShieldCheck className="h-4 w-4" />
            Premium Access
          </a>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={siteConfig.phoneHref}
            aria-label="Call us"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary"
          >
            <Phone className="h-5 w-5" />
          </a>
          <Sheet>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open menu"
                className="flex h-10 w-10 items-center justify-center rounded-full text-primary"
              >
                <Menu className="h-6 w-6" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[86vw] max-w-sm bg-surface p-0">
              <SheetHeader className="border-b border-outline-variant/40 px-6 py-5">
                <SheetTitle className="flex items-center gap-2 font-display text-lg text-primary">
                  <Image src="/images/logo-mark.svg" alt="" width={32} height={32} className="h-7 w-7" />
                  Peter O.U
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 px-4 py-6">
                {siteConfig.nav.map((item) => (
                  <SheetClose asChild key={item.href}>
                    <a
                      href={item.href}
                      className="rounded-lg px-3 py-3 text-base font-semibold text-on-surface transition-colors hover:bg-surface-container hover:text-primary"
                    >
                      {item.label}
                    </a>
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-auto space-y-3 border-t border-outline-variant/40 px-6 py-6">
                <SheetClose asChild>
                  <a
                    href="#contact"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-bold tracking-widest text-primary-foreground uppercase"
                  >
                    Premium Access
                  </a>
                </SheetClose>
                <a
                  href={siteConfig.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-outline-variant px-6 py-3.5 text-sm font-bold text-on-surface"
                >
                  WhatsApp Us
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
}
