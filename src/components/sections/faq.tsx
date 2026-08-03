"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/lib/data";
import { Reveal } from "@/components/common/reveal";

export function Faq() {
  return (
    <section className="bg-surface-container-low py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Reveal className="mb-10 text-center sm:mb-12">
          <h2 className="font-display text-headline-md text-primary">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-on-surface-variant">
            Everything you need to know before your first inspection.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq) => (
              <AccordionItem
                key={faq.id}
                value={faq.id}
                className="rounded-xl border border-outline-variant/50 bg-surface-container-lowest px-5 last:border-b sm:px-6"
              >
                <AccordionTrigger className="py-5 text-left font-display text-base font-semibold text-on-surface hover:no-underline sm:text-lg">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-on-surface-variant sm:text-base">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
