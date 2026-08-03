"use client";

import Link from "next/link";
import {
  Building,
  Building2,
  Landmark,
  MapPinned,
  Trees,
  Waves,
  type LucideIcon,
} from "lucide-react";
import { locations } from "@/lib/data";
import { Reveal, RevealGroup, revealItemVariants } from "@/components/common/reveal";
import { motion } from "framer-motion";

const icons: Record<string, LucideIcon> = {
  Building2,
  Landmark,
  Building,
  MapPinned,
  Trees,
  Waves,
};

export function Locations() {
  const lagos = locations.filter((l) => l.city === "Lagos");
  const owerri = locations.filter((l) => l.city === "Owerri");

  return (
    <section id="locations" className="scroll-mt-20 bg-surface-container-low py-20 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-margin-desktop">
        <Reveal className="mb-12 text-center sm:mb-16">
          <h2 className="font-display text-headline-md text-primary">Prime Locations We Cover</h2>
          <p className="mx-auto mt-2 max-w-xl text-on-surface-variant">
            Deep local expertise across Lagos&apos; most sought-after districts and Owerri&apos;s
            growth corridors.
          </p>
        </Reveal>

        <div className="space-y-10">
          <div>
            <p className="mb-4 text-xs font-bold tracking-widest text-brand-secondary uppercase">
              Lagos
            </p>
            <RevealGroup className="grid grid-cols-2 gap-gutter sm:grid-cols-3 lg:grid-cols-6">
              {lagos.map((location) => (
                <LocationCard key={location.id} location={location} />
              ))}
            </RevealGroup>
          </div>

          <div>
            <p className="mb-4 text-xs font-bold tracking-widest text-brand-secondary uppercase">
              Imo State
            </p>
            <RevealGroup className="grid grid-cols-2 gap-gutter sm:grid-cols-3 lg:grid-cols-6">
              {owerri.map((location) => (
                <LocationCard key={location.id} location={location} />
              ))}
            </RevealGroup>
          </div>
        </div>
      </div>
    </section>
  );
}

function LocationCard({ location }: { location: (typeof locations)[number] }) {
  const Icon = icons[location.icon] ?? Building2;
  return (
    <motion.div variants={revealItemVariants}>
      <Link
        href={`/?location=${encodeURIComponent(location.name)}#properties`}
        className="group flex flex-col items-center rounded-xl bg-white p-6 text-center shadow-card transition-shadow hover:shadow-card-hover"
      >
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary-container/5 text-on-surface transition-all group-hover:bg-primary-container group-hover:text-white">
          <Icon className="h-7 w-7" />
        </div>
        <span className="font-display text-base font-semibold text-on-surface">
          {location.name}
        </span>
        <span className="mt-1 text-xs text-on-surface-variant">
          {location.propertyCount} listings
        </span>
      </Link>
    </motion.div>
  );
}
