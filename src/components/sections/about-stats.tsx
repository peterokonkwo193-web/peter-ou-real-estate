"use client";

import Image from "next/image";
import { Award } from "lucide-react";
import { stats } from "@/lib/data";
import { Reveal } from "@/components/common/reveal";
import { AnimatedCounter } from "@/components/common/animated-counter";

export function AboutStats() {
  return (
    <section id="about" className="scroll-mt-20 overflow-hidden bg-surface-container-highest py-20 sm:py-24">
      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-margin-desktop">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal direction="right">
            <div className="relative mb-6 inline-block">
              <div className="absolute -inset-4 rounded-full bg-primary/10 blur-2xl" />
              <span className="relative text-xs font-bold tracking-widest text-brand-secondary uppercase">
                Our Founder
              </span>
            </div>
            <h2 className="mb-6 font-display text-display-lg-mobile text-primary">
              Meet Peter O.U
            </h2>
            <p className="mb-12 text-body-lg text-on-surface-variant">
              With over half a decade of excellence, I have positioned myself as a premier
              curator of architectural luxury in Nigeria. My mission is to bridge the gap between
              visionary architecture and investors seeking stability and class.
            </p>
            <div className="grid grid-cols-2 gap-8">
              {stats.map((stat) => (
                <div key={stat.id} className="border-b border-outline-variant pb-4">
                  <p className="font-display text-display-lg-mobile text-brand-secondary">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
                  </p>
                  <p className="text-xs text-on-surface-variant uppercase">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal direction="left" delay={0.15} className="relative">
            <div className="relative z-20 aspect-4/5 overflow-hidden rounded-xl bg-primary shadow-2xl">
              <Image
                src="/images/peter-ou-portrait.jpg"
                alt="Okonkwo Peter Uzo, Founder and Principal Consultant of Peter O.U Real Estate"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-top grayscale"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-8 text-white sm:p-10">
                <p className="font-display text-2xl font-semibold">Okonkwo Peter Uzo</p>
                <p className="mt-1 max-w-[260px] text-sm text-white/80">
                  Founder &amp; Principal Consultant, Peter O.U Real Estate
                </p>
              </div>
            </div>
            <div className="absolute -right-8 -bottom-8 -z-10 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
            <div className="absolute top-1/2 -left-6 z-30 hidden -translate-y-1/2 sm:-left-12 lg:block">
              <div className="flex items-center gap-4 rounded-xl border-l-4 border-brand-secondary bg-white p-6 shadow-xl">
                <Award className="h-8 w-8 text-brand-secondary" />
                <div>
                  <p className="font-display text-headline-sm">#1 Choice</p>
                  <p className="text-on-surface-variant">Lekki Investors</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
