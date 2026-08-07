"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, Users, Sparkles, CheckCircle2, ArrowRight, Utensils } from "lucide-react";

const TIME_SLOTS = [
  "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM",
  "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM",
];

export default function ReservationsPage() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    date: "",
    time: "",
    guests: 2,
    name: "",
    email: "",
    phone: "",
    occasion: "",
    requests: "",
  });

  const update = (k: string, v: any) => setForm((p) => ({ ...p, [k]: v }));

  const canNext = () => {
    if (step === 1) return form.date && form.time && form.guests > 0;
    if (step === 2) return form.name && form.email && form.phone;
    return true;
  };

  return (
    <div className="relative py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="inline-block rounded-full border border-line bg-bg-elev px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Reserve Your Table
          </span>
          <h1 className="mt-6 font-display text-6xl md:text-7xl font-bold leading-[0.95]">
            Book an <span className="text-primary italic">Evening</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-ink-soft text-lg">
            Secure your table in two clicks. We'll confirm within minutes.
          </p>
        </motion.div>

        {/* Progress bar */}
        <div className="mb-10 flex items-center justify-center gap-2">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div
                className={`grid h-9 w-9 place-items-center rounded-full text-sm font-bold transition-all ${
                  step >= s
                    ? "bg-primary text-white shadow-lg shadow-primary/30"
                    : "border border-line bg-bg-elev text-muted"
                }`}
              >
                {step > s ? <CheckCircle2 className="h-4 w-4" /> : s}
              </div>
              {s < 3 && (
                <div className={`h-0.5 w-12 md:w-20 rounded-full ${step > s ? "bg-primary" : "bg-line"}`} />
              )}
            </div>
          ))}
        </div>

        <div className="rounded-3xl border border-line bg-bg-elev/60 p-8 md:p-12">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="s1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2 className="font-display text-3xl font-bold mb-2">Choose your date & time</h2>
                <p className="text-ink-soft mb-8">Select when you'd like to dine with us.</p>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-ink">
                      <Calendar className="h-4 w-4 text-primary" /> Date
                    </label>
                    <input
                      type="date"
                      value={form.date}
                      min={new Date().toISOString().split("T")[0]}
                      onChange={(e) => update("date", e.target.value)}
                      className="w-full rounded-xl border border-line bg-bg px-4 py-3 text-ink focus:border-primary focus:outline-none focus:ring-2 ring-primary/20"
                    />
                  </div>

                  <div>
                    <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-ink">
                      <Users className="h-4 w-4 text-primary" /> Party Size
                    </label>
                    <div className="flex gap-2 flex-wrap">
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                        <button
                          key={n}
                          onClick={() => update("guests", n)}
                          className={`h-11 min-w-11 rounded-xl px-3 text-sm font-semibold transition-all ${
                            form.guests === n
                              ? "bg-primary text-white shadow-lg shadow-primary/30"
                              : "border border-line bg-bg text-ink-soft hover:border-primary"
                          }`}
                        >
                          {n}
                        </button>
                      ))}
                      <button
                        onClick={() => update("guests", 9)}
                        className={`h-11 rounded-xl px-4 text-sm font-semibold transition-all ${
                          form.guests >= 9
                            ? "bg-primary text-white shadow-lg shadow-primary/30"
                            : "border border-line bg-bg text-ink-soft hover:border-primary"
                        }`}
                      >
                        9+
                      </button>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <label className="mb-3 flex items-center gap-2 text-sm font-semibold text-ink">
                    <Clock className="h-4 w-4 text-primary" /> Available Times
                  </label>
                  <div className="grid grid-cols-3 md:grid-cols-5 gap-2">
                    {TIME_SLOTS.map((t) => (
                      <button
                        key={t}
                        onClick={() => update("time", t)}
                        className={`rounded-xl border py-3 text-sm font-semibold transition-all ${
                          form.time === t
                            ? "bg-primary text-white border-primary shadow-lg shadow-primary/30"
                            : "border-line bg-bg text-ink-soft hover:border-primary hover:text-primary"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="s2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2 className="font-display text-3xl font-bold mb-2">Your details</h2>
                <p className="text-ink-soft mb-8">We'll send a confirmation to your email.</p>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-ink">Full Name</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => update("name", e.target.value)}
                      placeholder="Jane Doe"
                      className="w-full rounded-xl border border-line bg-bg px-4 py-3 text-ink placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 ring-primary/20"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-ink">Email</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      placeholder="jane@example.com"
                      className="w-full rounded-xl border border-line bg-bg px-4 py-3 text-ink placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 ring-primary/20"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-ink">Phone</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => update("phone", e.target.value)}
                      placeholder="(212) 555-0100"
                      className="w-full rounded-xl border border-line bg-bg px-4 py-3 text-ink placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 ring-primary/20"
                    />
                  </div>
                  <div>
                    <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-ink">
                      <Sparkles className="h-4 w-4 text-primary" /> Occasion (optional)
                    </label>
                    <select
                      value={form.occasion}
                      onChange={(e) => update("occasion", e.target.value)}
                      className="w-full rounded-xl border border-line bg-bg px-4 py-3 text-ink focus:border-primary focus:outline-none focus:ring-2 ring-primary/20"
                    >
                      <option value="">Just dinner</option>
                      <option value="birthday">Birthday</option>
                      <option value="anniversary">Anniversary</option>
                      <option value="business">Business dinner</option>
                      <option value="date">Date night</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="mb-2 block text-sm font-semibold text-ink">
                      Special Requests (allergies, seating preferences)
                    </label>
                    <textarea
                      rows={3}
                      value={form.requests}
                      onChange={(e) => update("requests", e.target.value)}
                      placeholder="Nut allergy, prefer a quiet booth..."
                      className="w-full rounded-xl border border-line bg-bg px-4 py-3 text-ink placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 ring-primary/20"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="s3"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-8"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", delay: 0.2 }}
                  className="mx-auto mb-6 grid h-20 w-20 place-items-center rounded-full bg-primary text-white shadow-2xl shadow-primary/40"
                >
                  <CheckCircle2 className="h-10 w-10" />
                </motion.div>
                <h2 className="font-display text-4xl font-bold mb-3">You're all set!</h2>
                <p className="text-ink-soft max-w-md mx-auto mb-8">
                  A confirmation email has been sent to <span className="font-semibold text-ink">{form.email}</span>.
                  We can't wait to welcome you.
                </p>

                <div className="mx-auto max-w-md rounded-2xl border border-line bg-bg p-6 text-left">
                  <div className="space-y-3 text-sm">
                    <Row label="Guest" value={form.name} />
                    <Row label="Date" value={form.date} />
                    <Row label="Time" value={form.time} />
                    <Row label="Party Size" value={`${form.guests} guest${form.guests > 1 ? "s" : ""}`} />
                    {form.occasion && <Row label="Occasion" value={form.occasion} />}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {step < 3 && (
            <div className="mt-10 flex justify-between gap-4">
              <button
                onClick={() => setStep(step - 1)}
                disabled={step === 1}
                className="btn-ghost rounded-full px-6 py-3 text-sm font-semibold disabled:opacity-40"
              >
                Back
              </button>
              <button
                onClick={() => setStep(step + 1)}
                disabled={!canNext()}
                className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {step === 2 ? "Confirm Reservation" : "Continue"}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 grid md:grid-cols-3 gap-4 text-center"
        >
          {[
            { icon: Calendar, title: "Flexible Cancellation", desc: "Cancel free up to 4 hours before" },
            { icon: Utensils, title: "Private Events", desc: "Rooms for up to 60 guests" },
            { icon: Sparkles, title: "Special Occasions", desc: "Custom cakes & flowers available" },
          ].map((f, i) => (
            <div key={i} className="rounded-2xl border border-line bg-bg-elev/50 p-6">
              <f.icon className="mx-auto h-6 w-6 text-primary" />
              <h4 className="mt-3 font-semibold text-ink">{f.title}</h4>
              <p className="mt-1 text-sm text-ink-soft">{f.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-line pb-2 last:border-0">
      <span className="text-muted">{label}</span>
      <span className="font-semibold text-ink text-right capitalize">{value}</span>
    </div>
  );
}
