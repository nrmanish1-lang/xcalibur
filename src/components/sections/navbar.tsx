"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRightIcon, MenuIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { navItems } from "@/lib/landing-data";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      className="fixed left-0 right-0 top-0 z-50 px-4 pt-4 sm:px-6"
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav
        aria-label="Primary"
        className={cn(
          "mx-auto flex h-14 max-w-7xl items-center justify-between rounded-xl border px-4 transition-all duration-500 ease-out sm:h-16 sm:px-5",
          scrolled
            ? "border-white/[0.11] bg-black/[0.74] shadow-[0_22px_72px_rgba(0,0,0,0.36)] backdrop-blur-xl"
            : "border-white/[0.075] bg-white/[0.025] backdrop-blur-sm"
        )}
      >
        <Link
          href="#top"
          className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-200/70"
        >
          <span className="grid size-8 place-items-center rounded-lg border border-stone-200/20 bg-stone-200/[0.06] text-xs font-semibold leading-none text-stone-100">
            X
          </span>
          <span className="text-sm font-semibold uppercase leading-none tracking-[0.28em] text-white">
            Xcalibur
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="x-muted-link group relative rounded-lg px-3 py-2 text-sm leading-none text-zinc-400 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-200/70"
            >
              {item.label}
              <span className="absolute inset-x-3 bottom-1 h-px origin-left scale-x-0 bg-gradient-to-r from-stone-200/0 via-stone-200/65 to-stone-200/0 transition-transform duration-500 ease-out group-hover:scale-x-100" />
            </Link>
          ))}
        </div>

        <Button
          asChild
          className="x-button hidden h-10 cursor-pointer rounded-lg border border-white/10 bg-white text-sm font-medium text-black hover:bg-stone-200 md:inline-flex"
        >
          <Link href="#membership">
            Enter Access
            <ArrowRightIcon data-icon="inline-end" />
          </Link>
        </Button>

        <Dialog>
          <DialogTrigger asChild>
            <Button
              variant="ghost"
              size="icon-lg"
              className="cursor-pointer border border-white/10 bg-white/[0.035] text-white hover:bg-white/[0.08] md:hidden"
              aria-label="Open menu"
            >
              <MenuIcon />
            </Button>
          </DialogTrigger>
          <DialogContent
            className="x-panel border-white/10 bg-black/[0.92] text-white backdrop-blur-2xl"
            showCloseButton
          >
            <DialogTitle className="text-sm uppercase leading-none tracking-[0.28em]">
              Xcalibur
            </DialogTitle>
            <div className="mt-4 grid gap-2">
              {navItems.map((item) => (
                <DialogClose asChild key={item.href}>
                  <Link
                    href={item.href}
                    className="x-muted-link rounded-lg border border-white/[0.08] bg-white/[0.035] px-4 py-3 text-base leading-none text-zinc-200 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-200/70"
                  >
                    {item.label}
                  </Link>
                </DialogClose>
              ))}
            </div>
            <DialogClose asChild>
              <Button
                asChild
                className="mt-4 h-11 cursor-pointer rounded-lg bg-white text-sm font-medium text-black hover:bg-stone-200"
              >
                <Link href="#membership">Enter Access</Link>
              </Button>
            </DialogClose>
          </DialogContent>
        </Dialog>
      </nav>
      <AnimatePresence>
        {scrolled ? (
          <motion.div
            aria-hidden
            className="mx-auto mt-3 h-px max-w-6xl bg-gradient-to-r from-transparent via-white/[0.14] to-transparent"
            initial={{ opacity: 0, scaleX: 0.8 }}
            animate={{ opacity: 1, scaleX: 1 }}
            exit={{ opacity: 0, scaleX: 0.8 }}
          />
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
