"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Leaf, Wheat, Flame, Droplet, ChevronRight } from "lucide-react";

const CATEGORIES = [
  { id: "breakfast", label: "Breakfast & Brunch" },
  { id: "lunch", label: "Lunch" },
  { id: "dinner", label: "Dinner" },
  { id: "drinks", label: "Drinks & Wine" },
  { id: "dietary", label: "Dietary Options" },
];

const MENU = {
  breakfast: [
    { name: "Shakshuka Skillet", desc: "Spiced tomato, poached eggs, feta, sourdough", price: "$18", tags: ["spicy"] },
    { name: "Brioche French Toast", desc: "Maple-bourbon syrup, candied pecans, whipped cream", price: "$16", tags: ["sweet"] },
    { name: "Avocado & Poached Eggs", desc: "Sourdough, chili oil, microgreens, dukkah", price: "$17", tags: ["vegan-opt"] },
    { name: "Smoked Salmon Benedict", desc: "House-cured salmon, dill hollandaise, capers", price: "$22", tags: [] },
  ],
  lunch: [
    { name: "Grilled Caesar", desc: "Romaine hearts, white anchovy, shaved parmesan", price: "$16", tags: ["gf"] },
    { name: "Duck Confit Sandwich", desc: "Brioche, pickled shallots, mustard aioli", price: "$24", tags: [] },
    { name: "Miso-Glazed Salmon Bowl", desc: "Jasmine rice, edamame, avocado, furikake", price: "$26", tags: ["gf"] },
    { name: "Wild Mushroom Flatbread", desc: "Truffle cream, gruyère, thyme, arugula", price: "$20", tags: [] },
  ],
  dinner: [
    { name: "Seared Duck Breast", desc: "Cherry gastrique, roasted parsnips, wild arugula", price: "$38", tags: ["gf"] },
    { name: "Forest Mushroom Risotto", desc: "Porcini, truffle oil, aged parmesan", price: "$32", tags: ["gf"] },
    { name: "Pan-Seared Sea Bass", desc: "Saffron beurre blanc, braised fennel, citrus gremolata", price: "$42", tags: ["gf"] },
    { name: "Dry-Aged Ribeye 14oz", desc: "Bone marrow butter, charred broccolini, pommes purée", price: "$58", tags: ["gf"] },
    { name: "Lamb Rack", desc: "Herb crust, roasted root vegetables, mint chimichurri", price: "$48", tags: ["gf"] },
  ],
  drinks: [
    { name: "Saffron Old Fashioned", desc: "Bourbon, saffron syrup, orange bitters", price: "$16", tags: [] },
    { name: "Garden Negroni", desc: "Gin, Campari, sweet vermouth, rosemary sprig", price: "$15", tags: [] },
    { name: "Château Margaux 2015", desc: "Bordeaux, France — by the glass", price: "$42", tags: [] },
    { name: "Barolo Riserva 2016", desc: "Piedmont, Italy — by the glass", price: "$38", tags: [] },
    { name: "Seasonal Kombucha Flight", desc: "Three house-brewed varieties", price: "$12", tags: ["vegan"] },
  ],
  dietary: [
    { name: "Charred Cauliflower Steak", desc: "Tahini, pomegranate, za'atar, pine nuts", price: "$24", tags: ["vegan", "gf"] },
    { name: "Quinoa & Beet Salad", desc: "Citrus vinaigrette, goat cheese (opt), pistachios", price: "$18", tags: ["gf", "vegan-opt"] },
    { name: "Gluten-Free Penne", desc: "Heirloom tomato, basil, olive oil, chili flakes", price: "$22", tags: ["gf", "vegan"] },
    { name: "Coconut Curry Bowl", desc: "Sweet potato, chickpeas, spinach, jasmine rice", price: "$24", tags: ["vegan", "gf"] },
  ],
};

type Tag = "spicy" | "sweet" | "vegan" | "vegan-opt" | "gf";

const TAG_STYLES: Record<Tag, { icon: any; color: string; label: string }> = {
  spicy: { icon: Flame, color: "text-accent border-accent/30 bg-accent/10", label: "Spicy" },
  sweet: { icon: Droplet, color: "text-gold border-gold/30 bg-gold/10", label: "Sweet" },
  vegan: { icon: Leaf, color: "text-olive border-olive/30 bg-olive/10", label: "Vegan" },
  "vegan-opt": { icon: Leaf, color: "text-olive border-olive/30 bg-olive/10", label: "Vegan Option" },
  gf: { icon: Wheat, color: "text-primary border-primary/30 bg-primary/10", label: "Gluten-Free" },
};

export default function MenuPage() {
  const [active, setActive] = useState<keyof typeof MENU>("dinner");

  return (
    <div className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="inline-block rounded-full border border-line bg-bg-elev px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Seasonal · Local · Crafted
          </span>
          <h1 className="mt-6 font-display text-6xl md:text-7xl font-bold leading-[0.95]">
            The <span className="text-primary italic">Menu</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-ink-soft text-lg">
            A curated selection from our kitchen, rotating with the seasons and what our
            partner farms bring us each morning.
          </p>
        </motion.div>

        {/* Category tabs */}
        <div className="mb-12 flex flex-wrap justify-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id as keyof typeof MENU)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                active === cat.id
                  ? "bg-primary text-white shadow-lg shadow-primary/30"
                  : "border border-line bg-bg-elev text-ink-soft hover:text-primary"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu items */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="grid gap-4 md:grid-cols-2"
          >
            {MENU[active].map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group flex items-start justify-between gap-4 rounded-2xl border border-line bg-bg-elev/60 p-6 hover:border-primary/40 transition-all"
              >
                <div className="flex-1">
                  <div className="flex items-baseline gap-3 mb-2">
                    <h3 className="font-display text-xl font-bold text-ink">{item.name}</h3>
                  </div>
                  <p className="text-sm text-ink-soft mb-3">{item.desc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => {
                      const style = TAG_STYLES[tag as Tag];
                      if (!style) return null;
                      const Icon = style.icon;
                      return (
                        <span
                          key={tag}
                          className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium ${style.color}`}
                        >
                          <Icon className="h-3 w-3" />
                          {style.label}
                        </span>
                      );
                    })}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-display text-2xl font-bold text-primary">{item.price}</span>
                  <ChevronRight className="h-4 w-4 text-muted opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-16 rounded-3xl border border-line bg-bg-elev/50 p-8 md:p-12 text-center"
        >
          <h3 className="font-display text-3xl font-bold mb-3">
            Allergies or special requests?
          </h3>
          <p className="text-ink-soft max-w-xl mx-auto mb-6">
            Our kitchen accommodates most dietary needs with advance notice. Let us know when
            you book, and our chef will personally craft your meal.
          </p>
          <a
            href="/reservations"
            className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
          >
            Reserve with Special Requests
          </a>
        </motion.div>
      </div>
    </div>
  );
}
