import { motion } from "framer-motion";
import { useState } from "react";
import { z } from "zod";
import { MapPin, Phone, Mail, Globe, ArrowRight } from "lucide-react";
import { toast } from "sonner";

const schema = z.object({
  name: z.string().trim().min(1, "Name required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  message: z.string().trim().min(1, "Message required").max(1000),
});

export const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const r = schema.safeParse(form);
    if (!r.success) {
      toast.error(r.error.issues[0].message);
      return;
    }
    setLoading(true);
    const subject = encodeURIComponent(`Enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
    window.location.href = `mailto:helloarikap@gmail.com?subject=${subject}&body=${body}`;
    setTimeout(() => {
      setLoading(false);
      toast.success("Opening your email client");
    }, 600);
  };

  return (
    <section id="contact" className="min-h-screen pt-32 pb-24 md:pt-40 md:pb-32 bg-navy-deep text-primary-foreground">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-10 bg-gold" />
              <span className="text-gold uppercase tracking-[0.3em] text-xs font-medium">Let's Work Together</span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-balance mb-8">
              Connect with <em className="text-gold italic font-normal">Arikap</em>
            </h2>
            <p className="text-primary-foreground/70 text-lg mb-12 leading-relaxed">
              Explore how we can support your organization with effective, secure and reliable
              solutions.
            </p>

            <ul className="space-y-6">
              <li className="flex gap-4">
                <MapPin className="w-5 h-5 text-gold flex-shrink-0 mt-1" />
                <span className="text-primary-foreground/80 leading-relaxed">
                  400-A, 4th Floor, 12 Ajit Singh House,<br />
                  Yusuf Sarai Commercial Complex,<br />
                  New Delhi - 110016<br />
                  <span className="text-primary-foreground/60 text-sm">Near Green Park Metro Station (Exit-2)</span>
                </span>
              </li>
              <li className="flex gap-4 items-center">
                <Phone className="w-5 h-5 text-gold flex-shrink-0" />
                <a href="tel:+918595294602" className="hover:text-gold transition-colors">+91 8595 294 602</a>
              </li>
              <li className="flex gap-4 items-center">
                <Mail className="w-5 h-5 text-gold flex-shrink-0" />
                <a href="mailto:helloarikap@gmail.com" className="hover:text-gold transition-colors">helloarikap@gmail.com</a>
              </li>
              <li className="flex gap-4 items-center">
                <Globe className="w-5 h-5 text-gold flex-shrink-0" />
                <a href="http://www.arikap.in" className="hover:text-gold transition-colors">www.arikap.in</a>
              </li>
            </ul>

            <div className="mt-10 overflow-hidden border border-primary-foreground/10">
              <iframe
                title="Arikap office location"
                src="https://www.google.com/maps?q=Yusuf+Sarai+Commercial+Complex,+New+Delhi&output=embed"
                width="100%"
                height="220"
                loading="lazy"
                className="grayscale opacity-80"
              />
            </div>
          </motion.div>

          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="bg-navy p-8 md:p-12 border border-primary-foreground/10 space-y-6"
          >
            <div>
              <label className="block text-xs uppercase tracking-widest text-gold mb-2">Name</label>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                maxLength={100}
                className="w-full bg-transparent border-b border-primary-foreground/30 py-3 text-primary-foreground placeholder:text-primary-foreground/40 focus:border-rust outline-none transition-colors"
                placeholder="Your full name"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest text-gold mb-2">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                maxLength={255}
                className="w-full bg-transparent border-b border-primary-foreground/30 py-3 text-primary-foreground placeholder:text-primary-foreground/40 focus:border-rust outline-none transition-colors"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest text-gold mb-2">Message</label>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={5}
                maxLength={1000}
                className="w-full bg-transparent border-b border-primary-foreground/30 py-3 text-primary-foreground placeholder:text-primary-foreground/40 focus:border-rust outline-none transition-colors resize-none"
                placeholder="How can we help you?"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="group inline-flex items-center gap-3 px-8 py-4 bg-gold text-navy-deep font-semibold uppercase tracking-wider text-sm hover:bg-gold-soft transition-smooth disabled:opacity-60"
            >
              {loading ? "Sending" : "Send Message"}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};