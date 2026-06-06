import { motion } from "motion/react";

export default function EmergencyBanner() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full bg-[#E8196A] text-white py-12 px-6 md:px-16 relative overflow-hidden grain-overlay"
    >
      {/* Subtle grain style overlay natively with inline styling */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-4 mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />

      {/* Decorative large faint lightning bolt watermark */}
      <div className="absolute right-[5%] md:right-[15%] top-1/2 -translate-y-1/2 text-white/5 text-[150px] md:text-[220px] font-bold select-none pointer-events-none">
        ⚡
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 relative z-10 text-center md:text-left">
        <div className="max-w-2xl">
          <span className="font-dmsans text-[10px] sm:text-xs font-bold tracking-[0.2em] text-white/80 uppercase block mb-2">
            ⚡ EMERGENCY & SAME-DAY BOOKINGS
          </span>
          <h2 className="font-bebas text-4xl sm:text-5xl md:text-6xl text-white tracking-wider leading-none mb-3">
            NEED YOUR NAILS DONE TODAY?
          </h2>
          <p className="font-dmsans text-sm sm:text-base text-white/90 leading-relaxed">
            Same-day and emergency slots are available. Drop ASL a DM on Instagram and she'll let you know what's open. Emergency appointments are an additional £15.
          </p>
        </div>

        <div className="w-full md:w-auto flex-shrink-0">
          <a
            href="https://www.instagram.com/nailedbyasl_"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block w-full md:w-auto text-center bg-white text-[#E8196A] font-bebas text-lg px-9 py-4 tracking-wider uppercase hover:bg-[#1A1A1A] hover:text-white transition-all duration-200 shadow-lg sharp-edges"
          >
            DM @NAILEDBYASL_ NOW →
          </a>
        </div>
      </div>
    </motion.section>
  );
}
