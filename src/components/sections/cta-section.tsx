"use client";

import Link from "next/link";
import { ArrowRightIcon, SparklesIcon } from "lucide-react";

import { Reveal } from "@/components/motion";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="x-section px-4 sm:px-6">
      <Reveal className="x-container">
        <div className="x-panel relative overflow-hidden rounded-2xl px-7 py-16 sm:px-12 lg:px-18 lg:py-[5.75rem]">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_18%,rgba(214,178,104,0.095),transparent_34%),radial-gradient(circle_at_82%_0%,rgba(255,255,255,0.06),transparent_28%)]" />
          <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-stone-100/55 to-transparent" />
          <div className="grid gap-12 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <div className="x-label mb-7 inline-flex items-center gap-2 rounded-full border border-stone-200/20 bg-stone-200/[0.07] px-3 py-2 text-stone-100">
                <SparklesIcon className="size-3.5" />
                Private allocation
              </div>
              <h2 className="x-cta-title max-w-4xl text-balance text-white">
                Own the drop before the city sees it.
              </h2>
              <p className="x-body-lg mt-8 max-w-2xl">
                Join the membership queue for early access to serialized garments,
                private capsules, and global priority release windows.
              </p>
            </div>
            <Button
              asChild
              className="x-button h-12 cursor-pointer rounded-lg bg-white px-5 text-sm font-medium text-black hover:bg-stone-200"
            >
              <Link href="#membership">
                Join the waitlist
                <ArrowRightIcon data-icon="inline-end" />
              </Link>
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
