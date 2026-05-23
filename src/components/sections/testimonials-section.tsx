"use client";

import { motion } from "framer-motion";
import { QuoteIcon, StarIcon } from "lucide-react";

import { Stagger, staggerItem } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { testimonials } from "@/lib/landing-data";

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="x-section px-4 sm:px-6">
      <div className="x-container">
        <SectionHeading
          eyebrow="Market signal"
          title="Trusted by people who shape taste."
          description="Xcalibur is built for stylists, collectors, buyers, and founders who want restraint, precision, and impossible-to-ignore presence."
        />

        <Stagger className="mt-18 grid gap-5 lg:grid-cols-3 lg:gap-6">
          {testimonials.map((testimonial) => (
            <motion.article
              key={testimonial.name}
              variants={staggerItem}
              className="x-panel x-panel-hover rounded-xl p-7 sm:p-8"
            >
              <div className="mb-8 flex items-center justify-between">
                <QuoteIcon className="size-6 text-stone-200/75" />
                <div className="flex gap-1 text-stone-200/75" aria-label="Five star rating">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <StarIcon key={index} className="size-3.5 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-pretty text-lg leading-8 text-zinc-200/95">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <div className="mt-8 flex items-center gap-3">
                <div className="x-surface grid size-11 place-items-center rounded-lg text-sm font-medium text-white">
                  {testimonial.initials}
                </div>
                <div>
                  <p className="font-medium leading-none text-white">{testimonial.name}</p>
                  <p className="mt-2 text-sm leading-5 text-zinc-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
