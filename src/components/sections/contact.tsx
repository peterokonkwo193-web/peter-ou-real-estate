"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Loader2, Mail, Phone, Send } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { contactFormSchema, type ContactFormValues } from "@/lib/validations";
import { siteConfig } from "@/lib/site-config";
import { Reveal } from "@/components/common/reveal";

const locationOptions = ["Lekki / Ikoyi", "Victoria Island / Ajah", "Chevron / Epe", "Owerri / New Owerri"];
const budgetOptions = ["₦50M - ₦150M", "₦150M - ₦500M", "₦500M+"];

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({ resolver: zodResolver(contactFormSchema) });

  const onSubmit = async () => {
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="scroll-mt-20 bg-primary py-20 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-margin-desktop">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal direction="right" className="text-primary-foreground">
            <h2 className="mb-8 font-display text-display-lg-mobile sm:text-display-lg">
              Ready to Secure Your Legacy?
            </h2>
            <p className="mb-12 text-body-lg opacity-90">
              Book a private inspection or consultation to discuss your real estate goals in
              Lagos or Owerri. Our specialists are ready to guide you.
            </p>
            <div className="space-y-8">
              <a href={siteConfig.phoneHref} className="flex items-start gap-4">
                <span className="rounded-lg bg-on-primary-container/20 p-3">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs tracking-widest text-primary-fixed uppercase">
                    Direct Line
                  </p>
                  <p className="font-display text-headline-sm">{siteConfig.phone}</p>
                </div>
              </a>
              <a href={siteConfig.emailHref} className="flex items-start gap-4">
                <span className="rounded-lg bg-on-primary-container/20 p-3">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs tracking-widest text-primary-fixed uppercase">
                    Email Enquiries
                  </p>
                  <p className="font-display text-headline-sm break-all">{siteConfig.email}</p>
                </div>
              </a>
            </div>
          </Reveal>

          <Reveal direction="left" delay={0.15}>
            <div className="rounded-xl bg-white p-6 shadow-2xl sm:p-10">
              <h3 className="mb-8 text-center font-display text-headline-sm text-primary">
                Schedule Inspection
              </h3>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center gap-3 py-10 text-center"
                  >
                    <CheckCircle2 className="h-12 w-12 text-primary" />
                    <p className="font-display text-lg font-semibold text-on-surface">
                      Request sent successfully
                    </p>
                    <p className="max-w-sm text-sm text-on-surface-variant">
                      Thank you — a specialist will contact you within one business day to
                      confirm your inspection.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit(onSubmit)}
                    noValidate
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <input
                          placeholder="Your Name"
                          className="w-full rounded-lg border-none bg-surface-container px-4 py-3 outline-none focus:ring-2 focus:ring-primary"
                          {...register("name")}
                        />
                        {errors.name && (
                          <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
                        )}
                      </div>
                      <div>
                        <input
                          type="email"
                          placeholder="Email Address"
                          className="w-full rounded-lg border-none bg-surface-container px-4 py-3 outline-none focus:ring-2 focus:ring-primary"
                          {...register("email")}
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <input
                          type="tel"
                          placeholder="Phone Number"
                          className="w-full rounded-lg border-none bg-surface-container px-4 py-3 outline-none focus:ring-2 focus:ring-primary"
                          {...register("phone")}
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>
                        )}
                      </div>
                      <div>
                        <Controller
                          control={control}
                          name="location"
                          render={({ field }) => (
                            <Select value={field.value} onValueChange={field.onChange}>
                              <SelectTrigger className="h-[46px] w-full rounded-lg border-none bg-surface-container px-4 text-on-surface-variant focus:ring-2 focus:ring-primary">
                                <SelectValue placeholder="Preferred Location" />
                              </SelectTrigger>
                              <SelectContent>
                                {locationOptions.map((loc) => (
                                  <SelectItem key={loc} value={loc}>
                                    {loc}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          )}
                        />
                        {errors.location && (
                          <p className="mt-1 text-xs text-red-600">{errors.location.message}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <Controller
                        control={control}
                        name="budget"
                        render={({ field }) => (
                          <Select value={field.value} onValueChange={field.onChange}>
                            <SelectTrigger className="h-[46px] w-full rounded-lg border-none bg-surface-container px-4 text-on-surface-variant focus:ring-2 focus:ring-primary">
                              <SelectValue placeholder="Budget Range" />
                            </SelectTrigger>
                            <SelectContent>
                              {budgetOptions.map((range) => (
                                <SelectItem key={range} value={range}>
                                  {range}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        )}
                      />
                      {errors.budget && (
                        <p className="mt-1 text-xs text-red-600">{errors.budget.message}</p>
                      )}
                    </div>

                    <div>
                      <textarea
                        placeholder="Tell us about your requirements..."
                        rows={4}
                        className="w-full rounded-lg border-none bg-surface-container px-4 py-3 outline-none focus:ring-2 focus:ring-primary"
                        {...register("message")}
                      />
                      {errors.message && (
                        <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-4 font-display text-headline-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-primary/95 disabled:opacity-70"
                    >
                      {isSubmitting ? (
                        <Loader2 className="h-5 w-5 animate-spin" />
                      ) : (
                        <Send className="h-5 w-5" />
                      )}
                      {isSubmitting ? "Sending…" : "Send Request"}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
