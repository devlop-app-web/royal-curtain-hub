import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Crown, Heart, Eye, Compass, Sparkles, Award, Scissors, Check, Zap, MessageSquare, Target, Star } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import SectionHeading from "@/components/SectionHeading";
import GoldButton from "@/components/GoldButton";
import showroom from "@/assets/showroom.jpg";
import hero3 from "@/assets/hero-3.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Royal Curtain Hub" },
      { name: "description", content: "At Royal Curtain Hub, we don't just create curtains and blinds — we create complete interior styling experiences. Discover our mission, vision and values." },
      { property: "og:title", content: "About Royal Curtain Hub" },
      { property: "og:description", content: "Premium curtains, blinds, and interior styling experiences." },
      { property: "og:image", content: hero3 },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <main>
      <PageBanner
        title="About Us"
        subtitle="At Royal Curtains, we don’t just create curtains and blinds — we create complete interior styling experiences."
        image={hero3}
        crumb="About"
      />

      {/* Intro */}
      <section className="py-32">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <img src={showroom} alt="Showroom" className="w-full h-[600px] object-cover rounded-sm shadow-luxury" loading="lazy" />
            <div className="absolute -inset-3 -z-10 bg-gradient-gold opacity-20 blur-3xl" />
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <SectionHeading
              eyebrow="The Brand"
              align="left"
              title={<>Elegance In <span className="text-gradient-gold">Every Fold</span></>}
              subtitle="As a company, we specialize in premium curtains, blinds, fabrics, hardware, stitching, and professional installation for homes, offices, and commercial spaces."
            />
            <div className="space-y-4 text-muted-foreground font-body leading-relaxed mb-8">
              <p>
                Our team combines design sense, quality materials, and skilled workmanship to deliver solutions that enhance comfort, privacy, elegance, and the overall beauty of every space.
              </p>
              <p>
                Our mission is to provide tailor-made décor solutions that perfectly match your interiors and give every space a premium finishing touch.
              </p>
              <p>
                We don't believe in one-size-fits-all. Every space has its own personality, and our services reflect that diversity.
              </p>
            </div>
            <GoldButton href="/inquiry">Submit Inquiry</GoldButton>
          </motion.div>
        </div>
      </section>

      {/* Specializations */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <SectionHeading
            eyebrow="Our Expertise"
            title={<>Our <span className="text-gradient-gold">Specializations</span></>}
            subtitle="Tailored solutions crafted for the unique personality of your space."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-7">
            {[
              { icon: Scissors, title: "Custom Drapery & Curtains", text: "From heavy, regal velvets to airy minimalist linens, we source the finest fabrics globally." },
              { icon: Compass, title: "Precision Blinds & Shades", text: "Merging functionality with sleek design for ultimate light control and privacy." },
              { icon: Zap, title: "Motorized Solutions", text: "Modernizing your home with smart-shading technology that responds to the touch of a button." },
              { icon: MessageSquare, title: "Expert Consultation", text: "Our design specialists help you choose textures, colors, and hardware that complement your interior." }
            ].map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-gold p-8 rounded-sm hover:shadow-gold-lg transition-all duration-500 group"
              >
                <div className="w-12 h-12 rounded-sm bg-gradient-gold-soft border border-primary/30 flex items-center justify-center mb-6 group-hover:bg-gradient-gold transition-all">
                  <s.icon className="h-6 w-6 text-primary group-hover:text-charcoal" />
                </div>
                <h3 className="font-display text-xl mb-3">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Vision Values - 3-Column Theme Themed Layout */}
      <section className="py-28 relative">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Mission Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-gold p-10 rounded-sm flex flex-col hover:shadow-gold transition-all duration-700 h-full"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-sm bg-gradient-gold-soft border border-primary/30 flex items-center justify-center shrink-0 shadow-gold">
                  <Target className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-display text-2xl font-bold text-gradient-gold">Our Mission</h3>
              </div>
              <p className="text-foreground/80 font-body leading-relaxed flex gap-3 text-lg">
                <span className="w-2 h-2 rounded-full bg-primary mt-2.5 shrink-0" />
                Our mission is to empower homeowners and designers with bespoke window covering solutions that balance high-end aesthetics with everyday functionality. We strive to provide a seamless, personalized experience from the first fabric swatch to the final installation.
              </p>
            </motion.div>

            {/* Vision Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="glass-gold p-10 rounded-sm flex flex-col hover:shadow-gold transition-all duration-700 h-full"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-sm bg-gradient-gold-soft border border-primary/30 flex items-center justify-center shrink-0 shadow-gold">
                  <Eye className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-display text-2xl font-bold text-gradient-gold">Our Vision</h3>
              </div>
              <p className="text-foreground/80 font-body leading-relaxed flex gap-3 text-lg">
                <span className="w-2 h-2 rounded-full bg-primary mt-2.5 shrink-0" />
                To become a trusted destination for premium curtains, blinds, and interior décor solutions, known for enhancing every space with elegant designs, quality craftsmanship, and innovative styling.
              </p>
            </motion.div>

            {/* Values Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass-gold p-10 rounded-sm flex flex-col hover:shadow-gold transition-all duration-700 h-full"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 rounded-sm bg-gradient-gold-soft border border-primary/30 flex items-center justify-center shrink-0 shadow-gold">
                  <Star className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-display text-2xl font-bold text-gradient-gold">Our Values</h3>
              </div>
              <ul className="space-y-5">
                {[
                  { title: "Quality First", text: "We believe every fabric, finish, and detail should reflect excellence." },
                  { title: "Customer-Focused Approach", text: "We design around your taste, space, and comfort." },
                  { title: "Creative Innovation", text: "We blend timeless craftsmanship with modern ideas and styling." },
                  { title: "Perfect Detailing", text: "From measurement to installation, every small detail matters." }
                ].map((v, i) => (
                  <li key={i} className="text-sm leading-relaxed text-foreground/80 group">
                    <div className="flex items-start gap-2">
                       <span className="mt-1.5 h-1 w-3 bg-primary shrink-0" />
                       <div>
                         <span className="font-bold text-primary block mb-0.5">{v.title}</span>
                         {v.text}
                       </div>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-32 bg-primary/5 relative">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <SectionHeading
              eyebrow="Why Choose Us"
              align="left"
              title={<>Flawless Execution <span className="text-gradient-gold">& Elegance</span></>}
              subtitle="We focus on quality, precision, and attention to detail. Every project is treated with care, ensuring long-lasting luxury."
            />
            <ul className="space-y-6 mt-8">
              {[
                { title: "Premium Fabric Selection", desc: "Curated fabrics from the finest mills worldwide." },
                { title: "Perfect Fit & Finishing", desc: "Precision measurements and master-level tailoring." },
                { title: "Personalized Expert Guidance", desc: "Consultations tailored to your lighting and architecture." }
              ].map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-gradient-gold flex items-center justify-center">
                    <Check className="h-3.5 w-3.5 text-charcoal" strokeWidth={3} />
                  </div>
                  <div>
                    <h4 className="font-display text-lg mb-1">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="rounded-sm overflow-hidden shadow-luxury border border-primary/20">
              <img src={hero3} alt="Luxury Interior" className="w-full h-[500px] object-cover" />
            </div>
            <div className="absolute -inset-4 -z-10 bg-gradient-gold opacity-20 blur-2xl" />
          </motion.div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-24 bg-charcoal">
        <div className="container mx-auto px-6 text-center">
          <p className="text-muted-foreground mb-8 text-lg max-w-3xl mx-auto italic">
            "Royal Curtain Hub offers complete curtain and window styling solutions for homes, offices, and commercial spaces. From fabric selection and measurement to stitching and installation, we deliver a smooth and premium experience."
          </p>
          <GoldButton href="/inquiry">Get a Quote</GoldButton>
        </div>
      </section>
    </main>
  );
}
