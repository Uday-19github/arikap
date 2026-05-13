import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import l1 from "@/assets/amir.png";
import l2 from "@/assets/Vishesh.png";

const leaders = [
  {
    img: l1,
    name: "Md Amir",
    alias: "Popularly known as Amir Jamal",
    role: "Founder",
    bio: "Md Amir, popularly known as Amir Jamal, is a political consultant and entrepreneur with experience in public policy, governance advisory and digital solutions. He has worked closely with multiple Members of Parliament and Members of Legislative Assembly, providing strategic advisory and execution support in political and governance-related initiatives. He has also been involved in delivering projects through previous ventures in digital communication, public engagement systems and technology-driven solutions.",
  },
  {
    img: l2,
    name: "Vishesh Bansal",
    alias: "Advocate, Delhi High Court",
    role: "Co-Founder",
    bio: "Vishesh Bansal is an Advocate at the Delhi High Court with expertise in legal advisory, regulatory frameworks and business structuring. He has advised multiple startups across fintech and law-tech sectors and contributed to their strategic and legal development. He has also served as an advisor and speaker in various professional and entrepreneurial groups, contributing insights on law, governance and innovation. As an angel investor, he has supported multiple emerging and future-focused startups contributing to technological and economic growth.",
  },
];

export const Leadership = () => (
  <section id="leadership" className="min-h-screen pt-32 pb-24 md:pt-40 md:pb-32 bg-background">
    <div className="container">
      <SectionHeading eyebrow="Leadership" title={<>The minds <em className="text-gold italic font-normal">behind Arikap</em></>} />

      <div className="grid md:grid-cols-2 gap-12 lg:gap-20 mt-20">
        {leaders.map((l, i) => (
          <motion.div
            key={l.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.15 }}
            className="group"
          >
            <div className="relative overflow-hidden mb-8 bg-navy-deep">
              <img
                src={l.img}
                alt={l.name}
                loading="lazy"
                width={800}
                height={1000}
                className="w-full h-[480px] md:h-[560px] object-cover group-hover:scale-105 transition-smooth"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-navy-deep to-transparent h-32" />
              <div className="absolute bottom-6 left-6 text-primary-foreground">
                <div className="text-gold uppercase tracking-widest text-xs font-semibold">{l.role}</div>
              </div>
            </div>
            <h3 className="font-display text-3xl md:text-4xl mb-1">{l.name}</h3>
            <p className="text-gold text-sm uppercase tracking-widest mb-5">{l.alias}</p>
            <p className="text-muted-foreground leading-relaxed">{l.bio}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);