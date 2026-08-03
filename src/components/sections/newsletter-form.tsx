"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { newsletterSchema, type NewsletterValues } from "@/lib/validations";
import { cn } from "@/lib/utils";

export function NewsletterForm({ variant = "light" }: { variant?: "light" | "dark" }) {
  const [status, setStatus] = useState<"idle" | "success">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterValues>({ resolver: zodResolver(newsletterSchema) });

  const onSubmit = async () => {
    await new Promise((resolve) => setTimeout(resolve, 900));
    setStatus("success");
    reset();
    setTimeout(() => setStatus("idle"), 4000);
  };

  const dark = variant === "dark";

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-2">
        <div
          className={cn(
            "flex overflow-hidden rounded-lg",
            dark ? "bg-white/5" : "border border-outline-variant bg-surface-container-lowest"
          )}
        >
          <input
            type="email"
            placeholder="Email address"
            aria-label="Email address"
            className={cn(
              "w-full bg-transparent px-4 py-2.5 text-sm outline-none placeholder:opacity-60",
              dark ? "text-surface" : "text-on-surface"
            )}
            {...register("email")}
          />
          <button
            type="submit"
            disabled={isSubmitting}
            aria-label="Subscribe"
            className="flex shrink-0 items-center justify-center bg-primary px-4 text-primary-foreground transition-colors hover:bg-primary/85 disabled:opacity-70"
          >
            {isSubmitting ? (
              <Loader2 className="h-4.5 w-4.5 animate-spin" />
            ) : (
              <Send className="h-4.5 w-4.5" />
            )}
          </button>
        </div>
        {errors.email && (
          <p className="text-xs font-medium text-red-400">{errors.email.message}</p>
        )}
      </form>
      <AnimatePresence>
        {status === "success" && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={cn(
              "mt-2 flex items-center gap-1.5 text-xs font-semibold",
              dark ? "text-primary-fixed-dim" : "text-primary"
            )}
          >
            <CheckCircle2 className="h-3.5 w-3.5" /> Subscribed — welcome aboard.
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
