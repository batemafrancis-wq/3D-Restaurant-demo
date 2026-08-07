"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const FEATURED = [
  {
    name: "Seared Duck Breast",
    desc: "With cherry gastrique, roasted parsnips, and wild arugula",
    price: "$38",
    image: "https://images.pexels.com/photos/6111928/pexels-photo-6111928.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
  {
    name: "Forest Mushroom Risotto",
    desc: "Arborio rice, porcini, truffle oil, and aged parmesan",
    price: "$32",
    image: "https://images.pexels.com/photos/29101361/pexels-photo-29101361.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
  {
    name: "Pan-Seared Sea Bass",
    desc: "Saffron beurre blanc, braised fennel, and citrus gremolata",
    price: "$42",
    image: "https://images.pexels.com/photos/36563571/pexels-photo-36563571.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
];

export function FeaturedMenu() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block rounded-full border border-line bg-bg-elev px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Chef's Selection
          </span>
          <h2 className="mt-6 font-display text-5xl md:text-6xl font-bold leading-[0.95]">
            Tonight's <span className="text-primary italic">favorites</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-ink-soft text-lg">
            A glimpse at what's inspiring our kitchen this week. Seasonal, sustainable, unforgettable.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-3">
          {FEATURED.map((dish, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group relative overflow-hidden rounded-3xl border border-line bg-bg-elev hover:border-primary/50 transition-all"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent opacity-60" />
                <div className="absolute top-4 right-4 rounded-full bg-bg/90 backdrop-blur px-3 py-1.5 text-sm font-bold text-primary border border-line">
                  {dish.price}
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-display text-2xl font-bold text-ink mb-2">{dish.name}</h3>
                <p className="text-sm text-ink-soft leading-relaxed">{dish.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-14 text-center"
        >
          <Link
            href="/menu"
            className="group inline-flex items-center gap-2 rounded-full border border-line bg-bg-elev px-7 py-4 text-base font-semibold text-ink hover:border-primary hover:text-primary transition-all"
          >
            View Full Menu
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
