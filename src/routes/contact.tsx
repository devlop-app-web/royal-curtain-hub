import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import SectionHeading from "@/components/SectionHeading";
import GoldButton from "@/components/GoldButton";
import hero2 from "@/assets/hero-2.jpg";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Royal Curtain Hub" },
      { name: "description", content: "Book a private consultation, visit our showroom or message our atelier — Royal Curtain Hub team is ready to dress your world." },
      { property: "og:title", content: "Contact Royal Curtain Hub" },
      { property: "og:description", content: "Book a private consultation with our atelier." },
      { property: "og:image", content: hero2 },
    ],
  }),
  component: ContactPage,
});

const INFO = [
  { icon: Phone, label: "Phone", value: "+91 96386 49895", sub: "Available on WhatsApp" },
  { icon: Mail, label: "Email", value: "info@royalcurtainhub.com", sub: "Replies within 24h" },
  { icon: MapPin, label: "Showroom", value: "135, Suyash Solitaire", sub: "Kudasan, Gandhinagar - 382421" },
  { icon: Clock, label: "Hours", value: "10am — 8pm", sub: "By appointment Sun" },
];

function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <PageBanner
        title="Begin Your Journey"
        subtitle="Schedule a private consultation, visit the atelier, or send a note."
        image={hero2}
        crumb="Contact"
      />

      {/* Info cards */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {INFO.map((c, i) => (
              <motion.div
                key={c.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass-gold p-7 rounded-sm text-center hover:shadow-gold-lg transition-all hover:-translate-y-2 duration-500 group"
              >
                <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 4, repeat: Infinity, delay: i * 0.3 }} className="mx-auto w-14 h-14 grid place-items-center rounded-full bg-gradient-gold-soft border border-primary/30 mb-5 group-hover:bg-gradient-gold transition-all">
                  <c.icon className="h-6 w-6 text-primary group-hover:text-charcoal" />
                </motion.div>
                <p className="text-[10px] tracking-[0.3em] uppercase text-primary mb-2">{c.label}</p>
                <p className="font-display text-lg mb-1">{c.value}</p>
                <p className="text-xs text-muted-foreground">{c.sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Form + Map */}
      <section className="py-16">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-gold rounded-sm p-8 md:p-12 relative overflow-hidden"
          >
            <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full" style={{ background: "var(--gradient-radial-gold)" }} />
            <SectionHeading
              eyebrow="Send a Note"
              align="left"
              title={<>Let's Begin <span className="text-gradient-gold">A Project</span></>}
            />

            {sent ? (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="relative text-center py-12">
                <CheckCircle2 className="h-16 w-16 text-primary mx-auto mb-4" />
                <h3 className="font-display text-2xl mb-2">Message Sent</h3>
                <p className="text-muted-foreground">Our atelier will be in touch within 24 hours.</p>
              </motion.div>
            ) : (
              <form
                onSubmit={(e) => { e.preventDefault(); setSent(true); }}
                className="relative space-y-5"
              >
                {[
                  { label: "Full Name", type: "text", name: "name" },
                  { label: "Email Address", type: "email", name: "email" },
                  { label: "Phone Number", type: "tel", name: "phone" },
                  { label: "Subject", type: "text", name: "subject" },
                ].map((f) => (
                  <FloatingInput key={f.name} {...f} />
                ))}
                <FloatingInput label="Message" name="message" textarea />
                <GoldButton type="submit">Send Message <Send className="h-4 w-4" /></GoldButton>
              </form>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative h-full min-h-[500px] glass-gold rounded-sm p-2 shadow-luxury overflow-hidden group">
              <iframe
                title="Map"
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3524.541780720932!2d72.6293649!3d23.1769207!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395c2b006fb4f41f%3A0x3f73be8bd848095c!2sSuyash%20Solitaire!5e1!3m2!1sen!2sin!4v1778823091261!5m2!1sen!2sin"
                className="w-full h-full rounded-sm filter contrast-110 grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000"
                style={{ filter: "invert(1) hue-rotate(180deg) saturate(0.8) brightness(0.9)", minHeight: 500 }}
                loading="lazy"
              />
            </div>
            <div className="absolute -inset-3 -z-10 bg-gradient-gold opacity-20 blur-3xl" />
          </motion.div>
        </div>
      </section>
    </>
  );
}

function FloatingInput({
  label, type = "text", name, textarea,
}: { label: string; type?: string; name: string; textarea?: boolean }) {
  const [val, setVal] = useState("");
  const float = val.length > 0;
  const base = "peer w-full bg-transparent border-b border-primary/30 focus:border-primary outline-none py-3 text-foreground placeholder-transparent transition-colors duration-500";
  return (
    <div className="relative">
      {textarea ? (
        <textarea
          name={name}
          rows={4}
          required
          placeholder={label}
          value={val}
          onChange={(e) => setVal(e.target.value)}
          className={base + " resize-none"}
        />
      ) : (
        <input
          type={type}
          name={name}
          required
          placeholder={label}
          value={val}
          onChange={(e) => setVal(e.target.value)}
          className={base}
        />
      )}
      <label
        className={`absolute left-0 transition-all duration-300 pointer-events-none tracking-[0.2em] uppercase text-xs ${float ? "-top-2 text-primary" : "top-3 text-muted-foreground"
          } peer-focus:-top-2 peer-focus:text-primary`}
      >
        {label}
      </label>
    </div>
  );
}
