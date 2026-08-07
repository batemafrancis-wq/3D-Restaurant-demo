import Link from "next/link";
import { Utensils, MapPin, Phone, Mail, Share2, Globe, MessageCircle } from "lucide-react";

const COLS = [
  {
    title: "Visit",
    items: [
      { icon: MapPin, text: "42 Harvest Lane, Brooklyn NY" },
      { icon: Phone, text: "+1 (212) 555-0188" },
      { icon: Mail, text: "hello@saffronandsage.co" },
    ],
  },
  {
    title: "Explore",
    links: [
      { href: "/menu", label: "Menu" },
      { href: "/reservations", label: "Reservations" },
      { href: "/story", label: "Our Story" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Utility",
    links: [
      { href: "#", label: "Online Ordering" },
      { href: "#", label: "Gift Cards" },
      { href: "#", label: "Careers" },
      { href: "#", label: "Private Events" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "#", label: "Privacy Policy" },
      { href: "#", label: "Terms of Service" },
      { href: "#", label: "Accessibility" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative mt-32 border-t border-line bg-bg-elev/50">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-5">
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-white">
                <Utensils className="h-5 w-5" />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-display text-xl font-bold text-ink">Saffron &amp; Sage</span>
                <span className="text-[10px] uppercase tracking-[0.25em] text-muted">Fine Dining</span>
              </div>
            </Link>
            <p className="mt-5 max-w-sm text-sm text-ink-soft">
              A seasonal kitchen rooted in farm-to-table tradition. Plates built with
              fire, patience, and the quiet obsession of a chef who still believes in magic.
            </p>
            <div className="mt-6 flex gap-2">
              {[Share2, Globe, MessageCircle].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid h-10 w-10 place-items-center rounded-full border border-line bg-bg text-ink-soft hover:text-primary hover:border-primary transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {COLS.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-3 text-sm">
                {"items" in col &&
                  col.items?.map((it, i) => (
                    <li key={i} className="flex items-start gap-2 text-ink-soft">
                      <it.icon className="h-4 w-4 mt-0.5 text-primary" />
                      <span>{it.text}</span>
                    </li>
                  ))}
                {"links" in col &&
                  col.links?.map((l) => (
                    <li key={l.href + l.label}>
                      <Link
                        href={l.href}
                        className="text-ink-soft hover:text-primary transition-colors"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-line pt-8">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} Saffron &amp; Sage. Crafted with fire &amp; patience.
          </p>
          <p className="text-xs text-muted">
            Open Tue–Sun · 5:30 PM – 11:00 PM
          </p>
        </div>
      </div>
    </footer>
  );
}
