"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { testimonials } from "@/lib/data";
import { Reveal } from "@/components/common/reveal";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" }, [
    Autoplay({ delay: 6000, stopOnInteraction: true, stopOnMouseEnter: true }),
  ]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  /* eslint-disable react-hooks/set-state-in-effect -- syncing local state from the embla-carousel instance on init/subscribe */
  useEffect(() => {
    if (!emblaApi) return;
    setScrollSnaps(emblaApi.scrollSnapList());
    onSelect();
    emblaApi.on("select", onSelect);
  }, [emblaApi, onSelect]);
  /* eslint-enable react-hooks/set-state-in-effect */

  return (
    <section className="mx-auto max-w-[1280px] overflow-hidden px-5 py-20 sm:px-8 sm:py-24 lg:px-margin-desktop">
      <Reveal className="mb-12 text-center sm:mb-16">
        <h2 className="font-display text-headline-md text-primary">Client Success Stories</h2>
        <p className="mx-auto mt-2 max-w-xl text-on-surface-variant">
          Real families and investors, real closings — across Lagos and Owerri.
        </p>
      </Reveal>

      <div className="overflow-hidden" ref={emblaRef}>
        <div className="-ml-6 flex">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="min-w-0 shrink-0 grow-0 basis-full pl-6 sm:basis-1/2"
            >
              <div className="glass-card flex h-full flex-col rounded-xl border border-white/40 p-8 shadow-sm transition-all hover:shadow-xl sm:p-10">
                <Quote className="mb-5 h-9 w-9 fill-brand-secondary text-brand-secondary" />
                <div className="mb-3 flex gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-brand-secondary text-brand-secondary" />
                  ))}
                </div>
                <p className="mb-8 flex-1 text-body-lg text-on-surface italic">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-container font-bold text-white">
                    {testimonial.initials}
                  </div>
                  <div>
                    <p className="font-display text-headline-sm">{testimonial.name}</p>
                    <p className="text-sm text-brand-secondary">
                      {testimonial.role} · {testimonial.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex items-center justify-center gap-4">
        <button
          type="button"
          aria-label="Previous testimonial"
          onClick={() => emblaApi?.scrollPrev()}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-outline-variant text-on-surface hover:border-primary hover:text-primary"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="flex gap-2">
          {scrollSnaps.map((_, index) => (
            <button
              key={index}
              aria-label={`Go to testimonial ${index + 1}`}
              onClick={() => emblaApi?.scrollTo(index)}
              className={cn(
                "h-2 rounded-full transition-all",
                index === selectedIndex ? "w-6 bg-primary" : "w-2 bg-outline-variant"
              )}
            />
          ))}
        </div>
        <button
          type="button"
          aria-label="Next testimonial"
          onClick={() => emblaApi?.scrollNext()}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-outline-variant text-on-surface hover:border-primary hover:text-primary"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
