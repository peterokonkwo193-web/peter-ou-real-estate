"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ArrowRight, ChevronLeft, ChevronRight, SearchX } from "lucide-react";
import { properties } from "@/lib/data";
import { PropertyCard } from "@/components/property/property-card";
import { Reveal } from "@/components/common/reveal";
import { cn } from "@/lib/utils";

function parseBudgetRange(range: string): [number, number] {
  switch (range) {
    case "₦50M - ₦150M":
      return [50_000_000, 150_000_000];
    case "₦150M - ₦500M":
      return [150_000_000, 500_000_000];
    case "₦500M - ₦1B":
      return [500_000_000, 1_000_000_000];
    case "₦1B+":
      return [1_000_000_000, Infinity];
    default:
      return [0, Infinity];
  }
}

export function FeaturedProperties() {
  const searchParams = useSearchParams();
  const location = searchParams.get("location") ?? "";
  const type = searchParams.get("type") ?? "";
  const budget = searchParams.get("budget") ?? "";
  const beds = searchParams.get("beds") ?? "";
  const hasFilters = Boolean(location || type || budget || beds);

  const filtered = useMemo(() => {
    if (!hasFilters) return properties;
    const [min, max] = budget ? parseBudgetRange(budget) : [0, Infinity];
    const result = properties.filter((property) => {
      if (location && !property.location.toLowerCase().includes(location.toLowerCase())) {
        return false;
      }
      if (type && property.category !== type) return false;
      if (budget && (property.price < min || property.price > max)) return false;
      if (beds) {
        const wanted = beds === "5+" ? 5 : Number(beds);
        if (beds === "5+" ? property.beds < wanted : property.beds !== wanted) return false;
      }
      return true;
    });
    return result.length > 0 ? result : properties;
  }, [location, type, budget, beds, hasFilters]);

  const noExactMatches = hasFilters && filtered.length === properties.length;

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" }, [
    Autoplay({ delay: 5500, stopOnInteraction: true, stopOnMouseEnter: true }),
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
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    emblaApi?.reInit();
  }, [emblaApi, filtered]);

  return (
    <section
      id="properties"
      className="mx-auto max-w-[1280px] scroll-mt-20 px-5 py-20 sm:px-8 sm:py-24 lg:px-margin-desktop"
    >
      <Reveal>
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:mb-12 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-headline-md text-primary">
              {hasFilters ? "Search Results" : "Featured Collection"}
            </h2>
            <p className="mt-2 text-on-surface-variant">
              {noExactMatches
                ? "No exact matches — here is our full curated collection instead."
                : "Exclusive listings curated for the discerning investor."}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden items-center gap-2 font-semibold text-brand-secondary transition-all hover:gap-3 sm:flex"
            >
              View Full Portfolio <ArrowRight className="h-4 w-4" />
            </a>
            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Previous property"
                onClick={() => emblaApi?.scrollPrev()}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-outline-variant text-on-surface transition-colors hover:border-primary hover:text-primary"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next property"
                onClick={() => emblaApi?.scrollNext()}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-outline-variant text-on-surface transition-colors hover:border-primary hover:text-primary"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </Reveal>

      {noExactMatches && (
        <div className="mb-8 flex items-center gap-2 rounded-lg bg-secondary-container/20 px-4 py-3 text-sm font-medium text-on-secondary-container">
          <SearchX className="h-4 w-4 shrink-0" /> Try adjusting your filters for more specific
          matches.
        </div>
      )}

      <div className="overflow-hidden" ref={emblaRef}>
        <div className="-ml-6 flex">
          {filtered.map((property, index) => (
            <div
              key={property.id}
              className="min-w-0 shrink-0 grow-0 basis-full pl-6 sm:basis-1/2 lg:basis-1/3"
            >
              <PropertyCard property={property} priority={index === 0} delay={index * 0.08} />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex justify-center gap-2">
        {scrollSnaps.map((_, index) => (
          <button
            key={index}
            aria-label={`Go to slide ${index + 1}`}
            onClick={() => emblaApi?.scrollTo(index)}
            className={cn(
              "h-2 rounded-full transition-all",
              index === selectedIndex ? "w-6 bg-primary" : "w-2 bg-outline-variant"
            )}
          />
        ))}
      </div>
    </section>
  );
}
