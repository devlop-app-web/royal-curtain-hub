import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import GoldButton from "@/components/GoldButton";
import colCurtains from "@/assets/col-curtains.jpg";
import colBlinds from "@/assets/col-blinds.jpg";
import colSofa from "@/assets/col-sofa.jpg";
import colWallpaper from "@/assets/col-wallpaper.jpg";
import colUphol from "@/assets/col-upholstery.jpg";
import colAcc from "@/assets/col-accessories.jpg";
import hero1 from "@/assets/hero-1.jpg";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products — Royal Curtain Hub" },
      { name: "description", content: "Browse our luxury catalogue of bespoke curtains, blinds, wallpapers, upholstery, sofa fabrics and cushions." },
      { property: "og:title", content: "Royal Curtain Hub Products" },
      { property: "og:description", content: "Bespoke luxury catalogue." },
      { property: "og:image", content: hero1 },
    ],
  }),
  component: ProductsPage,
});

const CATS = ["All", "Curtains", "Blinds", "Wallpapers", "Upholstery", "Sofa Fabrics", "Cushions"] as const;
type Cat = typeof CATS[number];

type Product = { id: number; name: string; cat: Cat; price: string; img: string; desc: string };

const PRODUCTS: Product[] = [
  { id: 1, name: "Royal Velvet Drape", cat: "Curtains", price: "$1,890", img: colCurtains, desc: "Hand-woven velvet in deep emerald and gold, finished with weighted silk hems." },
  { id: 2, name: "Champagne Silk Sheer", cat: "Curtains", price: "$2,240", img: colUphol, desc: "Featherlight silk that floats with the breeze and filters golden hour light." },
  { id: 3, name: "Mahogany Wooden Blinds", cat: "Blinds", price: "$960", img: colBlinds, desc: "Reclaimed mahogany slats, motorized control, room-darkening lining." },
  { id: 4, name: "Roman Linen Blind", cat: "Blinds", price: "$640", img: colBlinds, desc: "European linen with cordless lift and cinematic, even folds." },
  { id: 5, name: "Gilded Damask Wallpaper", cat: "Wallpapers", price: "$420/roll", img: colWallpaper, desc: "Gold leaf damask hand-printed on heavyweight bespoke paper." },
  { id: 6, name: "Royal Burgundy Brocade", cat: "Sofa Fabrics", price: "$320/m", img: colSofa, desc: "Couture brocade with gilded thread for upholstery and statement panels." },
  { id: 7, name: "Italian Boucle Upholstery", cat: "Upholstery", price: "$280/m", img: colUphol, desc: "Plush boucle in champagne tones — luxury that begs to be touched." },
  { id: 8, name: "Embroidered Gold Cushion", cat: "Cushions", price: "$185", img: colAcc, desc: "Hand-embroidered silk cushions with a feather-down inner." },
  { id: 9, name: "Tasseled Tieback (Pair)", cat: "Cushions", price: "$120", img: colAcc, desc: "Hand-tied silk tassels, available in 12 royal hues." },
];

function ProductsPage() {
  const [cat, setCat] = useState<Cat>("All");
  const [open, setOpen] = useState<Product | null>(null);
  const filtered = cat === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.cat === cat);

  return (
    <>
      <PageBanner
        title="The Catalogue"
        subtitle="Bespoke royal pieces — each made to measure, made to last."
        image={hero1}
        crumb="Products"
      />

      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-16">
            {CATS.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`px-5 py-2.5 rounded-sm text-xs tracking-[0.2em] uppercase transition-all duration-500 ${
                  cat === c
                    ? "bg-gradient-gold text-charcoal shadow-gold"
                    : "glass hover:border-primary/50"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => (
                <motion.div
                  key={p.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setOpen(p)}
                  className="tilt-card group relative cursor-pointer rounded-sm overflow-hidden h-[440px]"
                >
                  <div className="absolute inset-0 p-[1px] bg-gradient-gold rounded-sm">
                    <div className="relative w-full h-full bg-card rounded-sm overflow-hidden">
                      <img src={p.img} alt={p.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-t from-primary/30 to-transparent mix-blend-overlay" />
                      <div className="absolute bottom-0 inset-x-0 p-6">
                        <p className="text-[10px] tracking-[0.3em] uppercase text-primary mb-2">{p.cat}</p>
                        <h3 className="font-display text-xl mb-2">{p.name}</h3>
                        <div className="flex items-center justify-between">
                          <p className="text-gradient-gold font-display text-lg">{p.price}</p>
                          <span className="inline-flex items-center gap-1 text-[10px] tracking-[0.2em] uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                            View <ArrowRight className="h-3 w-3" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-background/90 backdrop-blur-md flex items-center justify-center p-6"
            onClick={() => setOpen(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full grid md:grid-cols-2 glass-gold rounded-sm overflow-hidden shadow-gold-lg"
            >
              <button onClick={() => setOpen(null)} className="absolute top-4 right-4 z-10 w-10 h-10 grid place-items-center rounded-full bg-background/80 hover:bg-primary hover:text-charcoal transition">
                <X className="h-5 w-5" />
              </button>
              <img src={open.img} alt={open.name} className="w-full h-72 md:h-full object-cover" />
              <div className="p-8 md:p-10">
                <p className="text-xs tracking-[0.3em] uppercase text-primary mb-3">{open.cat}</p>
                <h3 className="font-display text-3xl mb-4">{open.name}</h3>
                <p className="text-muted-foreground font-body leading-relaxed mb-6">{open.desc}</p>
                <p className="font-display text-3xl text-gradient-gold mb-8">{open.price}</p>
                <GoldButton href="/inquiry">Enquire Now <ArrowRight className="h-4 w-4" /></GoldButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
