import Link from "next/link";
import { CameraIcon, PlayIcon, SendIcon } from "lucide-react";

import { navItems } from "@/lib/landing-data";

const socials = [
  { label: "Instagram", href: "#", icon: CameraIcon },
  { label: "X", href: "#", icon: SendIcon },
  { label: "YouTube", href: "#", icon: PlayIcon },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-4 py-14 sm:px-6">
      <div className="x-container flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
        <div>
          <Link href="#top" className="inline-flex items-center gap-3">
            <span className="grid size-8 place-items-center rounded-lg border border-stone-200/20 bg-stone-200/[0.06] text-xs font-semibold leading-none text-stone-100">
              X
            </span>
            <span className="text-sm font-semibold uppercase leading-none tracking-[0.28em] text-white">
              Xcalibur
            </span>
          </Link>
          <p className="mt-5 max-w-md text-sm leading-7 text-zinc-500">
            Limited luxury streetwear designed for collectors, founders, and the
            future-facing street.
          </p>
        </div>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm leading-none text-zinc-500 transition-colors duration-500 ease-out hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex gap-2">
            {socials.map((social) => (
              <Link
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="grid size-9 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-400 transition-colors duration-500 ease-out hover:bg-white/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-200/70"
              >
                <social.icon className="size-4" />
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="x-container mt-10 border-t border-white/[0.08] pt-6 text-xs uppercase tracking-[0.18em] text-zinc-600">
        &copy; 2026 Xcalibur. All rights reserved.
      </div>
    </footer>
  );
}
