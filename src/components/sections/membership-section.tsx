"use client";

import { motion } from "framer-motion";
import { CheckIcon } from "lucide-react";

import { Stagger, staggerItem } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { membershipTiers } from "@/lib/landing-data";
import { cn } from "@/lib/utils";

export function MembershipSection() {
  return (
    <section id="membership" className="x-section relative px-4 sm:px-6">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_38%,rgba(214,178,104,0.065),transparent_36%)]" />
      <div className="x-container">
        <SectionHeading
          align="center"
          eyebrow="Membership"
          title="Access is the real garment."
          description="Xcalibur members enter release windows before public inventory exists, with benefits that scale from early access to atelier-level contact."
        />

        <Stagger className="mt-18 grid gap-5 lg:grid-cols-3 lg:items-stretch lg:gap-6">
          {membershipTiers.map((tier) => (
            <motion.article
              key={tier.name}
              variants={staggerItem}
              className={cn(
                "x-panel x-panel-hover relative flex min-h-[550px] flex-col rounded-xl p-7 sm:p-8",
                tier.highlighted
                    ? "border-stone-200/25 ring-1 ring-stone-200/[0.12] lg:-translate-y-3"
                  : ""
              )}
            >
              {tier.highlighted ? (
                <div className="absolute inset-x-8 -top-px h-px bg-gradient-to-r from-transparent via-stone-100/80 to-transparent" />
              ) : null}
              <div className="flex items-start justify-between gap-4">
                <div className="x-surface grid size-11 place-items-center rounded-lg text-stone-200">
                  <tier.icon className="size-5" />
                </div>
                <span
                  className={cn(
                    "x-label rounded-full border px-3 py-1",
                    tier.highlighted
                      ? "border-stone-200/25 bg-stone-200/[0.08] text-stone-100"
                      : "border-white/10 bg-white/[0.035] text-zinc-400"
                  )}
                >
                  {tier.badge}
                </span>
              </div>
              <div className="mt-10">
                <h3 className="text-3xl font-medium leading-none tracking-normal text-white">
                  {tier.name}
                </h3>
                <p className="x-body-sm mt-5">
                  {tier.description}
                </p>
              </div>
              <div className="mt-8 flex items-end gap-2">
                <span className="x-price text-5xl text-white">
                  {tier.price}
                </span>
                <span className="pb-1.5 text-sm leading-none text-zinc-500">/{tier.cadence}</span>
              </div>
              <div className="x-separator mt-8" />
              <ul className="mt-8 grid gap-4 text-sm leading-6 text-zinc-300">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex gap-3">
                    <CheckIcon className="mt-0.5 size-4 shrink-0 text-stone-200" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                className={cn(
                  "mt-auto h-11 cursor-pointer rounded-lg text-sm font-medium transition-colors duration-500 ease-out",
                  tier.highlighted
                    ? "x-button bg-white text-black hover:bg-stone-200"
                    : "x-muted-link border border-white/10 bg-white/[0.03] text-white hover:border-white/[0.18] hover:bg-white/[0.075]"
                )}
              >
                Request {tier.name}
              </Button>
            </motion.article>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
