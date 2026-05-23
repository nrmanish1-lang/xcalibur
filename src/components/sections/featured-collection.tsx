"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRightIcon, ShoppingBagIcon } from "lucide-react";

import { Reveal, Stagger, staggerItem } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/landing-data";

export function FeaturedCollection() {
  return (
    <section id="collection" className="x-section relative overflow-hidden px-4 sm:px-6">
      <div className="absolute inset-x-0 top-0 h-px x-hairline" />
      <div className="x-container">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <SectionHeading
            eyebrow="Featured collection"
            title="Three silhouettes. One controlled release."
            description="A capsule of technical black garments designed for late-night movement, private rooms, and cold city light."
          />
          <Reveal className="lg:justify-self-end">
            <Button
              asChild
              className="x-button h-11 cursor-pointer rounded-lg bg-white px-5 text-sm font-medium text-black hover:bg-stone-200"
            >
              <Link href="#membership">
                Shop Collection
                <ArrowRightIcon data-icon="inline-end" />
              </Link>
            </Button>
          </Reveal>
        </div>

        <Stagger className="mt-18 grid gap-5 md:grid-cols-3 lg:gap-6">
          {products.map((product) => (
            <motion.article
              key={product.name}
              variants={staggerItem}
              className="x-panel x-panel-hover group overflow-hidden rounded-xl"
            >
              <div className={`relative aspect-[0.78] overflow-hidden bg-gradient-to-br ${product.accent}`}>
                <Image
                  src={product.image}
                  alt={`${product.name} editorial product photograph`}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover opacity-[0.84] transition-transform duration-1000 ease-out group-hover:scale-[1.012]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/18 to-transparent" />
                <div className="x-label x-surface absolute left-4 top-4 rounded-full px-3.5 py-1.5 text-zinc-300">
                  {product.category}
                </div>
              </div>
              <div className="relative z-10 flex items-start justify-between gap-5 p-6 sm:p-7">
                <div>
                  <h3 className="x-product-title text-white">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-500">Serialized release</p>
                </div>
                <p className="text-lg font-medium leading-none text-stone-200">{product.price}</p>
              </div>
              <div className="relative z-10 p-6 pt-0 sm:p-7 sm:pt-0">
                <div className="x-separator mb-6" />
                <Button
                  variant="outline"
                  className="x-muted-link h-10 w-full cursor-pointer rounded-lg border-white/10 bg-white/[0.03] text-sm font-medium text-white hover:border-white/[0.18] hover:bg-white/[0.075] hover:text-white"
                >
                  <ShoppingBagIcon data-icon="inline-start" />
                  Reserve piece
                </Button>
              </div>
            </motion.article>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
