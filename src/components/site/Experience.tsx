import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";

const steps = [
  { n: "01", t: "Understand", d: "Requirements and stakeholders" },
  { n: "02", t: "Design", d: "Structured & scalable solutions" },
  { n: "03", t: "Execute", d: "Continuous improvement & support" },
];

export const Experience = () => (
  <section id="experience" className="min-h-screen pt-32 pb-24 md:pt-40 md:pb-32 bg-secondary">
    <div className="container">
      <SectionHeading eyebrow="Experience" title={<>Built on <em className="text-gold italic font-normal">proven execution</em></>} />

      <div className="max-w-3xl mt-8 space-y-4 text-lg text-muted-foreground leading-relaxed">
        <p>Arikap Solutions is built on real-world experience gained through previous ventures and professional engagements of its leadership.</p>
        <p>The promoters have worked across political, social and organizational domains, gaining practical exposure in execution, stakeholder management and strategic advisory work.</p>
        <p>This foundation enables the company to combine ground-level understanding with structured solution design.</p>
      </div>

      {/* Approach */}
      <div className="grid md:grid-cols-3 gap-8 mt-16">
        {steps.map((s, i) => (
          <motion.div
            key={s.n}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            className="border-t border-border pt-6"
          >
            <div className="font-display text-rust text-sm tracking-widest mb-3">{s.n}</div>
            <h4 className="font-display text-2xl mb-2">{s.t}</h4>
            <p className="text-muted-foreground">{s.d}</p>
          </motion.div>
        ))}
      </div>

      {/* Gallery */}
      <div className="grid md:grid-cols-3 gap-4 mt-20">
        {[g1, g2, g3].map((src, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.1 }}
            className={`overflow-hidden group ${i === 1 ? "md:translate-y-8" : ""}`}
          >
            <img
              src={src}
              alt={`Engagement ${i + 1}`}
              loading="lazy"
              width={900}
              height={700}
              className="w-full h-72 md:h-80 object-cover group-hover:scale-105 transition-smooth"
            />
          </motion.div>
        ))}
      </div>

      <p className="mt-12 text-sm text-muted-foreground italic max-w-3xl">
        Note: Some engagements were executed through previous ventures led by the promoters.
      </p>
    </div>
  </section>
);