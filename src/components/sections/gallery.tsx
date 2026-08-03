"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { galleryImages } from "@/lib/data";
import { Reveal, RevealGroup, revealItemVariants } from "@/components/common/reveal";
import { cn } from "@/lib/utils";

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const showPrev = useCallback(
    () => setActiveIndex((i) => (i === null ? null : (i - 1 + galleryImages.length) % galleryImages.length)),
    []
  );
  const showNext = useCallback(
    () => setActiveIndex((i) => (i === null ? null : (i + 1) % galleryImages.length)),
    []
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [activeIndex, close, showPrev, showNext]);

  const active = activeIndex !== null ? galleryImages[activeIndex] : null;

  return (
    <section id="gallery" className="scroll-mt-20 bg-surface-container-low py-20 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-margin-desktop">
        <Reveal className="mb-12 text-center sm:mb-16">
          <h2 className="font-display text-headline-md text-primary">Portfolio Gallery</h2>
          <p className="mx-auto mt-2 max-w-xl text-on-surface-variant">
            A curated look inside our Lagos and Owerri estates.
          </p>
        </Reveal>

        <RevealGroup className="grid auto-rows-[160px] grid-cols-2 gap-4 sm:auto-rows-[200px] sm:gap-5 lg:grid-cols-4">
          {galleryImages.map((image, index) => (
            <motion.button
              key={image.id}
              type="button"
              variants={revealItemVariants}
              onClick={() => setActiveIndex(index)}
              className={cn(
                "group relative overflow-hidden rounded-xl shadow-card",
                image.span === "row-span-2" && "row-span-2",
                image.span === "col-span-2" && "col-span-2"
              )}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-black/0 to-transparent p-4 opacity-0 transition-opacity group-hover:opacity-100">
                <span className="flex items-center gap-1.5 text-sm font-semibold text-white">
                  <Expand className="h-4 w-4" /> {image.location}
                </span>
              </div>
            </motion.button>
          ))}
        </RevealGroup>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-100 flex items-center justify-center bg-black/90 p-4 sm:p-10"
            onClick={close}
          >
            <button
              type="button"
              aria-label="Close gallery"
              onClick={close}
              className="absolute top-5 right-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              aria-label="Previous image"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              className="absolute left-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:left-6"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <motion.div
              key={active.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="relative h-[70vh] w-full max-w-3xl"
            >
              <Image
                src={active.src}
                alt={active.alt}
                fill
                sizes="90vw"
                className="rounded-xl object-contain"
              />
              <p className="mt-4 text-center text-sm font-semibold text-white/80">
                {active.location}
              </p>
            </motion.div>

            <button
              type="button"
              aria-label="Next image"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              className="absolute right-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-6"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
