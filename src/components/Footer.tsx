import { Link } from "@tanstack/react-router";
import { Phone, Mail } from "lucide-react";
import { PHONE, PHONE_HREF, EMAIL, CATEGORIES } from "@/lib/data";
import { Logo } from "@/components/Logo";

export function Footer() {
  const link = "text-white/70 transition-colors hover:text-accent";
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="border-b border-white/10 bg-primary">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-center md:flex-row md:text-left lg:px-8">
          <div>
            <div className="font-display text-2xl font-bold text-white">Not sure which part fits?</div>
            <div className="text-sm text-white/80">Give us your VIN and we will confirm it in minutes.</div>
          </div>
          <a href={PHONE_HREF} className="shine animate-ring relative flex items-center gap-2 overflow-hidden rounded-full bg-accent px-7 py-3.5 font-bold text-accent-foreground">
            <Phone className="h-4 w-4" /> Call {PHONE}
          </a>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo tone="light" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/70">
              Tested OEM engines, transmissions and mechanical parts, sold by phone with VIN-verified fitment.
            </p>
            <a
              href={PHONE_HREF}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-bold text-accent-foreground transition-opacity hover:opacity-90"
            >
              <Phone className="h-4 w-4" /> {PHONE}
            </a>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-accent">Shop Parts</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CATEGORIES.map((c) => (
                <li key={c.slug}>
                  <Link to="/catalog" search={{ category: c.slug }} className={link}>{c.name}</Link>
                </li>
              ))}
              <li><Link to="/catalog" className={link}>All Parts</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-accent">Company</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/how-it-works" className={link}>How It Works</Link></li>
              <li><Link to="/about" className={link}>About Us</Link></li>
              <li><Link to="/contact" className={link}>Contact</Link></li>
              <li><Link to="/privacy" className={link}>Privacy Policy</Link></li>
              <li><Link to="/terms" className={link}>Terms of Service</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-accent">Contact</h4>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-accent" /><a href={PHONE_HREF} className={link}>{PHONE}</a></li>
              <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-accent" /><a href={`mailto:${EMAIL}`} className={link}>{EMAIL}</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-xs text-white/60 md:flex-row">
          <div>© {new Date().getFullYear()} Insights Car Part. All rights reserved.</div>
          <div>Phone orders only. No online checkout.</div>
        </div>
      </div>
    </footer>
  );
}
