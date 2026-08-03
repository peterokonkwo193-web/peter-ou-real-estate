import { Suspense } from "react";
import { Hero } from "@/components/sections/hero";
import { FeaturedProperties } from "@/components/sections/featured-properties";
import { Categories } from "@/components/sections/categories";
import { Locations } from "@/components/sections/locations";
import { Trust } from "@/components/sections/trust";
import { AboutStats } from "@/components/sections/about-stats";
import { Testimonials } from "@/components/sections/testimonials";
import { Gallery } from "@/components/sections/gallery";
import { MapSection } from "@/components/sections/map-section";
import { Faq } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Suspense fallback={<div className="h-[600px]" />}>
        <FeaturedProperties />
      </Suspense>
      <Categories />
      <Locations />
      <Trust />
      <AboutStats />
      <Testimonials />
      <Gallery />
      <MapSection />
      <Faq />
      <Contact />
    </>
  );
}
