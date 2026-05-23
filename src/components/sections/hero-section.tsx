"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRightIcon, CircleDotIcon, SparklesIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { premiumEase } from "@/components/motion";
import { processHighlights, proofStats } from "@/lib/landing-data";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const visualY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : 32]);
  const atmosphereY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : 18]);
  const atmosphereOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.58]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative isolate min-h-screen overflow-hidden px-4 pb-28 pt-[8.75rem] sm:px-6 lg:min-h-[960px] lg:pb-32 lg:pt-40"
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_65%_12%,rgba(214,178,104,0.14),transparent_30%),radial-gradient(circle_at_12%_38%,rgba(255,255,255,0.055),transparent_28%),linear-gradient(180deg,#020202_0%,#070707_48%,#020202_100%)]" />
      <motion.div
        aria-hidden
        className="absolute left-1/2 top-18 -z-10 h-[720px] w-[720px] -translate-x-1/2 rounded-full border border-white/[0.045] bg-white/[0.016] blur-3xl"
        style={{ y: atmosphereY, opacity: atmosphereOpacity }}
        animate={
          shouldReduceMotion
            ? undefined
            : { scale: [1, 1.025, 1] }
        }
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-[34rem] bg-gradient-to-t from-black via-black/84 to-transparent" />
      <div className="absolute inset-y-0 right-0 -z-10 w-1/2 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.028),transparent)] opacity-70" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.026)_1px,transparent_1px)] bg-[size:112px_112px] opacity-[0.16] [mask-image:radial-gradient(circle_at_62%_38%,black,transparent_74%)]"
      />

      <div className="x-container grid items-center gap-18 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16 xl:gap-20">
        <div className="relative z-10 flex flex-col items-start">
          <motion.div
            className="x-label mb-10 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-3.5 py-2 text-zinc-300/90 backdrop-blur-xl"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.95, ease: premiumEase }}
          >
            <SparklesIcon className="size-3.5 text-stone-200" />
            AW26 private drop now forming
          </motion.div>

          <motion.h1
            className="x-display max-w-6xl text-balance text-white"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18, filter: "blur(5px)" }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.15, ease: premiumEase, delay: 0.08 }}
          >
            Future armor for the street elite.
          </motion.h1>

          <motion.p
            className="x-body-lg mt-10 max-w-2xl text-pretty"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.05, ease: premiumEase, delay: 0.2 }}
          >
            Xcalibur builds limited luxury streetwear with technical precision,
            cinematic silhouettes, and collector-grade access.
          </motion.p>

          <motion.div
            className="mt-13 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: premiumEase, delay: 0.32 }}
          >
            <Button
              asChild
              className="x-button h-13 cursor-pointer rounded-lg bg-white px-6 text-black hover:bg-stone-200"
            >
              <Link href="#collection" className="group">
                Shop the drop
                <ArrowRightIcon
                  data-icon="inline-end"
                  className="transition-transform duration-500 ease-out group-hover:translate-x-px"
                />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-13 cursor-pointer rounded-lg border-white/[0.12] bg-white/[0.024] px-6 text-white backdrop-blur-xl transition-colors duration-500 ease-out hover:border-white/[0.18] hover:bg-white/[0.06] hover:text-white"
            >
              <Link href="#membership">Request membership</Link>
            </Button>
          </motion.div>

          <motion.div
            className="x-panel mt-16 grid w-full max-w-2xl grid-cols-3 gap-px overflow-hidden rounded-xl"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.05, ease: premiumEase, delay: 0.44 }}
          >
            {proofStats.map((stat) => (
              <div key={stat.label} className="relative z-10 bg-black/24 p-4 sm:p-5">
                <p className="text-2xl font-medium leading-none tracking-normal text-white">
                  {stat.value}
                </p>
                <p className="x-label mt-2 text-zinc-500">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          className="relative mx-auto w-full max-w-lg lg:-mr-10 lg:max-w-none lg:translate-y-8 xl:-mr-18"
          style={{ y: visualY }}
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.25, ease: premiumEase, delay: 0.18 }}
        >
          <div className="absolute -inset-6 -z-10 rounded-[2.2rem] bg-[radial-gradient(circle_at_50%_10%,rgba(255,255,255,0.08),transparent_36%),linear-gradient(180deg,rgba(214,178,104,0.08),transparent_62%)] blur-2xl" />
          <div className="x-panel relative aspect-[0.78] overflow-hidden rounded-[1.75rem] bg-zinc-950 lg:aspect-[0.72]">
            <Image
              src="https://images.unsplash.com/photo-1506629905607-d9d297d4596d?auto=format&fit=crop&w=1300&q=85"
              alt="Editorial streetwear model wearing a black technical coat"
              fill
              priority
              sizes="(min-width: 1024px) 48vw, 100vw"
              className="object-cover opacity-[0.82]"
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_12%,transparent,rgba(0,0,0,0.16)_36%,rgba(0,0,0,0.9)_100%)]" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/18" />
            <div className="x-surface absolute inset-x-5 bottom-5 rounded-xl p-4 sm:inset-x-6 sm:bottom-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="x-label text-stone-200/80">
                    Drop 04
                  </p>
                  <p className="mt-2 text-lg font-medium leading-tight text-white">
                    Obsidian Capsule
                  </p>
                </div>
                <div className="rounded-lg border border-stone-200/[0.16] bg-stone-200/[0.06] px-3 py-2 text-right">
                  <p className="text-xs leading-none text-zinc-400">Slots</p>
                  <p className="mt-1 font-medium leading-none text-stone-100">317</p>
                </div>
              </div>
            </div>
          </div>
          <div className="x-panel absolute -right-2 top-10 hidden w-64 rounded-xl p-3.5 md:block xl:-right-6">
            {processHighlights.slice(0, 3).map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-3 border-b border-white/8 px-1 py-3 last:border-0"
              >
                <item.icon className="size-4 text-stone-200" />
                <div>
                  <p className="x-label text-zinc-500">
                    {item.label}
                  </p>
                  <p className="mt-1 text-sm leading-tight text-zinc-200">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="x-surface absolute -left-4 bottom-20 hidden items-center gap-2 rounded-full px-4 py-3 text-sm text-zinc-300 md:flex">
            <CircleDotIcon className="size-4 text-emerald-300" />
            Live allocation active
          </div>
        </motion.div>
      </div>
    </section>
  );
}
