import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { Eye, Target } from "lucide-react";

export const About = () => (
  <section id="about" className="min-h-screen pt-32 pb-24 md:pt-40 md:pb-32 bg-background">
    <div className="container">
      <SectionHeading eyebrow="About" title={<>A multidisciplinary partner in <em className="text-gold italic font-normal">governance & technology</em></>} />

      <div className="grid lg:grid-cols-2 gap-16 mt-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-6 text-muted-foreground text-lg leading-relaxed"
        >
          <p>
            Arikap Solutions is a multidisciplinary organization operating across technology, governance, policy advisory and digital transformation domains.
          </p>
          <p>
            The company focuses on building practical, scalable and impact-driven solutions for government and private sector organizations. Our approach combines strategic thinking with real-world execution to ensure effective outcomes.
          </p>
          <p>
            We aim to bridge the gap between governance, technology and implementation by delivering structured, efficient and result-oriented systems.
          </p>
        </motion.div>

        <div className="grid gap-6">
          {[
            {
              icon: Eye,
              title: "Vision",
              text: "To become a trusted partner in digital transformation and governance innovation by delivering intelligent, secure and scalable solutions.",
            },
            {
              icon: Target,
              title: "Mission",
              text: "To design and implement innovative solutions that improve efficiency, transparency, communication systems and governance processes across organizations.",
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="bg-card p-8 border-l-2 border-gold hover:border-rust shadow-soft hover:shadow-elegant transition-smooth"
            >
              <item.icon className="w-8 h-8 text-gold mb-4" />
              <h3 className="font-display text-2xl mb-3">{item.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Core Values */}
      <div className="mt-32">
        <div className="flex items-center gap-3 mb-10">
          <span className="h-px w-10 bg-rust" />
          <h3 className="font-display text-3xl">Our Core Values</h3>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { t: "Integrity", d: "Uncompromising honesty in every advisory role." },
            { t: "Innovation", d: "Exploring modern frameworks for traditional challenges." },
            { t: "Excellence", d: "Delivering premium, scalable and secure solutions." },
            { t: "Impact", d: "Focused entirely on long-term societal success." }
          ].map((v, i) => (
            <motion.div
              key={v.t}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="border border-border p-8 hover:border-gold transition-colors"
            >
              <div className="text-gold font-display text-xl mb-3">0{i + 1}</div>
              <h4 className="font-display text-2xl mb-2">{v.t}</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">{v.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);