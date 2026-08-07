"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Play, Pause } from "lucide-react";
import { useState } from "react";

const SPICES = [
  { emoji: "🌶️", x: "8%",  y: "15%", size: 56, delay: 0 },
  { emoji: "🌿", x: "85%", y: "20%", size: 64, delay: 0.2 },
  { emoji: "🧄", x: "15%", y: "75%", size: 52, delay: 0.4 },
  { emoji: "🍋", x: "90%", y: "70%", size: 58, delay: 0.1 },
  { emoji: "🫒", x: "50%", y: "10%", size: 48, delay: 0.3 },
  { emoji: "🥕", x: "78%", y: "45%", size: 54, delay: 0.5 },
  { emoji: "🌰", x: "25%", y: "50%", size: 44, delay: 0.25 },
  { emoji: "🧅", x: "60%", y: "85%", size: 50, delay: 0.35 },
];

export function VideoSection() {
  const ref = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Parallax transforms driven by scroll
  const yBg       = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const scaleVid  = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1.05, 0.95]);
  const rotVid    = useTransform(scrollYProgress, [0, 1], [-2, 2]);
  const titleY    = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const opacityTxt= useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.3, 1, 1, 0.3]);

  // Each spice flies in from outside the frame and orbits slightly
  const spiceY = (i: number) =>
    useTransform(scrollYProgress, [0, 0.5, 1], [200 + i * 30, 0, -200 - i * 30]);
  const spiceRot = (i: number) =>
    useTransform(scrollYProgress, [0, 1], [-180 + i * 30, 540 - i * 30]);
  const spiceScale = useTransform(scrollYProgress, [0, 0.4, 0.6, 1], [0, 1, 1, 0]);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (playing) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setPlaying(!playing);
  };

  return (
    <section
      ref={ref}
      className="relative overflow-hidden py-32 md:py-48"
      style={{ perspective: "1200px" }}
    >
      {/* Ambient gradient glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-bg to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-bg to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          style={{ y: titleY, opacity: opacityTxt }}
          className="mb-14 text-center"
        >
          <span className="inline-block rounded-full border border-line bg-bg-elev px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            The Kitchen, In Motion
          </span>
          <h2 className="mt-6 font-display text-5xl md:text-7xl font-bold leading-[0.95]">
            Where <span className="text-primary italic">spices fly</span>
            <br />
            and flavors collide.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-ink-soft text-lg">
            A cinematic glimpse into our kitchen — every pinch of paprika, every sear of the
            pan, every plate crafted with obsession.
          </p>
        </motion.div>

        {/* Video stage */}
        <div className="relative mx-auto max-w-5xl">
          <motion.div
            style={{ scale: scaleVid, rotate: rotVid, y: yBg }}
            className="relative overflow-hidden rounded-3xl border border-line shadow-2xl shadow-primary/10"
          >
            <video
              ref={videoRef}
              src="https://videos.pexels.com/video-files/4902155/4902155-hd_1920_1080_30fps.mp4"
              poster="https://images.pexels.com/videos/4902155/fresh-asian-herbs-herbs-and-spices-spices-4902155.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200"
              autoPlay
              muted
              loop
              playsInline
              className="h-full w-full object-cover aspect-video"
            />

            {/* Color overlay for brand feel */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-accent/20 via-transparent to-primary/20 mix-blend-overlay" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent opacity-60" />

            {/* Play / Pause control */}
            <button
              onClick={togglePlay}
              className="absolute bottom-6 right-6 z-10 grid h-12 w-12 place-items-center rounded-full bg-bg/80 backdrop-blur text-ink border border-line hover:bg-primary hover:text-white transition-all"
              aria-label={playing ? "Pause video" : "Play video"}
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>

            {/* Corner tag */}
            <div className="absolute left-6 top-6 z-10 flex items-center gap-2 rounded-full bg-bg/80 backdrop-blur px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-ink border border-line">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              Live from the kitchen
            </div>
          </motion.div>

          {/* Flying spices — positioned absolutely around the video */}
          {SPICES.map((s, i) => (
            <motion.div
              key={i}
              style={{
                left: s.x,
                top: s.y,
                y: spiceY(i),
                rotate: spiceRot(i),
                scale: spiceScale,
              }}
              className="pointer-events-none absolute -z-10 select-none drop-shadow-2xl"
            >
              <span style={{ fontSize: s.size }} className="block">
                {s.emoji}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { n: "18+", l: "Years of craft" },
            { n: "42", l: "Local farms" },
            { n: "120k", l: "Plates served" },
            { n: "4.9★", l: "Guest rating" },
          ].map((s, i) => (
            <div
              key={i}
              className="rounded-2xl border border-line bg-bg-elev/60 backdrop-blur p-6 text-center"
            >
              <div className="font-display text-4xl md:text-5xl font-bold text-primary">{s.n}</div>
              <div className="mt-2 text-sm uppercase tracking-[0.15em] text-muted">{s.l}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
