import { useState } from "react";
import { SectionHeading } from "./SectionHeading";
import { UserCircle2, Image as ImageIcon, Plus, ChevronDown } from "lucide-react";

import g1 from "@/assets/gallery/image.png";
import g2 from "@/assets/gallery/image copy.png";
import g3 from "@/assets/gallery/image copy 2.png";
import g4 from "@/assets/gallery/image copy 3.png";
import g5 from "@/assets/gallery/image copy 4.png";
import g6 from "@/assets/gallery/image copy 5.png";
import g7 from "@/assets/gallery/image copy 6.png";
import g8 from "@/assets/gallery/image copy 7.png";
import g9 from "@/assets/gallery/image copy 8.png";
import g10 from "@/assets/gallery/image copy 9.png";
import g11 from "@/assets/gallery/image copy 10.png";
import g12 from "@/assets/gallery/image copy 11.png";
import g13 from "@/assets/gallery/image copy 12.png";
import g14 from "@/assets/gallery/image copy 13.png";
import g15 from "@/assets/gallery/image copy 14.png";
import g16 from "@/assets/gallery/image copy 15.png";
import g17 from "@/assets/gallery/image copy 16.png";
import g18 from "@/assets/gallery/image copy 17.png";
import g19 from "@/assets/gallery/image copy 18.png";
import g20 from "@/assets/gallery/image copy 19.png";

const gallery = [g1, g2, g3, g4, g5, g6, g7, g8, g9, g10, g11, g12, g13, g14, g15, g16, g17, g18, g19, g20];

import mafujaImg from "@/assets/mafuja.png";
import dilipImg from "@/assets/dilip.png";
import rsPatelImg from "@/assets/drrspatel.png";
import meshabulImg from "@/assets/meshabul.png";
import humayunImg from "@/assets/humayun.png";
import adilImg from "@/assets/adil.png";

const clients = [
  {
    name: "Dilip Ghosh",
    role: "Former State President, BJP West Bengal",
    bio: "He is the former State president of BJP West Bengal as well as he was the national vice president of BJP. He was the former MLA from Kharagpur Sadar and he was the member of parliament from Medinipur.",
    image: dilipImg,
  },
  {
    name: "Humayun Kabir",
    role: "MLA, Debra (West Bengal)",
    bio: "Humayun Kabir is the MLA from debra constituency West Bengal he has been the minister of state in West Bengal as well as he is now the chairman of AJUP party.",
    image: humayunImg,
  },
  {
    name: "Mafuja Khatun",
    role: "Former MLA (2001-2011)",
    bio: "Mafuja Khatun has been the MLA from West Bengal from 2001 to 2011 as well as she has been the vice president of Haj committee Government of India. She has also served as vice president of state BJP West Bengal.",
    image: mafujaImg,
  },
  {
    name: "Dr. RS Patel",
    role: "Renowned Doctor & Social Activist",
    bio: "Dr. RS Patel is a renowned doctor, social activist and national president of Sardar Sena.",
    image: rsPatelImg,
  },
  {
    name: "Adv. Adil Hasan",
    role: "Supreme Court Lawyer",
    bio: "He is the supreme court lawyer and national spokesperson AIMIM. He was the candidate of aimim from Balrampur constituency Bihar lost just by 389 votes.",
    image: adilImg,
  },
  {
    name: "Mesbahul Islam Khan",
    role: "Ex-Army & Politician",
    bio: "He is an ex Army and also he was the candidate of AIMIM from kandi constituency West Bengal.",
    image: meshabulImg,
  },
];

export const Clients = () => {
  const [showAll, setShowAll] = useState(false);
  const visibleImages = showAll ? gallery : gallery.slice(0, 4);

  return (
    <section id="clients" className="py-24 md:py-32 bg-background">
      <div className="container">
        <SectionHeading
          eyebrow="Clients & Associations"
          title={
            <>
              Clients & Engagements <em className="text-gold italic font-normal">(Across Ventures)</em>
            </>
          }
        />

        <div className="max-w-3xl mt-8 space-y-4 text-lg text-muted-foreground leading-relaxed">
          <p>
            The leadership team has been associated with various public representatives, professionals and organizations across different sectors through earlier ventures and professional networks.
          </p>
          <p>
            These engagements reflect strong experience in governance, communication and execution-based work.
          </p>
          <p className="text-rust italic font-medium">
            Note: These distinguished engagements were successfully executed by our founders through their previous venture, Arikap Consultant.
          </p>
        </div>

        {/* Memories Gallery */}
        <div className="mt-16 mb-20">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-rust" />
              <h3 className="font-display text-2xl">Memories & Engagements</h3>
            </div>
            {!showAll && gallery.length > 4 ? (
              <button 
                onClick={() => setShowAll(true)}
                className="flex items-center gap-2 text-rust font-bold uppercase tracking-widest text-xs hover:text-rust/80 transition-colors group"
              >
                Show All ({gallery.length})
                <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform" />
              </button>
            ) : showAll ? (
              <button 
                onClick={() => setShowAll(false)}
                className="flex items-center gap-2 text-muted-foreground font-bold uppercase tracking-widest text-xs hover:text-rust transition-colors group"
              >
                Show Less
                <ChevronDown className="w-4 h-4 rotate-180 transition-transform" />
              </button>
            ) : null}
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {visibleImages.map((img, i) => (
              <div 
                key={i} 
                className="aspect-square bg-muted border border-border overflow-hidden group shadow-sm hover:shadow-elegant transition-smooth"
              >
                <img 
                  src={img} 
                  alt={`Memory ${i + 1}`} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-smooth"
                />
              </div>
            ))}
          </div>

          {showAll && (
            <div className="mt-8 flex justify-center">
              <button 
                onClick={() => setShowAll(false)}
                className="flex items-center gap-2 text-muted-foreground font-bold uppercase tracking-widest text-xs hover:text-rust transition-colors"
              >
                Show Less
                <ChevronDown className="w-4 h-4 rotate-180" />
              </button>
            </div>
          )}
        </div>

        <div className="mt-16 marquee-mask overflow-hidden">
          <div className="flex gap-8 w-max animate-marquee hover:[animation-play-state:paused] py-4">
            {[...clients, ...clients].map((c, i) => (
              <article
                key={`${c.name}-${i}`}
                className="group relative bg-card border border-border border-t-4 border-t-rust p-8 sm:p-10 w-[380px] sm:w-[460px] shrink-0 shadow-soft hover:shadow-elegant transition-smooth"
              >
                <div className="flex items-center gap-6 mb-6">
                  <div className="w-32 h-32 shrink-0 rounded-full bg-rust/10 flex items-center justify-center text-rust border border-rust/20 group-hover:scale-105 transition-transform overflow-hidden">
                    {c.image ? (
                      <img 
                        src={c.image} 
                        alt={c.name} 
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                          (e.target as HTMLImageElement).parentElement?.classList.add('flex');
                        }}
                      />
                    ) : (
                      <UserCircle2 className="w-16 h-16" strokeWidth={1} />
                    )}
                  </div>
                  <div>
                    <h3 className="font-display text-2xl leading-tight">{c.name}</h3>
                    <p className="text-xs font-bold uppercase tracking-widest text-rust mt-2 leading-relaxed">{c.role}</p>
                  </div>
                </div>
                <p className="text-base text-muted-foreground leading-relaxed">{c.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};