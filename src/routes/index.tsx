import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import { useEffect, useRef, useState } from "react";
import {
  Sparkles, Gem, Crown, Palette, Wrench, ShieldCheck, ArrowRight,
  Star, Quote, Scissors, Sun, Zap, MessageSquare, Layers, Phone, Award, Play,
} from "lucide-react";

import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";
import showroom from "@/assets/showroom.jpg";
import parallax from "@/assets/parallax.jpg";

// Videos
import video1 from "@/assets/video/1000008981.mp4";
import video2 from "@/assets/video/1000008982.mp4";
import video3 from "@/assets/video/1000008984.mp4";
import video4 from "@/assets/video/1000078372.mp4";


import Particles from "@/components/Particles";
import GoldButton from "@/components/GoldButton";
import SectionHeading from "@/components/SectionHeading";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Royal Curtain Hub — Luxury Curtains & Royal Interior Drapery" },
      { name: "description", content: "Discover bespoke royal curtains, designer blinds, premium fabrics and luxury interior decor crafted for distinguished homes." },
      { property: "og:title", content: "Royal Curtain Hub" },
      { property: "og:description", content: "A cinematic atelier of royal interior drapery." },
      { property: "og:image", content: hero1 },
    ],
  }),
  component: HomePage,
});

const SLIDES = [
  { img: hero1, eyebrow: "Curated Royal Drapery", title: "Where Curtains\nBecome Couture", text: "Bespoke fabrics, royal craftsmanship and cinematic interiors for the world's finest homes." },
  { img: hero2, eyebrow: "Modern Luxury Living", title: "Light, Tailored\nIn Pure Silk", text: "Hand-finished sheers, layered drapery and architectural detail — from atelier to home." },
  { img: hero3, eyebrow: "Royal Master Suites", title: "Sleep Beneath\nA Gilded Sky", text: "Heritage canopy, embroidered silks and palace-grade upholstery." },
];

const FEATURES = [
  { icon: Scissors, title: "Bespoke Custom Tailoring", text: "Whether you have extra-tall ceilings or tricky bay windows, we create curtains that fit down to the millimeter — no sagging, no uneven hems." },
  { icon: Sun, title: "Light & Privacy Control", text: "From 100% blackout curtains for deep sleep to delicate sheers that softly filter sunlight, we help you master natural light." },
  { icon: Gem, title: "Fabric Science & Selection", text: "We help you choose the right fabrics based on durability, texture, and sunlight resistance — ensuring every fabric looks elegant." },
  { icon: Zap, title: "Smart Home Integration", text: "Enjoy motorized curtain systems controllable via remote, mobile, or voice for modern luxury living." },
  { icon: MessageSquare, title: "Interior Styling Consultations", text: "Our experts help you select textures, colors, and patterns that match your decor perfectly." },
  { icon: Layers, title: "Beyond Just Curtains", text: "Complete window solutions — from designer fabrics and premium hardware to professional installation." },
];

const STATS = [
  { value: 1280, suffix: "+", label: "Happy Clients" },
  { value: 480, suffix: "+", label: "Premium Projects" },
  { value: 18, suffix: "", label: "Years Experience" },
  { value: 60, suffix: "+", label: "Product Collections" },
];

const TESTIMONIALS = [
  { name: "Kevin Martin", role: "Our Customer", text: "Our clients praise our royal curtains for their premium quality, elegant designs, and exceptional service." },
  { name: "Jessica Brown", role: "Our Customer", text: "Customers admire our royal curtains for their elegance, quality, and craftsmanship that add luxury to every space." },
  { name: "Mike Hardson", role: "Our Customer", text: "Through a unique combination of engineering, construction design disciplines and expertise, Concor delivers world class infrastructure solutions." },
];

function HomePage() {
  return (
    <>
      <HeroSlider />
      <FeaturedHighlights />
      <BrandIntro />

      <VideoShowcase />

      <MiddleCTA />
      
      <WhyUs />
      <Parallax />
      <Counters />
      <Testimonials />
      <CTA />
    </>
  );
}

function HeroSlider() {
  const ref = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const onMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setMouse({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 });
  };
  return (
    <section
      ref={ref}
      onMouseMove={onMove}
      className="relative h-screen min-h-[700px] w-full overflow-hidden"
    >
      <Swiper
        modules={[Autoplay, EffectFade, Pagination]}
        effect="fade"
        loop
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        className="absolute inset-0 h-full w-full"
      >
        {SLIDES.map((s, i) => (
          <SwiperSlide key={i}>
            <div className="relative h-full w-full">
              <motion.img
                key={i}
                src={s.img}
                alt=""
                initial={{ scale: 1.2 }}
                animate={{ scale: 1, x: mouse.x * -20, y: mouse.y * -10 }}
                transition={{ scale: { duration: 7, ease: "easeOut" }, x: { duration: 1 }, y: { duration: 1 } }}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0" style={{ background: "var(--gradient-hero-overlay)" }} />
              <div
                className="absolute inset-0 opacity-60 mix-blend-overlay animate-spotlight"
                style={{
                  background: `radial-gradient(circle at ${50 + mouse.x * 30}% ${50 + mouse.y * 30}%, var(--gold) 0%, transparent 50%)`,
                }}
              />
              <div className="relative h-full container mx-auto px-6 flex flex-col justify-center max-w-5xl">
                <motion.div
                  key={`eb-${i}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex items-center gap-3 text-xs tracking-[0.5em] uppercase text-primary mb-6"
                >
                  <span className="h-px w-12 bg-primary" />
                  {s.eyebrow}
                </motion.div>
                <motion.h1
                  key={`t-${i}`}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.9 }}
                  className="font-display text-5xl md:text-7xl lg:text-8xl font-semibold leading-[0.95] whitespace-pre-line"
                >
                  <span className="shimmer-text">{s.title}</span>
                </motion.h1>
                <motion.p
                  key={`p-${i}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 }}
                  className="mt-6 max-w-xl text-foreground/80 text-base md:text-lg font-body"
                >
                  {s.text}
                </motion.p>
                <motion.div
                  key={`b-${i}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 }}
                  className="mt-10 flex flex-wrap gap-4"
                >
                  <GoldButton href="/products">
                    Browse Products <ArrowRight className="h-4 w-4" />
                  </GoldButton>
                  <GoldButton href="/inquiry" variant="outline">Book a Consultation</GoldButton>
                </motion.div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <Particles count={20} />

      <motion.div
        className="absolute -left-32 top-1/3 w-72 h-72 rounded-full pointer-events-none"
        style={{ background: "var(--gradient-radial-gold)", filter: "blur(40px)" }}
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute -right-40 bottom-10 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "var(--gradient-radial-gold)", filter: "blur(60px)", opacity: 0.6 }}
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-xs tracking-[0.5em] uppercase text-primary/80"
      >
        Scroll
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="mx-auto mt-2 h-8 w-px bg-gradient-to-b from-primary to-transparent"
        />
      </motion.div>
    </section>
  );
}

function FeaturedHighlights() {
  const items = [
    { icon: Sparkles, title: "Premium Fabric Selection", text: "Carefully sourced high-quality fabrics designed for elegance and durability." },
    { icon: Palette, title: "Complete Customization", text: "Tailored designs, sizes, and finishes crafted exactly to match your style." },
    { icon: Award, title: "Expert Craftsmanship", text: "Skilled artisans ensuring precision stitching and superior finishing." },
  ];
  return (
    <section className="py-20 relative z-10 -mt-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">
          {items.map((it, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass p-8 rounded-sm text-center border-t-2 border-primary shadow-luxury"
            >
              <it.icon className="h-10 w-10 text-primary mx-auto mb-6" />
              <h3 className="font-display text-xl mb-4 text-gradient-gold">{it.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{it.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BrandIntro() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <motion.div
            animate={{ y: [0, -16, 0] }}
            transition={{ duration: 7, repeat: Infinity }}
            className="relative rounded-sm overflow-hidden glass-gold p-2 shadow-luxury"
          >
            <img src={showroom} alt="Showroom" className="w-full h-[600px] object-cover rounded-sm" loading="lazy" />
          </motion.div>
          <div className="absolute -inset-4 -z-10 bg-gradient-gold opacity-30 blur-3xl rounded-full" />
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="absolute -bottom-8 -right-8 glass-gold rounded-sm p-6 max-w-[220px] animate-gold-glow"
          >
            <p className="font-display text-4xl text-gradient-gold">18+</p>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mt-1">Years of Royal Heritage</p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <SectionHeading
            eyebrow="About Royal Curtain Hub"
            align="left"
            title={<>Luxury In <span className="text-gradient-gold">Every Fold</span></>}
            subtitle="At Royal Curtain Hub, we believe that window styling is not just décor — it is an expression of elegance, comfort, and personality."
          />
          <div className="space-y-4 text-muted-foreground font-body leading-relaxed mb-8 text-lg">
            <p>
              With over 18 years of expertise in premium curtains and blinds, we have earned a reputation for delivering exceptional quality, refined aesthetics, and dependable service. 
            </p>
            <p>
              From modern apartments to luxury villas, corporate offices to hospitality projects — our solutions are designed to elevate every space with a strong focus on customer satisfaction and quality.
            </p>
          </div>
          <ul className="grid sm:grid-cols-2 gap-4 mb-10">
            {[
              "Premium Fabric Selection",
              "Complete Customization",
              "Expert Craftsmanship",
              "Timely Delivery",
              "After-Sales Support",
              "Trusted Quality",
            ].map((t, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3 font-body text-sm"
              >
                <div className="h-2 w-2 rounded-full bg-primary" />
                <span className="text-foreground/85">{t}</span>
              </motion.li>
            ))}
          </ul>
          <GoldButton href="/about">Discover Our Story <ArrowRight className="h-4 w-4" /></GoldButton>
        </motion.div>
      </div>
    </section>
  );
}

function VideoShowcase() {
  const vids = [
    { src: video1, label: "Royal Draping" },
    { src: video2, label: "Bespoke Fabrics" },
    { src: video3, label: "Precision Stitching" },
    { src: video4, label: "Final Installation" },
  ];

  return (
    <section className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <SectionHeading
          eyebrow="Cinematic Showcase"
          title={<>Experience The <span className="text-gradient-gold">Art Of Drapery</span></>}
          subtitle="Watch our master artisans bring luxury to life through precision, passion, and premium fabrics."
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {vids.map((v, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative group rounded-sm overflow-hidden shadow-luxury border border-primary/20 bg-charcoal aspect-[9/16]"
            >
              <video 
                autoPlay 
                muted 
                loop 
                playsInline
                className="w-full h-full object-cover"
              >
                <source src={v.src} type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />
              <div className="absolute bottom-6 left-6 right-6 text-center">
                 <div className="w-10 h-10 rounded-full bg-gradient-gold flex items-center justify-center mx-auto mb-3 transform group-hover:scale-110 transition-transform">
                    <Play className="h-4 w-4 text-charcoal fill-charcoal ml-0.5" />
                 </div>
                 <p className="text-[10px] tracking-[0.3em] uppercase text-primary font-bold">{v.label}</p>
              </div>
              <div className="absolute inset-0 border border-primary/0 group-hover:border-primary/40 transition-colors pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MiddleCTA() {
  return (
    <section className="py-24 bg-primary/5 border-y border-primary/10">
      <div className="container mx-auto px-6 text-center">
        <h2 className="font-display text-3xl md:text-5xl mb-8">Looking for Premium <span className="text-gradient-gold">Curtains & Blinds?</span></h2>
        <div className="flex flex-wrap justify-center items-center gap-8">
          <div className="flex items-center gap-4 group">
            <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center group-hover:scale-110 transition-transform">
               <Phone className="h-6 w-6 text-charcoal" />
            </div>
            <div className="text-left">
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Call Us Today</p>
              <p className="text-xl font-bold">+91 96386 49895</p>
            </div>
          </div>
          <div className="h-12 w-px bg-primary/20 hidden md:block" />
          <GoldButton href="/contact">Contact With Us</GoldButton>
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section className="relative py-32">
      <div className="container mx-auto px-6">
        <SectionHeading
          eyebrow="Our Areas of Expertise"
          title={<>The <span className="text-gradient-gold">Royal Difference</span></>}
          subtitle="We believe every space deserves a personalized touch. Our expertise lies in crafting customized curtain and blind solutions that reflect your style."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="group glass rounded-sm p-8 hover:shadow-gold transition-all duration-700 hover:-translate-y-2 relative overflow-hidden"
            >
              <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full opacity-0 group-hover:opacity-30 transition-opacity duration-700"
                style={{ background: "var(--gradient-radial-gold)" }} />
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: i * 0.3 }}
                className="w-14 h-14 rounded-sm grid place-items-center bg-gradient-gold-soft border border-primary/30 mb-6"
              >
                <f.icon className="h-6 w-6 text-primary" />
              </motion.div>
              <h3 className="font-display text-xl mb-3">{f.title}</h3>
              <p className="text-muted-foreground font-body text-sm leading-relaxed">{f.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Parallax() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  return (
    <section ref={ref} className="relative h-[80vh] min-h-[500px] my-20 overflow-hidden">
      <motion.img src={parallax} alt="" style={{ y }} className="absolute inset-0 w-[110%] h-[130%] object-cover" loading="lazy" />
      <div className="absolute inset-0 bg-background/60" />
      <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, transparent 40%, oklch(0.78 0.14 78 / 0.25) 100%)" }} />
      <Particles count={12} />
      <div className="relative h-full container mx-auto px-6 flex flex-col items-center justify-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs tracking-[0.5em] uppercase text-primary mb-5"
        >
          Cinematic Interiors
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-display text-4xl md:text-6xl lg:text-7xl max-w-4xl shimmer-text"
        >
          Every Window Tells A Royal Story
        </motion.h2>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-10"
        >
          <GoldButton href="/gallery">View The Gallery</GoldButton>
        </motion.div>
      </div>
    </section>
  );
}

function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const [v, setV] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        const start = performance.now();
        const dur = 2000;
        const step = (now: number) => {
          const p = Math.min((now - start) / dur, 1);
          setV(Math.floor(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        obs.disconnect();
      }
    }, { threshold: 0.4 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [to]);
  return <span ref={ref}>{v.toLocaleString()}{suffix}</span>;
}

function Counters() {
  return (
    <section className="relative py-24">
      <div
        className="absolute inset-x-0 inset-y-12 -z-10 opacity-50"
        style={{ background: "radial-gradient(ellipse at center, var(--gold) 0%, transparent 60%)", filter: "blur(80px)" }}
      />
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-gold rounded-sm p-8 text-center hover:shadow-gold transition-all duration-700"
            >
              <p className="font-display text-5xl md:text-6xl text-gradient-gold mb-3">
                <CountUp to={s.value} suffix={s.suffix} />
              </p>
              <p className="text-xs tracking-[0.25em] uppercase text-muted-foreground">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="container mx-auto px-6">
        <SectionHeading
          eyebrow="Testimonials"
          title={<>Voices Of <span className="text-gradient-gold">Our Clients</span></>}
        />
        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 5000 }}
          loop
          pagination={{ clickable: true }}
          spaceBetween={32}
          breakpoints={{ 768: { slidesPerView: 2 }, 1100: { slidesPerView: 3 } }}
          className="!pb-16"
        >
          {TESTIMONIALS.map((t, i) => (
            <SwiperSlide key={i}>
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 6 + (i % 3), repeat: Infinity }}
                className="glass-gold rounded-sm p-8 h-full hover:shadow-gold-lg transition-shadow"
              >
                <Quote className="h-10 w-10 text-primary/60 mb-4" />
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="font-body text-foreground/85 leading-relaxed mb-6">"{t.text}"</p>
                <div className="border-t border-primary/20 pt-4">
                  <p className="font-display text-lg">{t.name}</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mt-1">{t.role}</p>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="relative py-28">
      <div className="container mx-auto px-6">
        <div className="relative overflow-hidden rounded-sm">
          <div className="absolute inset-0 bg-gradient-gold" />
          <div
            className="absolute inset-0 opacity-30 mix-blend-overlay animate-spotlight"
            style={{ background: "radial-gradient(circle at 50% 50%, white 0%, transparent 50%)" }}
          />
          <Particles count={14} />
          <div className="relative px-8 md:px-16 py-20 md:py-24 text-center text-charcoal">
            <p className="text-xs tracking-[0.5em] uppercase mb-5">Begin Your Journey</p>
            <h2 className="font-display text-4xl md:text-6xl font-semibold max-w-3xl mx-auto leading-tight">
              Let Us Drape Your World In Royalty
            </h2>
            <p className="mt-6 max-w-xl mx-auto font-body text-charcoal/80 text-lg">
              Royal Curtain Hub offers complete curtain and window styling solutions for homes, offices, and commercial spaces. From fabric selection and measurement to stitching and installation, we deliver a smooth and premium experience.
            </p>
            <div className="mt-10 flex flex-wrap gap-4 justify-center">
              <Link
                to="/inquiry"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-charcoal text-primary text-xs tracking-[0.2em] uppercase rounded-sm hover:bg-background transition-colors"
              >
                Get a Quote <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-7 py-3.5 border-2 border-charcoal text-charcoal text-xs tracking-[0.2em] uppercase rounded-sm hover:bg-charcoal hover:text-primary transition-all"
              >
                Browse Products
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
