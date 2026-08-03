"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { Reveal } from "@/components/common/reveal";
import { cn } from "@/lib/utils";

const cities = [
  {
    id: "lagos",
    label: "Lagos",
    query: "Lekki Phase 1, Lagos, Nigeria",
    areas: ["Lekki", "Ikoyi", "Victoria Island", "Ajah", "Chevron", "Epe"],
  },
  {
    id: "owerri",
    label: "Owerri",
    query: "New Owerri, Owerri Municipal, Imo State, Nigeria",
    areas: ["Owerri Municipal", "New Owerri", "Irete"],
  },
] as const;

export function MapSection() {
  const [active, setActive] = useState<(typeof cities)[number]["id"]>("lagos");
  const city = cities.find((c) => c.id === active)!;

  return (
    <section className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-24 lg:px-margin-desktop">
      <Reveal className="mb-10 text-center sm:mb-12">
        <h2 className="font-display text-headline-md text-primary">Where We Operate</h2>
        <p className="mx-auto mt-2 max-w-xl text-on-surface-variant">
          Two markets, one standard of excellence — explore our coverage areas.
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mb-6 flex justify-center gap-2">
          {cities.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setActive(c.id)}
              className={cn(
                "rounded-full px-6 py-2.5 text-sm font-bold tracking-wide transition-all",
                active === c.id
                  ? "bg-primary text-primary-foreground shadow-card"
                  : "bg-surface-container text-on-surface-variant hover:bg-surface-container-high"
              )}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[2fr_1fr]">
          <div className="h-[380px] overflow-hidden rounded-xl shadow-card sm:h-[440px]">
            <iframe
              key={city.id}
              title={`Map of ${city.label} coverage area`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(city.query)}&output=embed`}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="rounded-xl bg-surface-container-low p-6 sm:p-8">
            <h3 className="mb-1 font-display text-headline-sm text-primary">{city.label}</h3>
            <p className="mb-6 text-sm text-on-surface-variant">Areas we actively serve</p>
            <ul className="space-y-3">
              {city.areas.map((area) => (
                <li key={area} className="flex items-center gap-2.5 text-sm font-medium text-on-surface">
                  <MapPin className="h-4 w-4 shrink-0 text-brand-secondary" />
                  {area}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
