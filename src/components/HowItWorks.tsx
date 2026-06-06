import { motion } from "motion/react";

interface HowItWorksProps {
  onStartClick: () => void;
}

export default function HowItWorks({ onStartClick }: HowItWorksProps) {
  const steps = [
    {
      num: "01",
      label: "PICK YOUR SET",
      headline: "Find your perfect service",
      description: "Browse BIAB, design sets, french tips, toe sets and more. Use the Style Finder quiz if you're unsure.",
      icon: "💅"
    },
    {
      num: "02",
      label: "FIND YOUR SLOT",
      headline: "Choose when works for you",
      description: "ASL is available Tuesday to Saturday. Pick any open date from today onwards and select a slot.",
      icon: "📅"
    },
    {
      num: "03",
      label: "TELL ASL ABOUT YOU",
      headline: "Quick — takes 60 seconds",
      description: "Your name, number and email. Add any inspo pics or nail notes in the optional field so ASL can prep.",
      icon: "✍️"
    },
    {
      num: "04",
      label: "GET CONFIRMED",
      headline: "She'll be in touch shortly",
      description: "ASL will contact you directly to confirm your slot and send deposit details. Pay deposit and you're locked in.",
      icon: "✓"
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-[#FDFAF7] text-left relative overflow-hidden grain-overlay border-t border-[#EDE8E3]/60">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Title Block */}
        <div className="text-center mb-16">
          <span className="font-dmsans text-[11px] font-bold tracking-[0.25em] text-[#E8196A] uppercase block mb-3">
            ✦ THE PROCESS
          </span>
          <h2 className="font-playfair italic text-accent-dark tracking-tight leading-none block font-medium" style={{ fontSize: "clamp(32px, 4.5vw, 56px)" }}>
            Simple. Sorted. Stunning.
          </h2>
          <p className="font-dmsans text-text-muted text-base mt-2 max-w-xl mx-auto leading-relaxed">
            Four steps between you and the nails of your life.
          </p>
        </div>

        {/* Desktop Connected Steps Grid (4 columns) & Mobile Vertical stacked */}
        <div className="relative mb-16">
          {/* Desktop dashed connector tube line */}
          <div className="hidden lg:block absolute top-[28px] left-[12%] right-[12%] h-[1px] border-t border-dashed border-[#E8196A]/30 z-0" />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-8 relative z-10">
            {steps.map((st, i) => (
              <motion.div
                key={st.num}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: i * 0.15 }}
                className="flex flex-col items-center lg:items-start text-center lg:text-left group relative"
              >
                {/* Step circle with pulsing pulse-ring effect */}
                <div className="relative">
                  {/* Pulse Ring animated in background */}
                  <div className="absolute inset-x-[-12px] inset-y-[-12px] rounded-full border border-[#E8196A]/40 animate-ping opacity-25" style={{ animationDuration: "3s" }} />

                  <div className="w-14 h-14 bg-[#E8196A] text-white font-bebas text-2xl flex items-center justify-center relative z-10 select-none sharp-edges">
                    {st.num}
                  </div>
                </div>

                <div className="mt-6 flex flex-col items-center lg:items-start gap-1">
                  <span className="font-dmsans text-[10px] font-bold tracking-widest text-[#E8196A] uppercase block">
                    {st.label}
                  </span>
                  <h3 className="font-playfair text-lg font-black text-accent-dark tracking-tight leading-snug flex items-center gap-1.5 justify-center lg:justify-start">
                    <span>{st.headline}</span>
                    <span className="text-sm opacity-80">{st.icon}</span>
                  </h3>
                  <p className="font-dmsans text-xs sm:text-sm text-text-muted leading-relaxed mt-2 max-w-xs">
                    {st.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Side-by-side Info Chips */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto mb-12">
          <div className="p-5 bg-[#F5EEE8] border-l-4 border-[#E8196A] flex items-start gap-3 sharp-edges">
            <span className="text-lg">⏱</span>
            <p className="font-dmsans text-[13px] leading-relaxed text-text-body font-medium">
              Most sets take 1.5 – 2 hours. Plan your day accordingly.
            </p>
          </div>

          <div className="p-5 bg-[#F5EEE8] border-l-4 border-[#E8196A] flex items-start gap-3 sharp-edges">
            <span className="text-lg">💵</span>
            <p className="font-dmsans text-[13px] leading-relaxed text-text-body font-medium">
              Bring cash for your remaining balance — cards not accepted on the day.
            </p>
          </div>
        </div>

        {/* CTA Get Started Button */}
        <div className="text-center">
          <button
            onClick={onStartClick}
            className="bg-[#E8196A] text-white font-bebas text-lg px-12 py-5 tracking-widest uppercase hover:bg-[#1A1A1A] hover:text-white transition-all duration-300 shadow-md cursor-crosshair sharp-edges"
          >
            LET'S GET STARTED →
          </button>
        </div>

      </div>
    </section>
  );
}
