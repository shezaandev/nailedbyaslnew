import { motion } from "motion/react";
import { REVIEWS_DATA, IMAGES } from "../data";
import { Star, Instagram, Heart, ArrowUpRight } from "lucide-react";

export default function SocialBento() {
  return (
    <section
      id="gallery"
      className="relative py-24 bg-bg-primary overflow-hidden grain-overlay"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 w-full">
        
        {/* Header Block */}
        <div className="text-left mb-8">
          <span className="font-dmsans text-[11px] font-bold tracking-[0.2em] text-accent-pink uppercase block mb-3">
            03 / CLIENT LOVE & GALLERY
          </span>
          <h2 className="font-cormorant italic text-accent-dark tracking-tight font-medium" style={{ fontSize: "clamp(36px, 5vw, 64px)" }}>
            They said it better than we can.
          </h2>
          <div className="w-full h-[1px] bg-accent-pink/20 mt-6" />
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          
          {/* Card 1: Large Testimonial (Spans 2 columns on desktop) */}
          <div className="lg:col-span-2 bg-bg-secondary p-8 md:p-12 border border-border-warm text-left flex flex-col justify-between relative group shadow-[0_8px_40px_rgba(0,0,0,0.02)]">
            <span className="absolute right-8 top-6 font-serif text-[120px] text-accent-pink/10 leading-none select-none pointer-events-none">
              “
            </span>
            <div>
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} className="fill-accent-pink text-accent-pink" />
                ))}
              </div>
              <p className="font-cormorant italic text-[24px] md:text-[28px] text-accent-dark leading-snug mb-8 max-w-2xl">
                "Unbelievable precision work. I am absolutely obsessed with the result, my cuticles have literally never looked this clean. Def returning for infills!"
              </p>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-accent-pink/10">
              <div>
                <h4 className="font-playfair font-bold text-accent-dark">Grace T.</h4>
                <p className="font-dmsans text-[11px] text-text-muted uppercase tracking-wider">Verified BIAB Client</p>
              </div>
              <span className="text-xs font-dmsans text-accent-pink font-semibold bg-accent-pink-soft px-3 py-1 rounded-full uppercase tracking-wider">
                ✓ Certified Client
              </span>
            </div>
          </div>

          {/* Card 2: Small Testimonial (1 column) */}
          <div className="bg-white p-8 border border-border-warm text-left flex flex-col justify-between shadow-[0_8px_40px_rgba(0,0,0,0.03)] hover:border-accent-pink/30 transition-all duration-300">
            <div>
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={13} className="fill-star-gold text-star-gold" />
                ))}
              </div>
              <p className="font-dmsans text-[14px] leading-relaxed text-text-body mb-6">
                "ASL made me feel so incredibly comfortable throughout the session. Real cozy studio environment and great chats. Would recommend to absolutely everyone."
              </p>
            </div>
            <div className="pt-4 border-t border-border-warm">
              <h4 className="font-playfair font-bold text-accent-dark">Maya R.</h4>
              <p className="font-dmsans text-[10px] text-text-muted uppercase tracking-wider">Verified French Tip</p>
            </div>
          </div>

          {/* Card 3: Social Stat Card - Dark theme accent */}
          <div className="bg-accent-dark text-white p-8 border border-border-warm flex flex-col justify-between text-left items-start shadow-[0_8px_40px_rgba(0,0,0,0.05)]">
            <Instagram size={24} className="text-accent-pink mb-4" />
            <div>
              <p className="font-bebas text-6xl text-accent-pink tracking-wider leading-none">1,300+</p>
              <h4 className="font-dmsans text-[11px] font-bold uppercase tracking-[0.2em] text-white/80 mt-2">
                Instagram Followers
              </h4>
              <p className="font-dmsans text-xs text-white/50 mt-1">@nailedbyasl_</p>
            </div>
            <a
              href="https://www.instagram.com/nailedbyasl_"
              target="_blank"
              rel="noopener noreferrer"
              className="font-dmsans text-[10px] tracking-widest uppercase font-bold text-accent-pink bg-white/5 hover:bg-white/15 px-4 py-2 border border-white/10 mt-6 transition-all self-stretch text-center cursor-crosshair flex items-center justify-center gap-1"
            >
              Follow @nailedbyasl_ <ArrowUpRight size={12} />
            </a>
          </div>

          {/* Card 4: Large Testimonial (Spans 2 columns on desktop) */}
          <div className="lg:col-span-2 bg-white p-8 md:p-12 border border-border-warm text-left flex flex-col justify-between relative shadow-[0_8px_40px_rgba(0,0,0,0.03)] hover:border-accent-pink/30 transition-all duration-300">
            <span className="absolute right-8 top-6 font-serif text-[120px] text-accent-pink/5 leading-none select-none pointer-events-none">
              “
            </span>
            <div>
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} className="fill-accent-pink text-accent-pink" />
                ))}
              </div>
              <p className="font-cormorant italic text-[24px] md:text-[28px] text-accent-dark leading-snug mb-8 max-w-2xl">
                "She understood exactly the high-end editorial vibe I wanted from my Pinterest moodboard and entirely nailed it. Precision lines that stay perfect."
              </p>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-border-warm">
              <div>
                <h4 className="font-playfair font-bold text-accent-dark">Chloe P.</h4>
                <p className="font-dmsans text-[11px] text-text-muted uppercase tracking-wider">Verified Custom Design Client</p>
              </div>
              <span className="text-xs font-dmsans text-text-muted uppercase tracking-wider">
                Bexley, DA8
              </span>
            </div>
          </div>

          {/* Card 5: Small Testimonial (1 column) */}
          <div className="bg-bg-secondary p-8 border border-border-warm text-left flex flex-col justify-between shadow-[0_8px_40px_rgba(0,0,0,0.02)]">
            <div>
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={13} className="fill-accent-pink text-accent-pink" />
                ))}
              </div>
              <p className="font-dmsans text-[14px] leading-relaxed text-text-body mb-6">
                "ASL works with absolute perfectionism. She's incredibly detailed, does not rush, and gives you actual magazine-quality shape and lines. Incredible!"
              </p>
            </div>
            <div className="pt-4 border-t border-border-warm">
              <h4 className="font-playfair font-bold text-accent-dark">Lauren S.</h4>
              <p className="font-dmsans text-[10px] text-text-muted uppercase tracking-wider">Verified Design Client</p>
            </div>
          </div>

          {/* Card 6: Small Review */}
          <div className="bg-white p-8 border border-border-warm text-left flex flex-col justify-between shadow-[0_8px_40px_rgba(0,0,0,0.03)] hover:border-accent-pink/30 transition-all duration-300">
            <div>
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={13} className="fill-star-gold text-star-gold" />
                ))}
              </div>
              <p className="font-dmsans text-[14px] leading-relaxed text-text-body mb-6">
                "I am super picky about my acrylic toe sets, and ASL is simply the best in SE London. Extremely neat prep work and beautiful long-lasting polish."
              </p>
            </div>
            <div className="pt-4 border-t border-border-warm">
              <h4 className="font-playfair font-bold text-accent-dark">Nesha B.</h4>
              <p className="font-dmsans text-[10px] text-text-muted uppercase tracking-wider">Verified Acrylic Toes Client</p>
            </div>
          </div>

          {/* Card 7: Follow CTA */}
          <div className="bg-accent-pink-soft p-8 border border-border-warm/40 text-left flex flex-col justify-between shadow-[0_8px_40px_rgba(0,0,0,0.02)] group">
            <Heart size={24} className="text-accent-pink mb-4" />
            <div>
              <h4 className="font-playfair text-xl font-bold text-accent-dark mb-1">Join the community.</h4>
              <p className="font-dmsans text-xs text-text-body leading-relaxed mb-4">
                We post custom client sets, daily slot drops, nail care guidelines, and exclusive in-studio videos.
              </p>
            </div>
            <p className="font-dmsans text-sm font-bold text-accent-pink tracking-wider uppercase flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              Follow on TikTok @nailedbyasl_ ➔
            </p>
          </div>

        </div>

        {/* Dynamic Editorial Pinterest-style Gallery */}
        <div className="mt-16 text-left">
          <span className="font-dmsans text-[10px] font-bold tracking-[0.25em] text-accent-pink uppercase block mb-3 text-center md:text-left">
            ASL PORTFOLIO / GALLERY
          </span>
          <h3 className="font-playfair text-2xl md:text-3xl text-accent-dark font-bold mb-8 text-center md:text-left">
            Save designs for your next appointment
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {IMAGES.gallery.map((url, index) => (
              <div
                key={index}
                className="group relative h-96 overflow-hidden border border-border-warm bg-slate-100 shadow-[0_10px_35px_rgba(0,0,0,0.03)] cursor-crosshair"
              >
                {/* Image */}
                <img
                  src={url}
                  alt={`Nailed by ASL studio set ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay details */}
                <div className="absolute inset-0 bg-gradient-to-t from-accent-dark/90 via-accent-dark/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-left">
                  <span className="font-dmsans text-[9px] uppercase tracking-widest text-accent-pink font-bold mb-1">
                    ASL Signature
                  </span>
                  <h5 className="font-playfair text-white text-lg font-bold">
                    {index === 0 && "Neutral Structured BIAB"}
                    {index === 1 && "Precision Hand-Painted Art"}
                    {index === 2 && "Prism Acrylic Overlay"}
                    {index === 3 && "Minimal Line-art Abstract"}
                  </h5>
                  <div className="flex justify-between items-center text-[11px] text-white/70 font-dmsans mt-2 pt-2 border-t border-white/10 uppercase tracking-wider">
                    <span>Erith, London SE</span>
                    <span className="text-accent-pink font-bold">★ Pins Approved</span>
                  </div>
                </div>

                {/* Pin button on top right */}
                <div className="absolute top-4 right-4 bg-white/95 text-accent-pink p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  <Star size={14} className="fill-accent-pink" />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
