"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Bath, BedDouble, CalendarCheck, ChevronRight, MessageSquare, Ruler } from "lucide-react";
import type { Property, PropertyStatus } from "@/types";
import { cn } from "@/lib/utils";
import {
  PropertyInquiryModal,
  type InquiryType,
} from "@/components/property/property-inquiry-modal";

const statusStyles: Record<PropertyStatus, string> = {
  "New Listing": "bg-primary text-primary-foreground",
  Premium: "bg-brand-secondary text-on-brand-secondary",
  "Hot Deal": "bg-on-secondary-fixed-variant text-secondary-fixed",
  Available: "border border-outline-variant bg-surface-container-lowest/90 text-on-surface-variant",
  Sold: "bg-on-surface/85 text-surface",
};

interface PropertyCardProps {
  property: Property;
  priority?: boolean;
  delay?: number;
}

export function PropertyCard({ property, priority, delay = 0 }: PropertyCardProps) {
  const [open, setOpen] = useState(false);
  const [inquiryType, setInquiryType] = useState<InquiryType>("View Property");

  const openModal = (type: InquiryType) => {
    setInquiryType(type);
    setOpen(true);
  };

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
        className="group flex h-full flex-col overflow-hidden rounded-xl bg-surface-container-lowest shadow-card transition-all hover:shadow-card-hover"
      >
        <div className="relative h-64 overflow-hidden sm:h-72">
          <Image
            src={property.image}
            alt={`${property.title} in ${property.location}`}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div
            className={cn(
              "absolute top-4 right-4 rounded-full px-3 py-1 text-[11px] font-bold tracking-widest uppercase",
              statusStyles[property.status]
            )}
          >
            {property.status}
          </div>
          <div className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-center gap-3 bg-gradient-to-t from-black/70 to-transparent p-4 transition-transform duration-300 group-hover:translate-y-0">
            <button
              type="button"
              onClick={() => openModal("Book Inspection")}
              className="flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-2 text-xs font-semibold text-on-surface hover:bg-white"
            >
              <CalendarCheck className="h-3.5 w-3.5" /> Inspect
            </button>
            <button
              type="button"
              onClick={() => openModal("Contact Agent")}
              className="flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-2 text-xs font-semibold text-on-surface hover:bg-white"
            >
              <MessageSquare className="h-3.5 w-3.5" /> Contact
            </button>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <span className="text-xs font-semibold tracking-widest text-brand-secondary uppercase">
            {property.location}
          </span>
          <h3 className="mt-1 mb-4 font-display text-xl font-semibold text-on-surface">
            {property.title}
          </h3>
          <div className="mb-6 flex flex-wrap items-center gap-4 text-sm text-on-surface-variant">
            {property.beds > 0 && (
              <span className="flex items-center gap-1.5">
                <BedDouble className="h-4.5 w-4.5" /> {property.beds}
              </span>
            )}
            <span className="flex items-center gap-1.5">
              <Bath className="h-4.5 w-4.5" /> {property.baths}
            </span>
            <span className="flex items-center gap-1.5">
              <Ruler className="h-4.5 w-4.5" /> {property.size}
            </span>
          </div>
          <div className="mt-auto flex items-center justify-between border-t border-outline-variant/30 pt-5">
            <p className="font-display text-xl font-semibold text-brand-secondary">
              {property.priceLabel}
            </p>
            <button
              type="button"
              onClick={() => openModal("View Property")}
              aria-label={`View ${property.title}`}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-container/10 text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </motion.article>

      <PropertyInquiryModal
        property={property}
        defaultType={inquiryType}
        open={open}
        onOpenChange={setOpen}
      />
    </>
  );
}
