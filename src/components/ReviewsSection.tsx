"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const REVIEWS = [
  {
    name: "Elena M.",
    role: "Food Critic, NY Times",
    text: "Saffron & Sage redefines what farm-to-table means. Every bite is a revelation — the kind of meal that stays with you long after the last course.",
    rating: 5,
  },
  {
    name: "James K.",
    role: "Regular Guest",
    text: "I've dined here a dozen times and it never disappoints. The seasonal menu keeps me coming back, and the service is impeccable.",
    rating: 5,
  },
  {
    name: "Sophia L.",
    role: "Anniversary Dinner",
    text: "We celebrated our 10th anniversary here and it was magical. The chef came out to greet us, the wine pairing was perfect, and the ambiance was unforgettable.",
    rating: 5,
  },
];

export function ReviewsSection() {
  return (
    <section className="relative py-24 md:py-32 bg-bg-elev/30">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block rounded-full border border-line bg-bg-elev px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Guest Stories
          </span>
          <h2 className="mt-6 font-display text-5xl md:text-6xl font-bold leading-[0.95]">
            What they're <span className="text-primary italic">saying</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-ink-soft text-lg">
            Every plate we serve carries a story. Here are a few from the people who've shared our table.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-3">
          {REVIEWS.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group relative rounded-3xl border border-line bg-bg-elev p-8 hover:border-primary/50 transition-all"
            >
              <Quote className="absolute top-6 right-6 h-8 w-8 text-primary/20" />

              <div className="flex gap-1 mb-4">
                {Array.from({ length: review.rating }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-gold text-gold" />
                ))}
              </div>

              <p className="text-ink-soft leading-relaxed mb-6">"{review.text}"</p>

              <div className="flex items-center gap-3 pt-4 border-t border-line">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-primary/10 text-primary font-bold text-sm">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold text-ink text-sm">{review.name}</div>
                  <div className="text-xs text-muted">{review.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <p className="text-sm text-muted">
            Rated <span className="text-primary font-bold">4.9/5</span> from 2,400+ reviews on Google & Yelp
          </p>
        </motion.div>
      </div>
    </section>
  );
}
