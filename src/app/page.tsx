"use client";

import { Hero3D } from "@/components/Hero3D";
import { VideoSection } from "@/components/VideoSection";
import { FeaturedMenu } from "@/components/FeaturedMenu";
import { ReviewsSection } from "@/components/ReviewsSection";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Clock, Award, Leaf } from "lucide-react";

export default function HomePage() {
  return (
    <>
      {/* HERO — 3D rotating plates */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">
        <Hero3D />

        <div className="relative z-10 mx-auto max-w-7xl px-6 py-20 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-3xl"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-bg-elev/80 backdrop-blur px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              Now Accepting Reservations
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-8 font-display text-6xl md:text-8xl font-bold leading-[0.9] tracking-tight"
            >
              Where every
              <br />
              plate tells a
              <br />
              <span className="text-primary italic">story</span>.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-8 max-w-xl text-lg md:text-xl text-ink-soft leading-relaxed"
            >
              A seasonal kitchen rooted in farm-to-table tradition. Fire-kissed ingredients,
              hand-foraged herbs, and the quiet obsession of a chef who believes every meal
              should feel like coming home.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <Link
                href="/reservations"
                className="btn-primary group inline-flex items-center gap-2 rounded-full px-7 py-4 text-base font-semibold"
              >
                Book a Table
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/menu"
                className="btn-ghost inline-flex items-center gap-2 rounded-full px-7 py-4 text-base font-semibold"
              >
                View Menu
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="mt-16 grid grid-cols-3 gap-6 max-w-2xl"
            >
              {[
                { icon: Clock, label: "Open Tonight", value: "5:30 PM" },
                { icon: Award, label: "Michelin Star", value: "2024" },
                { icon: Leaf, label: "Local Farms", value: "42+" },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-line bg-bg-elev/60 backdrop-blur p-4 text-center"
                >
                  <stat.icon className="mx-auto h-5 w-5 text-primary" />
                  <div className="mt-2 font-display text-2xl font-bold text-ink">{stat.value}</div>
                  <div className="mt-1 text-xs uppercase tracking-wider text-muted">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-xs uppercase tracking-[0.25em] text-muted"
        >
          <span>Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="h-8 w-1 rounded-full bg-gradient-to-b from-primary to-transparent"
          />
        </motion.div>
      </section>

      {/* VIDEO SECTION — spices flying with scroll */}
      <VideoSection />

      {/* FEATURED MENU */}
      <FeaturedMenu />

      {/* REVIEWS */}
      <ReviewsSection />

      {/* FINAL CTA */}
      <section className="relative py-24 md:py-32">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-display text-5xl md:text-7xl font-bold leading-[0.95]">
              Your table is <span className="text-primary italic">waiting</span>.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-ink-soft text-lg">
              Join us for an evening of fire, flavor, and the kind of hospitality that turns
              guests into family.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link
                href="/reservations"
                className="btn-primary group inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-semibold"
              >
                Reserve Your Evening
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/contact"
                className="btn-ghost inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-semibold"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
