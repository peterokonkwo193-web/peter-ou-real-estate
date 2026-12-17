"use client";

import { SearchBar } from "@/components/sections/search-bar";
import { StoneHouseScrollHero } from "@/components/ui/stone-house-scroll-hero";

export function Hero() {
  return <StoneHouseScrollHero id="hero" className="-mt-20" searchSlot={<SearchBar />} />;
}
