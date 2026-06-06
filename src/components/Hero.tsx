import { motion } from "motion/react";
import { IMAGES } from "../data";
import { Heart, Star } from "lucide-react";

interface HeroProps {
  onBookClick: () => void;
  onServicesClick: () => void;
}

export default function Hero({ onBookClick, onServicesClick }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative min-h-screen pt-24 pb-16 flex items-center bg-bg-primary overflow-hidden grain-overlay"
    >
      {/* Decorative background '+'/'✦' sparkles */}
      <div className="absolute top-[20%] left-[10%] text-accent-pink/20 select-none pointer-events-none text-2xl font-serif">✦</div>
      <div className="absolute bottom-[15%] left-[45%] text-accent-pink/30 select-none pointer-events-none text-3xl font-serif">✦</div>
      <div className="absolute top-[15%] right-[15%] text-accent-pink/25 select-none pointer-events-none text-xl font-serif">+</div>
      <div className="absolute bottom-[30%] right-[5%] text-accent-pink/15 select-none pointer-events-none text-4xl font-serif">✦</div>

      <div className="max-w-[1200px] mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column (55% width) */}
        <div className="lg:col-span-7 flex flex-col items-start gap-8 z-10 text-left">
          
          {/* Tag Pill */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent-pink-soft text-accent-pink font-dmsans text-[11px] font-bold tracking-widest uppercase rounded-full border border-accent-pink/10"
          >
            <span>✦</span> ERITH'S NAIL TECH · BEXLEY · SE LONDON
          </motion.div>

          {/* Giant Editorial Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="font-cormorant italic text-accent-dark tracking-tight leading-[1.05]"
            style={{ fontSize: "clamp(52px, 7vw, 88px)" }}
          >
            Come in with <br />
            an idea. <br />
            Leave <br />
            absolutely <br />
            <span className="text-accent-pink relative not-italic">
              obsessed.
              <span className="absolute bottom-1 left-0 w-full h-[6px] bg-accent-pink/10 -rotate-1 rounded"></span>
            </span>
          </motion.h1>

          {/* Descriptor */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="font-dmsans text-text-body text-base md:text-lg leading-relaxed max-w-lg"
          >
            Solo nail tech serving Erith, Bexley, and SE London. Precision acrylics, BIAB builder gel, design sets, and bespoke toe sets — no rushing, no shortcuts, just beautiful nails.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-wrap items-center gap-4"
          >
            <button
              onClick={onBookClick}
              className="font-dmsans text-xs tracking-widest uppercase font-bold text-white bg-accent-pink px-8 py-4 border border-accent-pink hover:bg-opacity-90 active:translate-y-[1px] transition-all cursor-crosshair shadow-[0_4px_14px_rgba(232,25,106,0.2)]"
            >
              Book Your Slot ➔
            </button>
            <button
              onClick={onServicesClick}
              className="font-dmsans text-xs tracking-widest uppercase font-bold text-accent-dark bg-transparent px-8 py-4 border border-accent-dark hover:border-accent-pink hover:text-accent-pink active:translate-y-[1px] transition-all cursor-crosshair"
            >
              See Services
            </button>
          </motion.div>
        </div>

        {/* Right Column (45% width) - Asymmetric floating cluster */}
        <div className="lg:col-span-5 relative min-h-[520px] md:min-h-[580px] w-full mt-8 lg:mt-0">
          
          {/* Card 1: Stat Chip (Top-Left) */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="absolute top-4 left-0 md:-left-8 z-30 bg-white px-4 py-2.5 rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.06)] border border-border-warm flex items-center gap-3"
          >
            <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-ping" />
            <p className="font-dmsans text-xs font-semibold text-text-body">
              1,300+ Instagram <span className="text-accent-pink">@nailedbyasl_</span>
            </p>
          </motion.div>

          {/* Card 2: Polaroid "Best Seller" Chip (Top-Right, rotated -3deg) */}
          <motion.div
            initial={{ opacity: 0, y: 40, rotate: -8 }}
            animate={{ opacity: 1, y: 0, rotate: -3 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="absolute top-12 right-0 md:-right-4 z-40 bg-white p-3 shadow-[0_12px_40px_rgba(0,0,0,0.08)] border border-border-warm w-48 text-left"
          >
            <span className="inline-block py-0.5 px-2 bg-accent-pink-soft text-accent-pink font-dmsans text-[9px] font-bold tracking-widest rounded-full mb-2">
              ★ BEST SELLER
            </span>
            <div className="aspect-square bg-slate-100 overflow-hidden relative mb-2">
              <img
                src={IMAGES.heroSecond}
                alt="Long Design Set Manicure"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-accent-pink/5 mix-blend-multiply" />
            </div>
            <p className="font-playfair text-sm text-accent-dark font-bold">Long Design Set</p>
            <div className="flex justify-between items-baseline mt-1">
              <span className="font-dmsans text-[10px] text-text-muted uppercase tracking-wider">Starting At</span>
              <span className="font-bebas text-xl text-accent-pink">£55</span>
            </div>
          </motion.div>

          {/* Card 3: Main Image Card (Tall rounded rect, positioned centre-right) */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="absolute top-20 left-12 md:left-20 z-10 w-[240px] md:w-[280px] bg-white p-4 rounded-[20px] shadow-[0_20px_50px_rgba(0,0,0,0.09)] border border-border-warm text-left"
          >
            <div className="aspect-[3/4] rounded-xl overflow-hidden relative mb-3 bg-accent-dark">
              <img
                src={IMAGES.heroMain}
                alt="Signature BIAB Nail Art"
                className="w-full h-full object-cover object-center grayscale-[15%] brightness-95"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-accent-dark/80 via-transparent to-transparent" />
              
              {/* Bottom tag inside picture */}
              <div className="absolute bottom-3 left-4 right-4 text-white flex justify-between items-end">
                <div>
                  <span className="font-dmsans text-[9px] tracking-wider uppercase opacity-85">Premium overlay</span>
                  <p className="font-playfair font-bold text-sm">Signature BIAB</p>
                </div>
                <span className="font-bebas text-2xl text-accent-pink leading-none">From £35</span>
              </div>
            </div>
            <div className="flex justify-between items-center px-1">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} className="fill-star-gold text-star-gold" />
                ))}
              </div>
              <span className="font-dmsans text-[10px] text-text-muted">75+ reviews</span>
            </div>
          </motion.div>

          {/* Card 4: Floating Review Card (Bottom-Left, overlapping main card) */}
          <motion.div
            initial={{ opacity: 0, y: 40, x: -20 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="absolute bottom-2 left-0 md:-left-8 z-30 bg-accent-pink text-white p-4 max-w-[240px] md:max-w-[270px] rounded-2xl shadow-[0_12px_36px_rgba(232,25,106,0.25)] text-left"
          >
            <div className="flex items-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={11} className="fill-white text-white" />
              ))}
            </div>
            <p className="font-dmsans text-xs md:text-[13px] leading-relaxed italic mb-2 opacity-95">
              "Absolutely obsessed with my nails — see you for infills!"
            </p>
            <div className="border-t border-white/20 pt-1.5 flex justify-between items-center">
              <span className="font-dmsans text-[10px] font-semibold tracking-wider uppercase opacity-90">Verified Client</span>
              <Heart size={12} className="fill-white font-bold" />
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
