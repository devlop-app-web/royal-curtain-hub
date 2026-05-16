import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import SectionHeading from "@/components/SectionHeading";
import GoldButton from "@/components/GoldButton";
import hero2 from "@/assets/hero-2.jpg";

export const Route = createFileRoute("/inquiry")({
  head: () => ({
    meta: [
      { title: "Inquiry — Royal Curtain Hub" },
      { name: "description", content: "Fill out the inquiry form for our stitching, repairing, or fabric services. We'll get back to you soon." },
    ],
  }),
  component: InquiryPage,
});

function InquiryPage() {
  const [sent, setSent] = useState(false);
  return (
    <main>
      <PageBanner
        title="Inquiry Form"
        subtitle="Please fill out the form below to inquire about our stitching, repairing, or fabric services. We’ll get back to you as soon as possible."
        image={hero2}
        crumb="Inquiry"
      />

      <section className="py-24">
        <div className="container mx-auto px-6 flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-gold rounded-sm p-8 md:p-12 relative overflow-hidden w-full max-w-2xl"
          >
            <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full" style={{ background: "var(--gradient-radial-gold)" }} />
            <SectionHeading
              eyebrow="Get a Quote"
              align="left"
              title={<>Submit An <span className="text-gradient-gold">Inquiry</span></>}
            />

            {sent ? (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="relative text-center py-12">
                <CheckCircle2 className="h-16 w-16 text-primary mx-auto mb-4" />
                <h3 className="font-display text-2xl mb-2">Inquiry Submitted</h3>
                <p className="text-muted-foreground">Thank you for reaching out. Our team will contact you shortly.</p>
              </motion.div>
            ) : (
              <form
                onSubmit={(e) => { e.preventDefault(); setSent(true); }}
                className="relative space-y-6"
              >
                <div className="grid md:grid-cols-2 gap-5">
                   <FloatingInput label="Full Name *" name="name" required />
                   <FloatingInput label="Email Address *" type="email" name="email" required />
                </div>
                <div className="grid md:grid-cols-2 gap-5">
                   <FloatingInput label="Phone Number" type="tel" name="phone" />
                   <div className="relative pt-3">
                     <select 
                       className="w-full bg-transparent border-b border-primary/30 focus:border-primary outline-none py-2 text-foreground transition-colors duration-500 appearance-none cursor-pointer"
                       defaultValue=""
                       required
                     >
                       <option value="" disabled className="bg-charcoal text-muted-foreground">Type of Service *</option>
                       <option value="stitching" className="bg-charcoal">Stitching</option>
                       <option value="repairing" className="bg-charcoal">Repairing</option>
                       <option value="fabric" className="bg-charcoal">Fabric</option>
                       <option value="installation" className="bg-charcoal">Installation</option>
                       <option value="consultation" className="bg-charcoal">Consultation</option>
                       <option value="other" className="bg-charcoal">Other</option>
                     </select>
                   </div>
                </div>
                
                <FloatingInput label="Location" name="location" />
                <FloatingInput label="Description of the Job" name="description" textarea />
                
                <div className="grid md:grid-cols-2 gap-5">
                   <div className="relative">
                     <label className="block text-[10px] tracking-[0.2em] uppercase text-primary mb-1">Preferred Service Date</label>
                     <input type="date" className="w-full bg-transparent border-b border-primary/30 focus:border-primary outline-none py-2 text-foreground transition-colors" />
                   </div>
                   <div className="relative">
                     <label className="block text-[10px] tracking-[0.2em] uppercase text-primary mb-1">Attach Image/File</label>
                     <input type="file" className="w-full text-[10px] text-muted-foreground file:mr-4 file:py-1 file:px-3 file:rounded-sm file:border-0 file:text-[10px] file:tracking-[0.1em] file:uppercase file:bg-primary file:text-charcoal hover:file:bg-gold-light transition-all cursor-pointer" />
                   </div>
                </div>

                <GoldButton type="submit">Submit Inquiry <Send className="h-4 w-4" /></GoldButton>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </main>
  );
}

function FloatingInput({
  label, type = "text", name, textarea, required
}: { label: string; type?: string; name: string; textarea?: boolean; required?: boolean }) {
  const [val, setVal] = useState("");
  const float = val.length > 0;
  const base = "peer w-full bg-transparent border-b border-primary/30 focus:border-primary outline-none py-3 text-foreground placeholder-transparent transition-colors duration-500";
  return (
    <div className="relative">
      {textarea ? (
        <textarea
          name={name}
          rows={3}
          required={required}
          placeholder={label}
          value={val}
          onChange={(e) => setVal(e.target.value)}
          className={base + " resize-none"}
        />
      ) : (
        <input
          type={type}
          name={name}
          required={required}
          placeholder={label}
          value={val}
          onChange={(e) => setVal(e.target.value)}
          className={base}
        />
      )}
      <label
        className={`absolute left-0 transition-all duration-300 pointer-events-none tracking-[0.2em] uppercase text-xs ${
          float ? "-top-2 text-primary" : "top-3 text-muted-foreground"
        } peer-focus:-top-2 peer-focus:text-primary`}
      >
        {label}
      </label>
    </div>
  );
}
