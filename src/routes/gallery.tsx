import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";
import showroom from "@/assets/showroom.jpg";
import parallax from "@/assets/parallax.jpg";
import colCurtains from "@/assets/col-curtains.jpg";
import colBlinds from "@/assets/col-blinds.jpg";
import colSofa from "@/assets/col-sofa.jpg";
import colWallpaper from "@/assets/col-wallpaper.jpg";
import colUphol from "@/assets/col-upholstery.jpg";
import colAcc from "@/assets/col-accessories.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Royal Curtain Hub" },
      { name: "description", content: "Step inside our cinematic gallery of royal curtains, drapery and luxury interior projects from around the world." },
      { property: "og:title", content: "Gallery — Royal Curtain Hub" },
      { property: "og:description", content: "Cinematic gallery of luxury interiors." },
      { property: "og:image", content: parallax },
    ],
  }),
  component: GalleryPage,
});

const IMAGES = [
  { src: hero1, span: "lg:row-span-2" },
  { src: colCurtains, span: "" },
  { src: hero2, span: "" },
  { src: colSofa, span: "lg:row-span-2" },
  { src: colWallpaper, span: "" },
  { src: hero3, span: "" },
  { src: colBlinds, span: "" },
  { src: showroom, span: "lg:row-span-2" },
  { src: colUphol, span: "" },
  { src: parallax, span: "lg:col-span-2" },
  { src: colAcc, span: "" },
];

function GalleryPage() {
  const [open, setOpen] = useState<number | null>(null);

  const next = () => setOpen((o) => (o === null ? 0 : (o + 1) % IMAGES.length));
  const prev = () => setOpen((o) => (o === null ? 0 : (o - 1 + IMAGES.length) % IMAGES.length));

  return (
    <>
      <PageBanner
        title="The Gallery"
        subtitle="A visual atelier of royal interiors, drapery and finishing details."
        image={parallax}
        crumb="Gallery"
      />

      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:auto-rows-[260px]">
            {IMAGES.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 4) * 0.08 }}
                onClick={() => setOpen(i)}
                className={`relative group cursor-pointer overflow-hidden rounded-sm ${img.span}`}
              >
                <img src={img.src} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-110" />
                <div className="absolute inset-0 bg-background/0 group-hover:bg-background/30 transition-colors duration-500" />
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-80 transition-opacity duration-500"
                  style={{ background: "radial-gradient(circle at 50% 50%, var(--gold) 0%, transparent 60%)", mixBlendMode: "overlay" }}
                />
                <div className="absolute inset-0 grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="glass-gold rounded-full px-5 py-2 text-[10px] tracking-[0.3em] uppercase">View</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-md grid place-items-center p-6"
            onClick={() => setOpen(null)}
          >
            <button className="absolute top-6 right-6 w-12 h-12 grid place-items-center rounded-full glass-gold hover:bg-primary hover:text-charcoal transition" onClick={() => setOpen(null)}>
              <X className="h-5 w-5" />
            </button>
            <button className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 grid place-items-center rounded-full glass-gold hover:bg-primary hover:text-charcoal transition" onClick={(e) => { e.stopPropagation(); prev(); }}>
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 grid place-items-center rounded-full glass-gold hover:bg-primary hover:text-charcoal transition" onClick={(e) => { e.stopPropagation(); next(); }}>
              <ChevronRight className="h-5 w-5" />
            </button>
            <motion.img
              key={open}
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              src={IMAGES[open].src} alt=""
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] max-w-[90vw] object-contain rounded-sm shadow-luxury"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
