import { ReactNode } from "react";
import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import Particles from "./Particles";

export default function PageBanner({
  title,
  subtitle,
  image,
  crumb,
}: {
  title: ReactNode;
  subtitle?: string;
  image: string;
  crumb?: string;
}) {
  return (
    <section className="relative h-[70vh] min-h-[500px] w-full overflow-hidden flex items-center justify-center">
      <motion.img
        src={image}
        alt=""
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.6, ease: [0.2, 0.8, 0.2, 1] }}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0" style={{ background: "var(--gradient-hero-overlay)" }} />
      <div
        className="absolute inset-0 opacity-50"
        style={{ background: "radial-gradient(ellipse at center, var(--gold) 0%, transparent 60%)", mixBlendMode: "overlay" }}
      />
      <Particles count={14} />

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center justify-center gap-2 text-xs tracking-[0.4em] uppercase text-primary mb-6"
        >
          <span className="text-foreground/70">{crumb ?? title}</span>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="font-display text-5xl md:text-7xl font-semibold shimmer-text"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-6 text-lg text-foreground/80 max-w-2xl mx-auto font-body"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
