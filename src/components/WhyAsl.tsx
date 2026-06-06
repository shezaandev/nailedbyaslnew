import { motion } from "motion/react";

export default function WhyAsl() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <section id="why-asl" className="py-24 bg-[#FDFAF7] text-left relative overflow-hidden grain-overlay">
      {/* Background Decorative Sparkles */}
      <div className="absolute top-[15%] left-[5%] text-[#E8196A] opacity-20 text-4xl font-serif">✦</div>
      <div className="absolute bottom-[20%] right-[5%] text-[#E8196A] opacity-15 text-3xl rotate-45 font-serif">+</div>

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="font-dmsans text-[11px] font-bold tracking-[0.25em] text-[#E8196A] uppercase block mb-3">
            ✦ WHY CHOOSE ASL
          </span>
          <h2 className="font-playfair italic text-accent-dark tracking-tight leading-none block font-medium" style={{ fontSize: "clamp(32px, 4.5vw, 56px)" }}>
            Not every nail tech is built the same.
          </h2>
          <p className="font-dmsans text-text-muted text-base mt-2 max-w-xl mx-auto leading-relaxed">
            Here's what you actually get when you book with ASL.
          </p>
        </div>

        {/* Asymmetric 2-column editorial grid + bottom row */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-6"
        >
          {/* Top Row: Asymmetric 2 Columns */}
          <div className="grid grid-cols-1 lg:grid-cols-10 gap-6">
            
            {/* Card 1: Large Feature Card (60% / 6 columns) */}
            <motion.div 
              variants={cardVariants}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="lg:col-span-6 bg-white p-8 md:p-10 border border-[#EDE8E3] relative shadow-[0_8px_40px_rgba(0,0,0,0.06)] sharp-edges overflow-hidden group flex flex-col justify-between"
            >
              <div>
                <span className="font-dmsans text-[10px] font-bold tracking-widest text-[#E8196A] uppercase block mb-4">
                  ONE CLIENT AT A TIME
                </span>
                <h3 className="font-playfair text-2xl md:text-3xl font-bold text-accent-dark tracking-tight leading-tight mb-4">
                  Your appointment. Her full attention.
                </h3>
                <p className="font-dmsans text-sm md:text-base text-text-body leading-relaxed max-w-xl">
                  ASL runs a private studio — no waiting room, no other clients. Every set gets her complete focus from start to finish. No rushing you out for the next booking.
                </p>
              </div>
              {/* Giant Watermark */}
              <div className="absolute -bottom-6 -right-2 font-bebas text-[110px] md:text-[140px] leading-none text-[#E8196A]/5 select-none pointer-events-none group-hover:text-[#E8196A]/8 transition-colors duration-300">
                01
              </div>
            </motion.div>

            {/* Right Column (40% / 4 columns): Stacked vertical 2 cards */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              
              {/* Card 2: Small Card (Precision First) */}
              <motion.div 
                variants={cardVariants}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="bg-white p-8 border border-[#EDE8E3] relative shadow-[0_8px_40px_rgba(0,0,0,0.06)] sharp-edges overflow-hidden group"
              >
                <span className="font-dmsans text-[10px] font-bold tracking-widest text-[#E8196A] uppercase block mb-2">
                  PRECISION FIRST
                </span>
                <h4 className="font-playfair text-xl font-bold text-accent-dark mb-2">
                  No shortcuts. Ever.
                </h4>
                <p className="font-dmsans text-xs md:text-sm text-text-body leading-relaxed">
                  Every nail is filed, shaped, and finished to the same standard — whether it's a £35 plain set or a £55 design. The details are non-negotiable.
                </p>
                <div className="absolute -bottom-6 -right-2 font-bebas text-[80px] leading-none text-[#E8196A]/5 select-none pointer-events-none group-hover:text-[#E8196A]/8 transition-colors duration-300">
                  02
                </div>
              </motion.div>

              {/* Card 3: Small Card (Real Results) */}
              <motion.div 
                variants={cardVariants}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="bg-white p-8 border border-[#EDE8E3] relative shadow-[0_8px_40px_rgba(0,0,0,0.06)] sharp-edges overflow-hidden group"
              >
                <span className="font-dmsans text-[10px] font-bold tracking-widest text-[#E8196A] uppercase block mb-2">
                  REAL RESULTS
                </span>
                <h4 className="font-playfair text-xl font-bold text-accent-dark mb-2">
                  What you see is what you get.
                </h4>
                <p className="font-dmsans text-xs md:text-sm text-text-body leading-relaxed">
                  Every photo on ASL's Instagram is a real client, real set, zero filters. No bait-and-switch. Book what you see.
                </p>
                <div className="absolute -bottom-6 -right-2 font-bebas text-[80px] leading-none text-[#E8196A]/5 select-none pointer-events-none group-hover:text-[#E8196A]/8 transition-colors duration-300">
                  03
                </div>
              </motion.div>

            </div>
          </div>

          {/* Bottom Row: 3 equal cards in a row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Card 4: Free Repair */}
            <motion.div 
              variants={cardVariants}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="bg-white p-8 border border-[#EDE8E3] relative shadow-[0_8px_40px_rgba(0,0,0,0.06)] sharp-edges overflow-hidden group"
            >
              <span className="font-dmsans text-[10px] font-bold tracking-widest text-[#E8196A] uppercase block mb-3">
                FREE REPAIR GUARANTEE
              </span>
              <h4 className="font-playfair text-xl font-bold text-accent-dark mb-2">
                She stands behind her work.
              </h4>
              <p className="font-dmsans text-xs md:text-sm text-text-body leading-relaxed">
                Chip or break within a week? ASL fixes it for free — no questions, no charge. That's confidence in her craft.
              </p>
              <div className="absolute -bottom-6 -right-2 font-bebas text-[80px] leading-none text-[#E8196A]/5 select-none pointer-events-none group-hover:text-[#E8196A]/8 transition-colors duration-300">
                04
              </div>
            </motion.div>

            {/* Card 5: Erith Local */}
            <motion.div 
              variants={cardVariants}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="bg-white p-8 border border-[#EDE8E3] relative shadow-[0_8px_40px_rgba(0,0,0,0.06)] sharp-edges overflow-hidden group"
            >
              <span className="font-dmsans text-[10px] font-bold tracking-widest text-[#E8196A] uppercase block mb-3">
                ERITH LOCAL
              </span>
              <h4 className="font-playfair text-xl font-bold text-accent-dark mb-2">
                Bexley's go-to nail tech.
              </h4>
              <p className="font-dmsans text-xs md:text-sm text-text-body leading-relaxed">
                Based in Erith, serving Bexley and SE London. 1,300+ Instagram followers built purely on word of mouth. No ads — just results.
              </p>
              <div className="absolute -bottom-6 -right-2 font-bebas text-[80px] leading-none text-[#E8196A]/5 select-none pointer-events-none group-hover:text-[#E8196A]/8 transition-colors duration-300">
                05
              </div>
            </motion.div>

            {/* Card 6: Special Stats Card (Dark Background) */}
            <motion.div 
              variants={cardVariants}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="bg-[#1A1A1A] p-8 relative shadow-[0_8px_40px_rgba(0,0,0,0.15)] sharp-edges overflow-hidden group text-white border border-[#1A1A1A]"
            >
              <span className="font-dmsans text-[10px] font-bold tracking-widest text-[#E8196A] uppercase block mb-6">
                THE NUMBERS
              </span>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="font-bebas text-4xl sm:text-5xl text-[#E8196A] tracking-tight leading-none">
                    1,300+
                  </div>
                  <div className="font-dmsans text-[9px] uppercase tracking-wider text-gray-400 font-bold leading-tight">
                    Instagram<br />Followers
                  </div>
                </div>

                <div className="h-[1px] bg-white/10" />

                <div className="flex items-center gap-4">
                  <div className="font-bebas text-4xl sm:text-5xl text-[#E8196A] tracking-tight leading-none">
                    281
                  </div>
                  <div className="font-dmsans text-[9px] uppercase tracking-wider text-gray-400 font-bold leading-tight">
                    Posts of<br />Real Work
                  </div>
                </div>

                <div className="h-[1px] bg-white/10" />

                <div className="flex items-center gap-4">
                  <div className="font-bebas text-4xl sm:text-5xl text-[#E8196A] tracking-tight leading-none">
                    5★
                  </div>
                  <div className="font-dmsans text-[9px] uppercase tracking-wider text-gray-400 font-bold leading-tight">
                    Average<br />Client Rating
                  </div>
                </div>
              </div>

              {/* Giant watermark */}
              <div className="absolute -bottom-6 -right-2 font-bebas text-[80px] leading-none text-white/5 select-none pointer-events-none">
                06
              </div>
            </motion.div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
