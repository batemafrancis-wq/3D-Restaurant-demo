"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block rounded-full border border-line bg-bg-elev px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Get In Touch
          </span>
          <h1 className="mt-6 font-display text-6xl md:text-7xl font-bold leading-[0.95]">
            Find <span className="text-primary italic">Us</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-ink-soft text-lg">
            We're tucked into a quiet corner of Brooklyn. Drop by, call ahead, or send a note — we love hearing from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Info cards */}
          <div className="lg:col-span-2 space-y-4">
            {[
              {
                icon: MapPin,
                title: "Location",
                main: "42 Harvest Lane",
                sub: "Brooklyn, NY 11201",
                action: "Get Directions →",
              },
              {
                icon: Phone,
                title: "Phone",
                main: "+1 (212) 555-0188",
                sub: "Reservations & inquiries",
                action: "Call Us →",
              },
              {
                icon: Mail,
                title: "Email",
                main: "hello@saffronandsage.co",
                sub: "We reply within 24 hours",
                action: "Send Email →",
              },
              {
                icon: Clock,
                title: "Hours",
                main: "Tue–Sun · 5:30 PM – 11:00 PM",
                sub: "Closed Mondays",
                action: "View Full Calendar →",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group rounded-2xl border border-line bg-bg-elev/60 p-6 hover:border-primary/40 transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-semibold uppercase tracking-[0.15em] text-muted mb-1">
                      {item.title}
                    </div>
                    <div className="font-display text-lg font-bold text-ink">{item.main}</div>
                    <div className="text-sm text-ink-soft mt-1">{item.sub}</div>
                    <a
                      href="#"
                      className="mt-3 inline-block text-sm font-semibold text-primary hover:underline"
                    >
                      {item.action}
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Map + contact form */}
          <div className="lg:col-span-3 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="relative overflow-hidden rounded-3xl border border-line aspect-[16/10] bg-bg-elev"
            >
              <iframe
                title="Saffron & Sage location"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-73.998,40.685,-73.978,40.695&layer=mapnik&marker=40.69,-73.988"
                className="h-full w-full border-0"
                loading="lazy"
              />
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-bg/90 backdrop-blur p-4 border border-line flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-white">
                  <MapPin className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-ink text-sm">Saffron & Sage</div>
                  <div className="text-xs text-ink-soft">42 Harvest Lane, Brooklyn</div>
                </div>
              </div>
            </motion.div>

            <motion.form
              onSubmit={submit}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="rounded-3xl border border-line bg-bg-elev/60 p-8"
            >
              <h3 className="font-display text-2xl font-bold mb-1">Send us a message</h3>
              <p className="text-sm text-ink-soft mb-6">
                Private events, press inquiries, or just to say hi.
              </p>

              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="rounded-2xl border border-primary/30 bg-primary/10 p-6 text-center"
                >
                  <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-primary text-white">
                    <Send className="h-5 w-5" />
                  </div>
                  <h4 className="font-display text-xl font-bold text-ink">Message sent!</h4>
                  <p className="mt-2 text-sm text-ink-soft">We'll get back to you within 24 hours.</p>
                </motion.div>
              ) : (
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full rounded-xl border border-line bg-bg px-4 py-3 text-ink placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 ring-primary/20"
                      required
                    />
                    <input
                      type="email"
                      placeholder="Your email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full rounded-xl border border-line bg-bg px-4 py-3 text-ink placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 ring-primary/20"
                      required
                    />
                  </div>
                  <textarea
                    rows={4}
                    placeholder="Your message..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full rounded-xl border border-line bg-bg px-4 py-3 text-ink placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 ring-primary/20"
                    required
                  />
                  <button
                    type="submit"
                    className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
                  >
                    <Send className="h-4 w-4" />
                    Send Message
                  </button>
                </div>
              )}
            </motion.form>
          </div>
        </div>
      </div>
    </div>
  );
}
