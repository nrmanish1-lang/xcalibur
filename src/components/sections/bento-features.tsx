"use client";

import { motion } from "framer-motion";

import { SectionHeading } from "@/components/section-heading";
import { Stagger, staggerItem } from "@/components/motion";
import { features } from "@/lib/landing-data";
import { cn } from "@/lib/utils";

export function BentoFeatures() {
  return (
    <section id="features" className="x-section px-4 sm:px-6">
      <div className="absolute inset-x-0 top-0 h-px x-hairline" />
      <div className="x-container">
        <SectionHeading
          eyebrow="Xcalibur system"
          title="Every release is built like a product launch."
          description="From fabric sourcing to member allocations, Xcalibur treats fashion as a precise operating system for rarity, quality, and cultural signal."
        />

        <Stagger className="mt-18 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {features.map((feature) => (
            <motion.article
              key={feature.title}
              variants={staggerItem}
              className={cn(
                "x-panel x-panel-hover group relative min-h-[21rem] cursor-pointer overflow-hidden rounded-xl p-7 sm:p-8",
                feature.className
              )}
            >
              <div className="absolute inset-0 opacity-0 transition-opacity duration-700 ease-out group-hover:opacity-100">
                <div className="absolute -right-24 -top-24 size-56 rounded-full bg-stone-200/[0.055] blur-3xl" />
                <div className="absolute inset-x-8 bottom-0 h-px bg-gradient-to-r from-transparent via-stone-200/45 to-transparent" />
              </div>
              <div className="relative z-10 flex h-full flex-col justify-between gap-12">
                <div className="flex items-start justify-between gap-4">
                  <p className="x-label text-zinc-500">
                    {feature.eyebrow}
                  </p>
                  <div className="x-surface grid size-11 place-items-center rounded-lg text-stone-200 transition-colors duration-500 ease-out group-hover:border-stone-200/25">
                    <feature.icon className="size-5" />
                  </div>
                </div>
                <div>
                  <h3 className="x-card-title text-white">
                    {feature.title}
                  </h3>
                  <p className="x-body-sm mt-5 max-w-xl">
                    {feature.description}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
