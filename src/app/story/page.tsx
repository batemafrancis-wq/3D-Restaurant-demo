"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Flame, Leaf, Heart, Award } from "lucide-react";

export default function StoryPage() {
  const chefRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: chefRef,
    offset: ["start end", "end start"],
  });
  const chefY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <div className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="inline-block rounded-full border border-line bg-bg-elev px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Since 2007
          </span>
          <h1 className="mt-6 font-display text-6xl md:text-8xl font-bold leading-[0.9]">
            Our <span className="text-primary italic">Story</span>
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-ink-soft text-lg leading-relaxed">
            A kitchen born from a grandmother's cast-iron skillet, a borrowed farmhouse, and
            the stubborn belief that the best meals are the ones that take their time.
          </p>
        </motion.div>

        {/* Philosophy grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-24">
          {[
            {
              icon: Flame,
              title: "Fire & Patience",
              body: "Every protein is seared over live oak, every stock simmered for 18 hours. There are no shortcuts in our kitchen.",
            },
            {
              icon: Leaf,
              title: "Farm to Fork",
              body: "42 local farms supply our pantry. We know the hands that grew your food, and we're proud of that.",
            },
            {
              icon: Heart,
              title: "Hospitality First",
              body: "We believe a great meal is 50% food and 50% feeling. You're not a reservation — you're a guest in our home.",
            },
          ].map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="rounded-3xl border border-line bg-bg-elev/60 p-8"
            >
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-primary">
                <p.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold text-ink">{p.title}</h3>
              <p className="mt-3 text-ink-soft leading-relaxed">{p.body}</p>
            </motion.div>
          ))}
        </div>

        {/* Chef section with parallax image */}
        <div ref={chefRef} className="relative grid md:grid-cols-2 gap-12 items-center mb-24">
          <motion.div
            style={{ y: chefY }}
            className="relative overflow-hidden rounded-3xl aspect-[4/5]"
          >
            <img
              src="https://images.pexels.com/photos/28052916/pexels-photo-28052916.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=800"
              alt="Chef Marco"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent opacity-40" />
            <div className="absolute bottom-6 left-6 rounded-full bg-bg/90 backdrop-blur px-4 py-2 text-sm font-semibold text-ink border border-line">
              Chef Marco Valenti · Executive Chef
            </div>
          </motion.div>

          <div>
            <span className="inline-block rounded-full border border-line bg-bg-elev px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              About the Chef
            </span>
            <h2 className="mt-5 font-display text-5xl font-bold leading-[0.95]">
              Marco Valenti
            </h2>
            <div className="mt-6 space-y-4 text-ink-soft leading-relaxed">
              <p>
                Born in Bologna and trained in Lyon, Marco spent fifteen years chasing perfection
                through Michelin-starred kitchens across Europe before landing in Brooklyn with a
                single conviction: <em className="text-primary not-italic font-semibold">the best food is the kind that remembers where it came from</em>.
              </p>
              <p>
                In 2007 he opened Saffron & Sage with his partner Elena, turning a former candle
                factory into a 48-seat dining room where seasonal produce drives every decision.
              </p>
              <p>
                Today, Marco still arrives at 6 AM to meet the farmers. Still writes the menu by
                hand. Still tastes every plate before it leaves the pass.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-6">
              <div>
                <div className="font-display text-3xl font-bold text-primary">18</div>
                <div className="text-xs uppercase tracking-wider text-muted">Years leading</div>
              </div>
              <div>
                <div className="font-display text-3xl font-bold text-primary">2</div>
                <div className="text-xs uppercase tracking-wider text-muted">Michelin stars</div>
              </div>
              <div>
                <div className="font-display text-3xl font-bold text-primary">6</div>
                <div className="text-xs uppercase tracking-wider text-muted">Cookbooks</div>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-24"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-center mb-12">
            Our <span className="text-primary italic">Journey</span>
          </h2>
          <div className="space-y-6">
            {[
              { year: "2007", title: "The Beginning", desc: "Marco & Elena open a 20-seat kitchen in a former candle factory." },
              { year: "2012", title: "First Michelin Star", desc: "Recognized for our commitment to local sourcing and seasonal cooking." },
              { year: "2018", title: "Farm Partnership Program", desc: "Launched direct relationships with 42 regional farms." },
              { year: "2022", title: "Second Michelin Star", desc: "Awarded for culinary excellence and hospitality." },
              { year: "Today", title: "Still Cooking", desc: "Every night, Marco still tastes every plate that leaves the kitchen." },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 ? 30 : -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6 }}
                className="flex gap-6 items-start"
              >
                <div className="shrink-0 grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary font-display text-xl font-bold border border-primary/20">
                  {item.year}
                </div>
                <div className="flex-1 rounded-2xl border border-line bg-bg-elev/50 p-6">
                  <h4 className="font-display text-xl font-bold text-ink">{item.title}</h4>
                  <p className="mt-2 text-ink-soft">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Awards strip */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="rounded-3xl border border-line bg-gradient-to-br from-primary/5 to-accent/5 p-10 md:p-14 text-center"
        >
          <Award className="mx-auto h-10 w-10 text-primary" />
          <h3 className="mt-5 font-display text-3xl md:text-4xl font-bold">
            Honored by the best
          </h3>
          <div className="mt-8 flex flex-wrap justify-center gap-x-10 gap-y-4 text-sm uppercase tracking-[0.2em] text-muted">
            <span>Michelin ★★</span>
            <span>James Beard Nominee</span>
            <span>NYT Critics' Pick</span>
            <span>Wine Spectator Award</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
