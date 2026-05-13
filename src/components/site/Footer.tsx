import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import logoImg from "@/assets/logo.png";

export const Footer = () => (
  <footer className="bg-navy-deep border-t border-primary-foreground/10 text-primary-foreground/60 pt-16 pb-8">
    <div className="container">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <img src={logoImg} alt="Arikap Solutions" className="h-10 w-auto" />
            <span className="font-display text-lg text-primary-foreground">Arikap <span className="text-gold">Solutions</span></span>
          </div>
          <p className="text-gold text-xs font-semibold uppercase tracking-widest leading-relaxed">
            Built on trust, driven by honesty, defined by quality.
          </p>
          <p className="text-sm leading-relaxed">
            Transforming ideas into impactful solutions across technology, policy and consulting.
          </p>
        </div>

        <div>
          <h4 className="text-primary-foreground font-display text-lg mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-gold transition-colors">Home</Link></li>
            <li><Link to="/about" className="hover:text-gold transition-colors">About</Link></li>
            <li><Link to="/services" className="hover:text-gold transition-colors">Services</Link></li>
            <li><Link to="/experience" className="hover:text-gold transition-colors">Experience</Link></li>
            <li><Link to="/leadership" className="hover:text-gold transition-colors">Leadership</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-primary-foreground font-display text-lg mb-4">Contact Us</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              <span>400-A, 4th Floor, 12 Ajit Singh House,<br/>Yusuf Sarai Commercial Complex,<br/>New Delhi - 110016</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-gold shrink-0" />
              <a href="tel:+918595294602" className="hover:text-gold transition-colors">+91 8595 294 602</a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-gold shrink-0" />
              <a href="mailto:helloarikap@gmail.com" className="hover:text-gold transition-colors">helloarikap@gmail.com</a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-primary-foreground font-display text-lg mb-4">Follow Us</h4>
          <div className="flex gap-4">
            <a href="https://wa.me/918595294602" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-primary-foreground/5 flex items-center justify-center hover:bg-gold hover:text-navy-deep transition-smooth">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-primary-foreground/5 flex items-center justify-center hover:bg-gold hover:text-navy-deep transition-smooth">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-primary-foreground/5 flex items-center justify-center hover:bg-gold hover:text-navy-deep transition-smooth">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-primary-foreground/5 flex items-center justify-center hover:bg-gold hover:text-navy-deep transition-smooth">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-primary-foreground/10 text-xs">
        <p>© {new Date().getFullYear()} Arikap Solutions. All rights reserved.</p>
        <p className="italic max-w-md text-center md:text-right text-primary-foreground/40">
          Some experiences referenced are derived from previous ventures of the promoters.
        </p>
      </div>
    </div>
  </footer>
);