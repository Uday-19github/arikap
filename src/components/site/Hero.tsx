import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import hero from "@/assets/hero.jpg";

export const Hero = () => {
  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={hero}
          alt="Indian government building at dusk"
          width={1920}
          height={1280}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute inset-0 bg-navy-deep/40" />
      </div>

      <div className="container relative z-10 pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          <div className="flex items-center gap-3 mb-8">
            <span className="h-px w-12 bg-gold" />
            <span className="text-gold uppercase tracking-widest text-xs font-bold">
              Built on trust, driven by honesty, defined by quality.
            </span>
          </div>

          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-primary-foreground leading-[1.05] text-balance">
            Transforming <em className="text-gold not-italic font-normal italic">ideas</em> into impactful solutions
          </h1>

          <p className="mt-8 text-lg md:text-xl text-primary-foreground/75 max-w-2xl leading-relaxed">
            Arikap Solutions delivers technology, policy and consulting services to support
            governments, organizations and leaders in achieving efficient and scalable outcomes.
          </p>

          <div className="mt-12 flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 px-8 py-4 bg-gold text-navy-deep font-semibold uppercase tracking-wider text-sm hover:bg-gold-soft transition-smooth"
            >
              Contact Us
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-3 px-8 py-4 border border-primary-foreground/30 text-primary-foreground font-semibold uppercase tracking-wider text-sm hover:bg-primary-foreground/10 transition-smooth"
            >
              Get Started
            </Link>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-8 right-8 hidden lg:block text-primary-foreground/60 text-xs uppercase tracking-[0.3em]"
      >
        New Delhi, established 2024
      </motion.div>
    </section>
  );
};