import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, ArrowRight, RefreshCw, Sparkles } from "lucide-react";

interface StyleFinderProps {
  onBookService: (serviceName: string) => void;
}

export default function StyleFinder({ onBookService }: StyleFinderProps) {
  const [step, setStep] = useState(1); // 1, 2, 3, 4 (Result)
  const [vibe, setVibe] = useState("");
  const [length, setLength] = useState("");
  const [occasion, setOccasion] = useState("");

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const resetAll = () => {
    setVibe("");
    setLength("");
    setOccasion("");
    setStep(1);
  };

  // Get combination key
  const combinationKey = `${vibe}-${length}-${occasion}`;

  // Recommendations matrix
  const recommendations: Record<string, { service: string; price: string; duration: string }> = {
    // vibe: minimal
    "minimal-short-regular":    { service: "BIAB Plain",           price: "£35", duration: "1.5 hours" },
    "minimal-short-occasion":   { service: "Short French Tips",     price: "£40", duration: "1.5 hours" },
    "minimal-short-infill":     { service: "BIAB Infill",          price: "£35", duration: "1.5 hours" },
    "minimal-short-firsttime":  { service: "BIAB Plain",           price: "£35", duration: "1.5 hours" },
    "minimal-medium-regular":   { service: "BIAB Plain",           price: "£35", duration: "1.5 hours" },
    "minimal-medium-occasion":  { service: "Medium French Tips",    price: "£45", duration: "2 hours" },
    "minimal-medium-infill":    { service: "BIAB Infill",          price: "£35", duration: "1.5 hours" },
    "minimal-medium-firsttime": { service: "BIAB Plain",           price: "£35", duration: "1.5 hours" },
    "minimal-long-regular":     { service: "Long French Tips",      price: "£50", duration: "2 hours" },
    "minimal-long-occasion":    { service: "Long French Tips",      price: "£50", duration: "2 hours" },
    "minimal-long-infill":      { service: "BIAB Re-balance",      price: "£45", duration: "2 hours" },
    "minimal-long-firsttime":   { service: "Long French Tips",      price: "£50", duration: "2 hours" },

    // vibe: designed
    "designed-short-regular":    { service: "Short Design Set",    price: "£45", duration: "1.5 hours" },
    "designed-short-occasion":   { service: "Short Design Set",    price: "£45", duration: "1.5 hours" },
    "designed-short-infill":     { service: "Infill Design",       price: "£45", duration: "2 hours" },
    "designed-short-firsttime":  { service: "Short Design Set",    price: "£45", duration: "1.5 hours" },
    "designed-medium-regular":   { service: "Medium Design Set",   price: "£50", duration: "2 hours" },
    "designed-medium-occasion":  { service: "Medium Design Set",   price: "£50", duration: "2 hours" },
    "designed-medium-infill":    { service: "Infill Design",       price: "£45", duration: "2 hours" },
    "designed-medium-firsttime": { service: "Medium Design Set",   price: "£50", duration: "2 hours" },
    "designed-long-regular":     { service: "Long Design Set",     price: "£55", duration: "2.5 hours" },
    "designed-long-occasion":    { service: "Long Design Set",     price: "£55", duration: "2.5 hours" },
    "designed-long-infill":      { service: "Re-balance Design Set", price: "£50", duration: "2.5 hours" },
    "designed-long-firsttime":   { service: "Long Design Set",     price: "£55", duration: "2.5 hours" },

    // vibe: feminine
    "feminine-short-regular":    { service: "BIAB French Tip",     price: "£40", duration: "2 hours" },
    "feminine-short-occasion":   { service: "Short French Tips",    price: "£40", duration: "1.5 hours" },
    "feminine-short-infill":     { service: "Infill French",       price: "£40", duration: "1.5 hours" },
    "feminine-short-firsttime":  { service: "BIAB French Tip",     price: "£40", duration: "2 hours" },
    "feminine-medium-regular":   { service: "Medium French Tips",   price: "£45", duration: "2 hours" },
    "feminine-medium-occasion":  { service: "Medium French Tips",   price: "£45", duration: "2 hours" },
    "feminine-medium-infill":    { service: "Infill French",       price: "£40", duration: "1.5 hours" },
    "feminine-medium-firsttime": { service: "Medium French Tips",   price: "£45", duration: "2 hours" },
    "feminine-long-regular":     { service: "Long French Tips",     price: "£50", duration: "2.5 hours" },
    "feminine-long-occasion":    { service: "Long French Tips",     price: "£50", duration: "2.5 hours" },
    "feminine-long-infill":      { service: "Infill French",       price: "£40", duration: "1.5 hours" },
    "feminine-long-firsttime":   { service: "Long French Tips",     price: "£50", duration: "2.5 hours" },
  };

  // Safe fetch recommendations
  let result = recommendations[combinationKey];

  // If vibe is surprise (which handles with matching surprise prefix) or any other fallback
  if (vibe === "surprise") {
    result = { service: "Pinterest Recreation Set", price: "£75", duration: "3 hours" };
  }

  // Final fallback if undefined
  if (!result) {
    result = { service: "BIAB Plain", price: "£35", duration: "2 hours" };
  }

  // Match why text explanation
  const getWhyText = () => {
    if (vibe === "surprise") {
      return "You've got great taste in nail techs. ASL will take it from here and craft a custom dream surprise set. 💅";
    }
    if (occasion === "firsttime") {
      return "Perfect for first-timers — this service is gentle on your natural nails and gives beautiful results.";
    }
    if (vibe === "minimal" && length === "short") {
      return "Clean, low-maintenance and effortlessly elegant — BIAB is perfect for natural nail lovers.";
    }
    if (vibe === "designed" && length === "long") {
      return "Go big or go home. A long design set lets ASL create something truly show-stopping.";
    }
    if (vibe === "designed") {
      return "Express yourself with gorgeous, outstanding nail art that turns heads.";
    }
    if (vibe === "feminine") {
      return "Elegant, classic designs designed to elevate your everyday confidence.";
    }
    return "Tailored specifically for your structural goals for gorgeous, long-lasting nails.";
  };

  return (
    <section id="style-finder" className="py-24 bg-[#F5EEE8] relative overflow-hidden text-left">
      {/* Decorative stars */}
      <div className="absolute top-12 left-8 md:left-24 text-accent-pink/15 text-3xl font-serif">✦</div>
      <div className="absolute bottom-12 right-8 md:right-24 text-accent-pink/15 text-4xl font-serif">+</div>
      <div className="absolute top-1/2 right-[10%] text-accent-pink/10 text-6xl font-serif">✦</div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title Header */}
        <div className="text-center mb-16">
          <span className="font-dmsans text-[11px] font-bold tracking-[0.25em] text-[#E8196A] uppercase block mb-3">
            ✦ STYLE FINDER
          </span>
          <h2 className="font-playfair italic text-accent-dark tracking-tight leading-tight block font-medium" style={{ fontSize: "clamp(32px, 4.5vw, 56px)" }}>
            Not sure what to book? Let's figure it out.
          </h2>
          <p className="font-dmsans text-text-muted text-base mt-2 max-w-xl mx-auto leading-relaxed">
            Answer 3 quick questions and we'll match you to your perfect service perfectly.
          </p>
        </div>

        {/* Center alignment of the card */}
        <div className="max-w-[720px] mx-auto">
          <div className="bg-white p-6 sm:p-10 shadow-[0_8px_40px_rgba(0,0,0,0.07)] border border-[#EDE8E3] sharp-edges relative">
            
            {/* PROGRESS HEADER */}
            <div className="border-b border-[#EDE8E3] pb-6 mb-6">
              <div className="flex justify-between items-center mb-2 font-dmsans text-[11px] font-bold text-text-muted tracking-widest uppercase">
                <span>{step === 4 ? "COMPLETE ✨" : `Question ${step} of 3`}</span>
                <span>{step === 1 ? "33%" : step === 2 ? "66%" : step === 3 ? "100%" : "Match Found!"}</span>
              </div>
              <div className="w-full bg-[#EDE8E3] h-[3px] overflow-hidden">
                <motion.div 
                  initial={{ width: "33%" }}
                  animate={{ 
                    width: step === 1 ? "33%" : step === 2 ? "66%" : step === 3 ? "100%" : "100%" 
                  }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="bg-[#E8196A] h-full"
                />
              </div>
            </div>

            {/* QUIZ STEP PANEL TRANSITIONS */}
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="quiz-q1"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-6"
                >
                  <div className="text-left">
                    <span className="font-dmsans text-[10px] text-[#E8196A] tracking-wider uppercase font-bold block mb-1">
                      QUESTION 1
                    </span>
                    <h3 className="font-playfair text-xl sm:text-2xl font-bold text-accent-dark">
                      What kind of look are you going for?
                    </h3>
                  </div>

                  {/* Vibe 2x2 Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { 
                        id: "minimal", 
                        emoji: "🤍", 
                        label: "Clean & Minimal", 
                        desc: "Solid colours, barely-there nails, quiet luxury" 
                      },
                      { 
                        id: "designed", 
                        emoji: "🎨", 
                        label: "Bold & Designed", 
                        desc: "Art, patterns, standout sets that get noticed" 
                      },
                      { 
                        id: "feminine", 
                        emoji: "🌸", 
                        label: "Soft & Feminine", 
                        desc: "French tips, florals, classic elegance" 
                      },
                      { 
                        id: "surprise", 
                        emoji: "💅", 
                        label: "Whatever She Recommends", 
                        desc: "Surprise me — I trust ASL's judgment" 
                      },
                    ].map((opt) => {
                      const isSelected = vibe === opt.id;
                      return (
                        <button
                          key={opt.id}
                          onClick={() => setVibe(opt.id)}
                          className={`p-5 text-left border transition-all duration-300 relative select-none cursor-crosshair flex flex-col items-start gap-2 ${
                            isSelected 
                              ? "border-[#E8196A] bg-[#FFF5F8] shadow-sm" 
                              : "border-[#EDE8E3] bg-white hover:border-[#E8196A] hover:-translate-y-0.5"
                          }`}
                        >
                          {isSelected && (
                            <span className="absolute top-4 right-4 text-[#E8196A] bg-[#FFE4EF] rounded-full p-1 text-xs">
                              <Check size={12} className="stroke-[3]" />
                            </span>
                          )}
                          <div className="text-4xl mb-1">{opt.emoji}</div>
                          <span className="font-playfair text-base font-bold text-accent-dark block">
                            {opt.label}
                          </span>
                          <span className="font-dmsans text-[12px] text-text-muted leading-relaxed block">
                            {opt.desc}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Actions row */}
                  <div className="pt-6 border-t border-[#EDE8E3] flex justify-end">
                    <button
                      disabled={!vibe}
                      onClick={handleNext}
                      className={`font-dmsans text-xs font-bold uppercase tracking-widest px-8 py-3.5 sharp-edges flex items-center gap-2 ${
                        vibe 
                          ? "bg-[#E8196A] text-white hover:bg-[#C0144F]" 
                          : "bg-gray-200 text-gray-400 cursor-not-allowed"
                      }`}
                    >
                      <span>NEXT →</span>
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="quiz-q2"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-6"
                >
                  <div className="text-left">
                    <span className="font-dmsans text-[10px] text-[#E8196A] tracking-wider uppercase font-bold block mb-1">
                      QUESTION 2
                    </span>
                    <h3 className="font-playfair text-xl sm:text-2xl font-bold text-accent-dark">
                      What length are you working with?
                    </h3>
                  </div>

                  {/* Length 3 Column Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                      {
                        id: "short",
                        emoji: "🤏",
                        label: "Short",
                        desc: "Natural length, under 1 magnet"
                      },
                      {
                        id: "medium",
                        emoji: "💅",
                        label: "Medium",
                        desc: "A little length, under 3 magnets"
                      },
                      {
                        id: "long",
                        emoji: "👑",
                        label: "Long",
                        desc: "Full drama, 6 magnets+"
                      }
                    ].map((opt) => {
                      const isSelected = length === opt.id;
                      return (
                        <button
                          key={opt.id}
                          onClick={() => setLength(opt.id)}
                          className={`p-5 text-left border transition-all duration-300 relative select-none cursor-crosshair flex flex-col items-start gap-2 ${
                            isSelected 
                              ? "border-[#E8196A] bg-[#FFF5F8]" 
                              : "border-[#EDE8E3] bg-white hover:border-[#E8196A] hover:-translate-y-0.5"
                          }`}
                        >
                          {isSelected && (
                            <span className="absolute top-4 right-4 text-[#E8196A] bg-[#FFE4EF] rounded-full p-1 text-xs">
                              <Check size={12} className="stroke-[3]" />
                            </span>
                          )}
                          <div className="text-4xl mb-1">{opt.emoji}</div>
                          <span className="font-playfair text-[15px] font-bold text-accent-dark block">
                            {opt.label}
                          </span>
                          <span className="font-dmsans text-[11px] text-text-muted leading-tight block">
                            {opt.desc}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Actions row */}
                  <div className="pt-6 border-t border-[#EDE8E3] flex justify-between items-center">
                    <button
                      onClick={handleBack}
                      className="font-dmsans text-xs font-bold uppercase tracking-widest text-text-muted hover:text-[#E8196A]"
                    >
                      ← BACK
                    </button>
                    <button
                      disabled={!length}
                      onClick={handleNext}
                      className={`font-dmsans text-xs font-bold uppercase tracking-widest px-8 py-3.5 sharp-edges flex items-center gap-2 ${
                        length 
                          ? "bg-[#E8196A] text-white hover:bg-[#C0144F]" 
                          : "bg-gray-200 text-gray-400 cursor-not-allowed"
                      }`}
                    >
                      <span>NEXT →</span>
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="quiz-q3"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-6"
                >
                  <div className="text-left">
                    <span className="font-dmsans text-[10px] text-[#E8196A] tracking-wider uppercase font-bold block mb-1">
                      QUESTION 3
                    </span>
                    <h3 className="font-playfair text-xl sm:text-2xl font-bold text-accent-dark">
                      What are you getting them done for?
                    </h3>
                  </div>

                  {/* Occasion stacked/grid Options */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      {
                        id: "regular",
                        emoji: "📅",
                        label: "Just my regular set",
                        desc: "Monthly maintenance, keep it consistent"
                      },
                      {
                        id: "occasion",
                        emoji: "🎉",
                        label: "Special occasion",
                        desc: "Event, birthday, holiday, date night"
                      },
                      {
                        id: "infill",
                        emoji: "🔄",
                        label: "Infill / Maintenance",
                        desc: "My set needs a top-up or re-balance"
                      },
                      {
                        id: "firsttime",
                        emoji: "🆕",
                        label: "First time ever",
                        desc: "Never had acrylics/BIAB before"
                      }
                    ].map((opt) => {
                      const isSelected = occasion === opt.id;
                      return (
                        <button
                          key={opt.id}
                          onClick={() => setOccasion(opt.id)}
                          className={`p-5 text-left border transition-all duration-300 relative select-none cursor-crosshair flex flex-col items-start gap-2 ${
                            isSelected 
                              ? "border-[#E8196A] bg-[#FFF5F8]" 
                              : "border-[#EDE8E3] bg-white hover:border-[#E8196A] hover:-translate-y-0.5"
                          }`}
                        >
                          {isSelected && (
                            <span className="absolute top-4 right-4 text-[#E8196A] bg-[#FFE4EF] rounded-full p-1 text-xs">
                              <Check size={12} className="stroke-[3]" />
                            </span>
                          )}
                          <div className="text-4xl mb-1">{opt.emoji}</div>
                          <span className="font-playfair text-[15px] font-bold text-accent-dark block">
                            {opt.label}
                          </span>
                          <span className="font-dmsans text-[11px] text-text-muted leading-tight block">
                            {opt.desc}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Actions row */}
                  <div className="pt-6 border-t border-[#EDE8E3] flex justify-between items-center">
                    <button
                      onClick={handleBack}
                      className="font-dmsans text-xs font-bold uppercase tracking-widest text-text-muted hover:text-[#E8196A]"
                    >
                      ← BACK
                    </button>
                    <button
                      disabled={!occasion}
                      onClick={handleNext}
                      className={`font-dmsans text-xs font-bold uppercase tracking-widest px-8 py-3.5 sharp-edges flex items-center gap-2 ${
                        occasion 
                          ? "bg-[#E8196A] text-white hover:bg-[#C0144F]" 
                          : "bg-gray-200 text-gray-400 cursor-not-allowed"
                      }`}
                    >
                      <span>SEE RECOMMENDATION →</span>
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  key="quiz-result"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-6 text-center py-4"
                >
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#FFE4EF] text-[#E8196A] text-[10px] font-bold tracking-widest uppercase mb-2">
                    <Sparkles size={11} /> ✦ YOUR PERFECT MATCH ✦
                  </div>

                  <p className="font-dmsans text-xs text-text-muted tracking-wider uppercase font-medium">
                    ✓ We recommend booking...
                  </p>

                  <div className="bg-[#FFF5F8] border border-[#FFE4EF] p-6 sm:p-8 justify-center flex flex-col items-center max-w-md mx-auto sharp-edges">
                    <h4 className="font-playfair text-2xl sm:text-3xl font-black text-accent-dark tracking-tight leading-none">
                      {result?.service}
                    </h4>
                    <div className="font-bebas text-3xl text-[#E8196A] mt-2 tracking-wide block">
                      Starting from {result?.price}
                    </div>
                    <div className="font-dmsans text-xs text-text-muted tracking-wide mt-1">
                      ⏱ Duration: {result?.duration}
                    </div>
                    
                    <div className="h-[1px] w-12 bg-[#EDE8E3] my-4" />

                    <p className="font-dmsans text-xs sm:text-sm text-text-body leading-relaxed">
                      {getWhyText()}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-[#EDE8E3] flex flex-col sm:flex-row gap-4 items-center justify-center">
                    <button
                      onClick={() => onBookService(result?.service)}
                      className="w-full sm:w-auto bg-[#E8196A] text-white tracking-widest uppercase text-xs font-bold px-10 py-4 shadow-md hover:bg-[#C0144F] transition-all cursor-crosshair sharp-edges"
                    >
                      BOOK THIS SERVICE →
                    </button>
                    <button
                      onClick={resetAll}
                      className="w-full sm:w-auto flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest text-text-muted hover:text-[#E8196A] px-6 py-4"
                    >
                      <RefreshCw size={13} />
                      <span>Retake Quiz</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>

      </div>
    </section>
  );
}
