import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export const WhyArikap = () => (
  <section className="py-24 bg-card border-y border-border">
    <div className="container">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="h-px w-10 bg-rust" />
            <span className="text-rust uppercase tracking-widest text-xs font-bold">The Arikap Advantage</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl leading-tight mb-8">
            Where policy meets <em className="text-gold italic font-normal">innovation</em>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed mb-8">
            Arikap Solutions is uniquely positioned at the intersection of public policy, political strategies and modern digital transformation, going beyond software and strategy consulting to engineer holistic solutions that drive true institutional change.
          </p>
          <ul className="space-y-4">
            {[
              "Deep expertise in governance and political structures",
              "Advanced cybersecurity and enterprise software delivery",
              "Data-driven stakeholder communication",
              "Founded by experienced legal and political strategists"
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-4 text-foreground font-medium">
                <CheckCircle2 className="w-6 h-6 text-gold shrink-0 mt-0.5" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative bg-navy-deep p-10 md:p-14 overflow-hidden shadow-elegant"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-rust/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
          <h3 className="font-display text-2xl md:text-3xl text-gold mb-6 uppercase tracking-widest leading-tight">
            Built on trust, driven by honesty, defined by quality.
          </h3>
          <p className="text-primary-foreground/80 text-lg leading-relaxed italic border-l-2 border-rust pl-6 py-2">
            Our mission is to bridge the gap between governance, technology and implementation by delivering structured, efficient and result-oriented systems for both public and private sectors.
          </p>
        </motion.div>
      </div>
    </div>
  </section>
);
