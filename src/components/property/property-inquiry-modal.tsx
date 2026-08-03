"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { BedDouble, Bath, CheckCircle2, Loader2, MapPin, Ruler } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { inquiryFormSchema, type InquiryFormValues } from "@/lib/validations";
import type { Property } from "@/types";
import { cn } from "@/lib/utils";

export type InquiryType = "View Property" | "Book Inspection" | "Contact Agent";

interface PropertyInquiryModalProps {
  property: Property | null;
  defaultType: InquiryType;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const inquiryTypes: InquiryType[] = ["View Property", "Book Inspection", "Contact Agent"];

export function PropertyInquiryModal({
  property,
  defaultType,
  open,
  onOpenChange,
}: PropertyInquiryModalProps) {
  const [type, setType] = useState<InquiryType>(defaultType);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<InquiryFormValues>({
    resolver: zodResolver(inquiryFormSchema),
    defaultValues: { inquiryType: defaultType },
  });

  // Sync local form state to the prop that opened this dialog.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (open) {
      setType(defaultType);
      setValue("inquiryType", defaultType);
      setSuccess(false);
    }
  }, [open, defaultType, setValue]);
  /* eslint-enable react-hooks/set-state-in-effect */

  const onSubmit = async () => {
    await new Promise((resolve) => setTimeout(resolve, 1100));
    setSuccess(true);
    reset();
  };

  if (!property) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] w-[min(94vw,720px)] max-w-none overflow-y-auto rounded-2xl border-none bg-surface-container-lowest p-0 sm:max-w-none">
        <div className="relative h-56 w-full overflow-hidden rounded-t-2xl sm:h-64">
          <Image
            src={property.image}
            alt={property.title}
            fill
            sizes="720px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
          <div className="absolute bottom-4 left-5 right-5 text-white">
            <span className="text-xs font-semibold tracking-widest uppercase text-secondary-fixed-dim">
              {property.location}
            </span>
            <DialogTitle className="mt-1 font-display text-2xl font-semibold text-white">
              {property.title}
            </DialogTitle>
          </div>
        </div>

        <div className="px-5 pb-6 pt-5 sm:px-8 sm:pb-8">
          <DialogHeader className="hidden">
            <DialogTitle>{property.title}</DialogTitle>
            <DialogDescription>Property inquiry form</DialogDescription>
          </DialogHeader>

          <div className="mb-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-outline-variant/40 pb-6 text-sm text-on-surface-variant">
            <span className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-brand-secondary" /> {property.location}
            </span>
            {property.beds > 0 && (
              <span className="flex items-center gap-1.5">
                <BedDouble className="h-4 w-4" /> {property.beds} Beds
              </span>
            )}
            <span className="flex items-center gap-1.5">
              <Bath className="h-4 w-4" /> {property.baths} Baths
            </span>
            <span className="flex items-center gap-1.5">
              <Ruler className="h-4 w-4" /> {property.size}
            </span>
            <span className="ml-auto font-display text-lg font-semibold text-brand-secondary">
              {property.priceLabel}
            </span>
          </div>

          <p className="mb-6 text-sm leading-relaxed text-on-surface-variant">
            {property.description}
          </p>

          <div className="mb-6 flex flex-wrap gap-2">
            {property.amenities.map((amenity) => (
              <span
                key={amenity}
                className="rounded-full bg-primary-container/10 px-3 py-1 text-xs font-medium text-primary"
              >
                {amenity}
              </span>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {success ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center gap-3 rounded-xl bg-primary/5 px-6 py-10 text-center"
              >
                <CheckCircle2 className="h-12 w-12 text-primary" />
                <p className="font-display text-lg font-semibold text-on-surface">
                  Request received
                </p>
                <p className="max-w-sm text-sm text-on-surface-variant">
                  A Peter O.U specialist will reach out within one business day to confirm your{" "}
                  {type.toLowerCase()}.
                </p>
                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  className="mt-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground"
                >
                  Close
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="space-y-4"
              >
                <div className="grid grid-cols-3 gap-2">
                  {inquiryTypes.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => {
                        setType(option);
                        setValue("inquiryType", option);
                      }}
                      className={cn(
                        "rounded-lg border px-2 py-2.5 text-xs font-semibold transition-colors sm:text-sm",
                        type === option
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:border-primary/50"
                      )}
                    >
                      {option}
                    </button>
                  ))}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <input
                      placeholder="Your Name"
                      className="w-full rounded-lg border border-outline-variant bg-surface-container px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/30"
                      {...register("name")}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
                    )}
                  </div>
                  <div>
                    <input
                      placeholder="Email Address"
                      type="email"
                      className="w-full rounded-lg border border-outline-variant bg-surface-container px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/30"
                      {...register("email")}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                <div>
                  <input
                    placeholder="Phone Number"
                    type="tel"
                    className="w-full rounded-lg border border-outline-variant bg-surface-container px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/30"
                    {...register("phone")}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>
                  )}
                </div>

                <textarea
                  placeholder="Anything specific you'd like us to know? (optional)"
                  rows={3}
                  className="w-full rounded-lg border border-outline-variant bg-surface-container px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/30"
                  {...register("message")}
                />

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-sm font-bold tracking-wide text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-primary/90 disabled:opacity-70"
                >
                  {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
                  {isSubmitting ? "Sending Request…" : `Submit ${type} Request`}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </DialogContent>
    </Dialog>
  );
}
