import { motion } from "framer-motion";

export default function Particles({ count = 18 }: { count?: number }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: count }).map((_, i) => {
        const size = 2 + Math.random() * 5;
        const left = Math.random() * 100;
        const delay = Math.random() * 6;
        const dur = 8 + Math.random() * 10;
        return (
          <motion.span
            key={i}
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: "-10%", opacity: [0, 0.9, 0] }}
            transition={{ duration: dur, delay, repeat: Infinity, ease: "easeInOut" }}
            className="absolute block rounded-full"
            style={{
              left: `${left}%`,
              width: size,
              height: size,
              background: "radial-gradient(circle, var(--gold-light), transparent 70%)",
              filter: "blur(0.5px)",
              boxShadow: "0 0 12px var(--gold)",
            }}
          />
        );
      })}
    </div>
  );
}
