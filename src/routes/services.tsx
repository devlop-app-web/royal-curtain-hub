import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Check, ArrowRight, Scissors, Ruler, Sparkles, Sun, Zap, Palette } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import SectionHeading from "@/components/SectionHeading";
import GoldButton from "@/components/GoldButton";
import banner from "@/assets/svc-banner.jpg";
import imgStitch from "@/assets/svc-stitching.jpg";
import imgInstall from "@/assets/svc-installation.jpg";
import imgConsult from "@/assets/svc-consultation.jpg";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Royal Curtain Hub" },
      {
        name: "description",
        content:
          "Bespoke curtain stitching, professional installation, and design consultation crafted with master-level precision.",
      },
      { property: "og:title", content: "Services — Royal Curtain Hub" },
      {
        property: "og:description",
        content:
          "Master tailoring, expert installation, and personalised design consultations for truly luxurious interiors.",
      },
    ],
  }),
  component: ServicesPage,
});

type Service = {
  title: string;
  body: string[];
  image: string;
  bullets: string[];
  href: string;
  icon: any;
};

const SERVICES: Service[] = [
  {
    title: "Bespoke Custom Tailoring",
    icon: Scissors,
    body: [
      'The difference between a "good" room and a "stunning" room often lies in the drape of the fabric. Whether you have extra-tall ceilings, arched windows, or a tricky bay window, we create curtains that fit down to the millimeter — no sagging, no uneven hems, just perfection.',
    ],
    bullets: ["Precision Stitching", "Custom Lengths & Widths", "Variety of Pleat Styles"],
    image: imgStitch,
    href: "/products",
  },
  {
    title: "Professional Curtain Track Installation",
    icon: Ruler,
    body: [
      "Even the most beautiful fabric can look underwhelming if it’s hung incorrectly. Our professional installation team ensures that your investment is displayed to its full potential, providing a secure and flawless finish for every window.",
      "From modern blind systems to traditional tracks, we ensure accurate measurement, proper leveling, and secure fitting based on your wall type.",
    ],
    bullets: ["Track & Blind Systems", "Motorized & Smart Solutions", "Accurate Leveling & Fitting"],
    image: imgInstall,
    href: "/products",
  },
  {
    title: "Bespoke Design Consultation",
    icon: Palette,
    body: [
      "Your home is unique, and your window treatments should be too. Our Custom Design service is where your vision meets our expertise. We don’t just take measurements; we help you curate a look that harmonizes with your furniture, lighting, and lifestyle.",
    ],
    bullets: [
      "Fabric Science & Selection",
      "Light & Privacy Control",
      "Interior Styling Guidance",
    ],
    image: imgConsult,
    href: "/inquiry",
  },
];

function ServicesPage() {
  return (
    <main>
      <PageBanner
        title="Services"
        subtitle="We focus on quality, precision, and attention to detail. Every project is treated with care, ensuring flawless execution."
        image={banner}
        crumb="Services"
      />

      <section className="relative py-28">
        <div className="container mx-auto px-6">
          <SectionHeading
            eyebrow="What We Offer"
            title={<>Our Areas Of <span className="text-gradient-gold">Expertise</span></>}
            subtitle="We believe every space deserves a personalized touch. Our expertise lies in crafting customized curtain and blind solutions that reflect your style."
          />

          <div className="space-y-28">
            {SERVICES.map((s, i) => {
              const reverse = i % 2 === 1;
              return (
                <div
                  key={s.title}
                  className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
                    reverse ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <motion.div
                    initial={{ opacity: 0, x: reverse ? 60 : -60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
                    className="relative group"
                  >
                    <div className="absolute -inset-4 bg-gradient-radial from-primary/30 to-transparent opacity-60 blur-3xl group-hover:opacity-100 transition-opacity duration-700" />
                    <div className="relative overflow-hidden rounded-sm shadow-luxury tilt-card">
                      <div className="absolute inset-0 z-10 pointer-events-none border border-primary/20" />
                      <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-tr from-charcoal/60 via-transparent to-transparent" />
                      <div className="absolute top-4 left-4 z-20 glass-gold px-3 py-1 text-[10px] tracking-[0.3em] uppercase text-primary">
                        0{i + 1}
                      </div>
                      <motion.img
                        src={s.image}
                        alt={s.title}
                        loading="lazy"
                        width={1280}
                        height={896}
                        className="w-full h-[440px] md:h-[520px] object-cover transition-transform duration-[1400ms] group-hover:scale-110"
                      />
                      <div
                        className="absolute inset-0 z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                        style={{
                          background:
                            "linear-gradient(120deg, transparent 30%, oklch(0.95 0.08 88 / 0.15) 50%, transparent 70%)",
                        }}
                      />
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: reverse ? -60 : 60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1], delay: 0.1 }}
                  >
                    <div className="flex items-center gap-3 mb-5">
                      <s.icon className="h-5 w-5 text-primary" />
                      <span className="text-xs tracking-[0.4em] uppercase text-primary">
                        Service 0{i + 1}
                      </span>
                    </div>
                    <h3 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.15] mb-6">
                      {s.title}
                    </h3>
                    <div className="space-y-4 text-foreground/80 font-body leading-relaxed text-base md:text-lg">
                      {s.body.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>

                    <ul className="mt-8 space-y-3">
                      {s.bullets.map((b) => (
                        <li key={b} className="flex items-center gap-3 group/bul">
                          <span className="flex items-center justify-center h-7 w-7 rounded-full bg-gradient-gold shadow-gold shrink-0">
                            <Check className="h-3.5 w-3.5 text-charcoal" strokeWidth={3} />
                          </span>
                          <span className="text-foreground/90 tracking-wide group-hover/bul:text-primary transition-colors">
                            {b}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-10">
                      <GoldButton href={s.href} variant="outline">
                        Explore <ArrowRight className="h-3.5 w-3.5" />
                      </GoldButton>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Expertise grid */}
      <section className="py-24 bg-primary/5">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {[
               { icon: Sun, title: "Light & Privacy Control", text: "From sheers to blackouts, master natural light." },
               { icon: Zap, title: "Smart Home Integration", text: "Motorized systems for modern luxury living." },
               { icon: Palette, title: "Fabric Science", text: "Selecting the right textures for durability and style." }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass p-8 rounded-sm text-center"
              >
                <item.icon className="h-8 w-8 text-primary mx-auto mb-4" />
                <h4 className="font-display text-xl mb-2">{item.title}</h4>
                <p className="text-sm text-muted-foreground">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24">
        <div className="container mx-auto px-6">
          <div className="relative overflow-hidden rounded-sm glass-gold p-10 md:p-16 text-center">
            <div className="absolute inset-0 opacity-40 pointer-events-none" style={{ background: "var(--gradient-radial-gold)" }} />
            <div className="relative">
              <p className="text-xs tracking-[0.5em] uppercase text-primary mb-5">Begin Your Project</p>
              <h3 className="font-display text-3xl md:text-5xl font-semibold mb-6">
                Let&apos;s craft something <span className="text-gradient-gold">extraordinary</span>.
              </h3>
              <p className="text-foreground/80 max-w-2xl mx-auto mb-8">
                Royal Curtain Hub offers complete curtain and window styling solutions for homes,
                offices, and commercial spaces. From fabric selection and measurement to stitching
                and installation, we deliver a smooth and premium experience.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <GoldButton href="/inquiry">Submit Inquiry</GoldButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
