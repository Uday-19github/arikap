import { motion } from "framer-motion";
import { Cpu, Landmark, Megaphone, ShieldCheck } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const services = [
  {
    icon: Cpu,
    title: "Digital Transformation",
    text: "Helping organizations adopt modern technologies to improve efficiency, communication and service delivery.",
    num: "01",
  },
  {
    icon: Landmark,
    title: "Public Policy & Governance Advisory",
    text: "Insights, research and strategic support for policy development and implementation.",
    num: "02",
  },
  {
    icon: Megaphone,
    title: "Political Consulting & Strategic Communication",
    text: "Strategic advisory, campaign support and communication planning for political stakeholders.",
    num: "03",
  },
  {
    icon: ShieldCheck,
    title: "Software Development & Cybersecurity",
    text: "Customized digital platforms, applications and secure systems with strong focus on data protection.",
    num: "04",
  },
];

export const Services = () => (
  <section id="services" className="min-h-screen pt-32 pb-24 md:pt-40 md:pb-32 bg-navy-deep text-primary-foreground relative overflow-hidden">
    <div className="absolute inset-0 opacity-[0.04]" style={{
      backgroundImage: 'radial-gradient(circle at 1px 1px, hsl(var(--gold)) 1px, transparent 0)',
      backgroundSize: '40px 40px'
    }} />
    <div className="container relative">
      <div className="text-primary-foreground">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="h-px w-10 bg-gold" />
            <span className="text-gold uppercase tracking-[0.3em] text-xs font-medium">Our Services</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.1] text-balance">
            Four pillars, <em className="text-gold italic font-normal">one purpose</em>
          </h2>
        </motion.div>
      </div>

      <div className="grid md:grid-cols-2 gap-px mt-16 bg-primary-foreground/10">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="group bg-navy-deep p-10 hover:bg-navy transition-smooth relative border-t-2 border-transparent hover:border-rust"
          >
            <div className="flex items-start justify-between mb-8">
              <s.icon className="w-10 h-10 text-gold" />
              <span className="font-display text-5xl text-primary-foreground/15 group-hover:text-rust/40 transition-smooth">
                {s.num}
              </span>
            </div>
            <h3 className="font-display text-2xl md:text-3xl mb-4">{s.title}</h3>
            <p className="text-primary-foreground/70 leading-relaxed">{s.text}</p>
          </motion.div>
        ))}
      </div>

      {/* Detailed Capabilities */}
      <div className="mt-32 border-t border-primary-foreground/10 pt-20">
        <div className="flex items-center gap-3 mb-12">
          <span className="h-px w-10 bg-rust" />
          <h3 className="font-display text-3xl md:text-4xl">Specialized Capabilities</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-10 gap-x-6">
          {[
            "E-Governance Architecture",
            "Election Campaign Management",
            "Policy Research & Drafting",
            "Stakeholder Communication",
            "Threat Intelligence & Pen-testing",
            "Custom Enterprise Software"
          ].map((cap, i) => (
            <motion.div
              key={cap}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex items-center gap-4 text-primary-foreground/80 hover:text-gold transition-colors"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-rust shrink-0" />
              <span className="text-lg md:text-xl font-medium">{cap}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);