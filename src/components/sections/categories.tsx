"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Building,
  Building2,
  Home,
  KeyRound,
  Map as MapIcon,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { categories } from "@/lib/data";
import { Reveal, RevealGroup, revealItemVariants } from "@/components/common/reveal";
import { motion } from "framer-motion";

const icons: Record<string, LucideIcon> = {
  Home,
  Building2,
  Map: MapIcon,
  Building,
  TrendingUp,
  KeyRound,
};

export function Categories() {
  return (
    <section className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-24 lg:px-margin-desktop">
      <Reveal className="mb-12 text-center sm:mb-16">
        <h2 className="font-display text-headline-md text-primary">Browse by Category</h2>
        <p className="mx-auto mt-2 max-w-xl text-on-surface-variant">
          Every category is hand-vetted — from turnkey luxury homes to titled land investments.
        </p>
      </Reveal>

      <RevealGroup className="grid grid-cols-1 gap-gutter sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => {
          const Icon = icons[category.icon] ?? Home;
          return (
            <motion.div key={category.id} variants={revealItemVariants}>
              <Link
                href={`/?type=${encodeURIComponent(category.name)}#properties`}
                className="group relative flex h-56 flex-col justify-end overflow-hidden rounded-xl shadow-card transition-all hover:shadow-card-hover"
              >
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                <div className="relative z-10 flex items-start justify-between p-5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                    {category.count} listings
                  </span>
                </div>
                <div className="relative z-10 p-5 pt-0 text-white">
                  <h3 className="font-display text-lg font-semibold">{category.name}</h3>
                  <p className="mt-1 text-sm text-white/80">{category.description}</p>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </RevealGroup>
    </section>
  );
}
