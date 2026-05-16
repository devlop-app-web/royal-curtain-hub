import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Twitter, Send, MapPin, Phone, Mail } from "lucide-react";
import logo from "@/assets/logo.png";

export default function Footer() {
  return (
    <footer className="relative mt-32 overflow-hidden border-t border-primary/15">
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 0%, var(--gold), transparent 60%)" }}
      />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />

      <div className="container mx-auto px-6 pt-20 pb-10 relative">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <img src={logo} alt="Royal Curtain Hub" className="h-16 w-auto mb-6" style={{ mixBlendMode: 'screen' }} />
            <p className="text-muted-foreground leading-relaxed font-body max-w-sm">
              Crafting royal interiors with timeless drapery, bespoke fabrics
              and the finest curated luxury for distinguished homes worldwide.
            </p>
            <div className="flex gap-3 mt-6">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="glass-gold w-10 h-10 grid place-items-center rounded-full hover:bg-gradient-gold hover:text-charcoal transition-all">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-display text-primary text-sm tracking-[0.3em] uppercase mb-5">Explore</h4>
            <ul className="space-y-3 font-body text-sm">
              {[
                ["Home", "/"],
                ["About", "/about"],
                ["Products", "/products"],
                ["Gallery", "/gallery"],
                ["Inquiry", "/inquiry"],
                ["Contact", "/contact"],
              ].map(([l, h]) => (
                <li key={l}>
                  <Link to={h as string} className="text-muted-foreground hover:text-primary transition-colors">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-display text-primary text-sm tracking-[0.3em] uppercase mb-5">Categories</h4>
            <ul className="space-y-3 font-body text-sm text-muted-foreground">
              <li>Luxury Curtains</li>
              <li>Designer Blinds</li>
              <li>Royal Sofa Fabrics</li>
              <li>Premium Wallpapers</li>
              <li>Luxury Upholstery</li>
              <li>Interior Accessories</li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-display text-primary text-sm tracking-[0.3em] uppercase mb-5">Newsletter</h4>
            <p className="text-sm text-muted-foreground mb-4">Receive private collection previews & curator notes.</p>
            <form className="flex glass rounded-sm overflow-hidden" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-transparent px-4 py-3 text-sm outline-none placeholder:text-muted-foreground/60"
              />
              <button className="px-4 bg-gradient-gold text-charcoal" aria-label="Subscribe">
                <Send className="h-4 w-4" />
              </button>
            </form>

            <div className="mt-6 space-y-2 text-sm text-muted-foreground">
              <p className="flex items-center gap-2"><Phone className="h-3.5 w-3.5 text-primary" /> +91 96386 49895</p>
              <p className="flex items-center gap-2"><Mail className="h-3.5 w-3.5 text-primary" /> info@royalcurtainhub.com</p>
              <p className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-primary" /> 135, Suyash Solitaire, Beside Poddar International School, Kudasan-Por Road, Kudasan, Gandhinagar - 382421</p>
            </div>
          </div>
        </div>

        <div className="gold-divider my-10" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground tracking-[0.2em] uppercase">
          <p>© All Copyright {new Date().getFullYear()} by Royal Curtain Hub -All rights reserved. Developed by Padhya Software Technologies.</p>
          <p className="flex gap-6">
            <a href="#" className="hover:text-primary">Privacy</a>
            <a href="#" className="hover:text-primary">Terms</a>
            <a href="#" className="hover:text-primary">Cookies</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
