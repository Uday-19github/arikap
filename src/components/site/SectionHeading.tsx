import { motion } from "framer-motion";

interface Props {
  eyebrow: string;
  title: React.ReactNode;
  align?: "left" | "center";
}

export const SectionHeading = ({ eyebrow, title, align = "left" }: Props) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8 }}
    className={align === "center" ? "text-center mx-auto max-w-3xl" : "max-w-3xl"}
  >
    <div className={`flex items-center gap-3 mb-6 ${align === "center" ? "justify-center" : ""}`}>
      <span className="h-px w-10 bg-gold" />
      <span className="text-gold uppercase tracking-[0.3em] text-xs font-medium">{eyebrow}</span>
      <span className="h-px w-10 bg-gold" />
    </div>
    <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground leading-[1.1] text-balance">
      {title}
    </h2>
  </motion.div>
);