import { useRef } from "react";
import { SERVICES_DATA } from "../data";
import { ArrowLeft, ArrowRight, Clock, HelpCircle } from "lucide-react";
import { motion } from "motion/react";

interface ServicesSectionProps {
  onBookItemClick: (catId: string) => void;
}

export default function ServicesSection({ onBookItemClick }: ServicesSectionProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 340;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth"
      });
    }
  };

  return (
    <section
      id="services"
      className="relative py-24 bg-bg-secondary overflow-hidden grain-overlay"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 w-full">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="text-left">
            <span className="font-dmsans text-[11px] font-bold tracking-[0.2em] text-accent-pink uppercase block mb-3">
              02 / WHAT I OFFER
            </span>
            <h2 className="font-cormorant italic text-accent-dark tracking-tight font-medium" style={{ fontSize: "clamp(36px, 5vw, 64px)" }}>
              Every set. Done right.
            </h2>
            <p className="font-dmsans text-text-body text-base mt-3 max-w-2xl leading-relaxed">
              Services for hands and toes — tailored specifically to your length, shape, and unique vision. 
              All rates represent structural starting points and may adjust with custom art complexity.
            </p>
          </div>

          {/* Nav buttons for slider */}
          <div className="flex gap-3 self-start md:self-end">
            <button
              onClick={() => scroll("left")}
              aria-label="Scroll left"
              className="p-3 border border-accent-pink/20 hover:border-accent-pink hover:bg-accent-pink/5 text-accent-pink transition-all bg-white cursor-crosshair rounded-none"
            >
              <ArrowLeft size={18} />
            </button>
            <button
              onClick={() => scroll("right")}
              aria-label="Scroll right"
              className="p-3 border border-accent-pink/20 hover:border-accent-pink hover:bg-accent-pink/5 text-accent-pink transition-all bg-white cursor-crosshair rounded-none"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Categories Strip */}
        <div
          ref={scrollContainerRef}
          className="flex overflow-x-auto no-scrollbar gap-6 pb-8 snap-x snap-mandatory scroll-smooth"
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          {SERVICES_DATA.map((cat, idx) => (
            <div
              key={cat.id}
              className="min-w-[290px] md:min-w-[340px] max-w-[350px] snap-start bg-white shadow-[0_8px_40px_rgba(0,0,0,0.04)] border border-border-warm flex flex-col justify-between group transition-all duration-300 transform hover:-translate-y-1 hover:shadow-[0_16px_50px_rgba(232,25,106,0.06)] relative overflow-hidden"
              style={{ flex: "0 0 auto" }}
            >
              {/* Category accent line sliding up on hover */}
              <div className="absolute bottom-0 left-0 w-full h-[3px] bg-accent-pink translate-y-[3px] group-hover:translate-y-0 transition-transform duration-300" />
              
              <div className="p-8 text-left">
                {/* Category Header */}
                <div className="flex justify-between items-center mb-4">
                  <span className="font-dmsans text-[10px] font-bold tracking-widest text-accent-pink uppercase">
                    {cat.tag}
                  </span>
                  <span className="text-text-muted font-mono text-xs">
                    0{idx + 1}
                  </span>
                </div>

                {/* Service Name */}
                <h3 className="font-playfair text-xl md:text-2xl text-accent-dark font-bold mb-1">
                  {cat.name}
                </h3>

                {/* Duration indicator */}
                <div className="flex items-center gap-1.5 text-text-muted font-dmsans text-xs uppercase tracking-wider mb-6">
                  <Clock size={12} className="text-accent-pink" />
                  <span>⏱ {cat.duration}</span>
                </div>

                {/* Pricing Area */}
                <div className="flex items-baseline gap-2 mb-6 border-b border-border-warm/60 pb-5">
                  <span className="font-dmsans text-[11px] text-text-muted uppercase tracking-widest">From</span>
                  <span className="font-bebas text-4xl text-accent-pink leading-none">
                    £{cat.startingPrice}
                  </span>
                </div>

                {/* Included Sub-services list */}
                <div className="space-y-2.5 mb-2">
                  <p className="font-dmsans text-[10px] font-bold text-accent-dark tracking-widest uppercase mb-3">
                    Includes Option Items:
                  </p>
                  {cat.subServices.slice(0, 5).map((sub) => (
                    <div key={sub.id} className="flex justify-between items-center text-xs text-text-body font-dmsans border-b border-border-warm/20 pb-1.5">
                      <span className="font-medium text-text-body/90 truncate mr-2">{sub.name}</span>
                      <span className="text-accent-pink font-semibold">£{sub.price}</span>
                    </div>
                  ))}
                  {cat.subServices.length > 5 && (
                    <p className="text-[11px] text-text-muted font-dmsans italic pt-1">
                      + {cat.subServices.length - 5} other options available
                    </p>
                  )}
                </div>
              </div>

              {/* Book now trigger */}
              <div className="p-6 bg-bg-primary/45 border-t border-border-warm/60 mt-auto flex justify-between items-center">
                <button
                  onClick={() => onBookItemClick(cat.id)}
                  className="font-dmsans text-[10px] tracking-widest uppercase font-bold text-accent-dark group-hover:text-accent-pink transition-colors cursor-crosshair text-left"
                >
                  Configure & Book ➔
                </button>
                <span className="text-text-muted text-[10px] font-medium tracking-wider uppercase">SE18 · Erith</span>
              </div>
            </div>
          ))}
        </div>

        {/* Footer info tag */}
        <div className="mt-12 text-center md:text-left border-t border-border-warm pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-dmsans text-[13px] text-text-body leading-relaxed flex items-center justify-center gap-2">
            <span className="text-accent-pink">✦</span> Same-day & emergency slots are available. DM{" "}
            <a
              href="https://www.instagram.com/nailedbyasl_"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-accent-pink text-accent-dark font-medium transition-colors cursor-crosshair"
            >
              @nailedbyasl_
            </a>{" "}
            directly.
          </p>
          <span className="bg-white/80 py-1.5 px-3 border border-border-warm font-dmsans text-[11px] text-accent-pink uppercase font-bold tracking-widest">
            ⚠️ Emergency slot fee applies (+£15)
          </span>
        </div>

      </div>
    </section>
  );
}
