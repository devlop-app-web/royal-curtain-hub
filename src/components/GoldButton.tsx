import { ReactNode } from "react";
import { motion } from "framer-motion";

type Variant = "solid" | "outline";
export default function GoldButton({
  children,
  onClick,
  href,
  variant = "solid",
  className = "",
  type,
}: {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: Variant;
  className?: string;
  type?: "button" | "submit";
}) {
  const base =
    "relative inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-medium tracking-[0.18em] uppercase rounded-sm overflow-hidden transition-all duration-500 group";
  const styles =
    variant === "solid"
      ? "bg-gradient-gold text-charcoal shadow-gold hover:shadow-gold-lg"
      : "glass-gold text-foreground hover:text-primary";

  const inner = (
    <motion.span
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${base} ${styles} ${className}`}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
    </motion.span>
  );

  if (href) return <a href={href} onClick={onClick}>{inner}</a>;
  return (
    <button type={type ?? "button"} onClick={onClick} className="contents">
      {inner}
    </button>
  );
}
