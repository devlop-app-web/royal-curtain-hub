import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logo1 from "@/assets/logo1.png";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/products", label: "Products" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
] as const;

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { location } = useRouterState();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled
        ? "backdrop-blur-xl bg-background/70 border-b border-primary/15 py-3"
        : "bg-transparent py-5"
        }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group py-1">
          <img
            src={logo1}
            alt="Royal Curtain Hub"
            className="h-14 md:h-16 lg:h-20 w-auto object-contain transition-transform duration-500 group-hover:scale-105"
            style={{ mixBlendMode: 'screen' }}
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV.map((n) => {
            const active = location.pathname === n.to;
            return (
              <Link
                key={n.to}
                to={n.to}
                className="relative px-4 py-2 text-sm tracking-[0.18em] uppercase text-foreground/85 hover:text-primary transition-colors group"
              >
                {n.label}
                <span
                  className={`absolute left-4 right-4 -bottom-0.5 h-px bg-gradient-to-r from-transparent via-primary to-transparent origin-center transition-transform duration-500 ${active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex">
          <Link
            to="/inquiry"
            className="relative inline-flex items-center gap-2 px-5 py-2.5 rounded-sm text-xs tracking-[0.2em] uppercase bg-gradient-gold text-charcoal font-medium shadow-gold hover:shadow-gold-lg transition-all duration-500"
          >
            <Phone className="h-3.5 w-3.5" /> Inquiry
          </Link>
        </div>

        <button
          className="lg:hidden text-primary p-2"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden border-t border-primary/15 backdrop-blur-xl bg-background/95"
          >
            <div className="container mx-auto px-6 py-6 flex flex-col gap-2">
              {NAV.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  className="py-3 px-2 text-sm tracking-[0.2em] uppercase border-b border-primary/10 hover:text-primary"
                >
                  {n.label}
                </Link>
              ))}
              <Link
                to="/inquiry"
                className="mt-4 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-gradient-gold text-charcoal text-xs tracking-[0.2em] uppercase font-medium"
              >
                Get a Quote
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
