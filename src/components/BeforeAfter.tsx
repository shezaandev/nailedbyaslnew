import React, { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";

interface SingleSliderProps {
  beforeImg: string;
  afterImg: string;
  caption: string;
  tag: string;
  index: number;
}

function NailSlider({ beforeImg, afterImg, caption, tag, index }: SingleSliderProps) {
  const [percent, setPercent] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleUpdate = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    let x = clientX - rect.left;
    x = Math.max(0, Math.min(x, rect.width));
    const newPercent = (x / rect.width) * 100;
    setPercent(newPercent);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
    handleUpdate(e.clientX);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    handleUpdate(e.touches[0].clientX);
  };

  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      handleUpdate(e.clientX);
    };

    const handleGlobalMouseUp = () => {
      setIsDragging(false);
    };

    const handleGlobalTouchMove = (e: TouchEvent) => {
      if (!isDragging) return;
      handleUpdate(e.touches[0].clientX);
    };

    if (isDragging) {
      window.addEventListener("mousemove", handleGlobalMouseMove);
      window.addEventListener("mouseup", handleGlobalMouseUp);
      window.addEventListener("touchmove", handleGlobalTouchMove);
      window.addEventListener("touchend", handleGlobalMouseUp);
    }

    return () => {
      window.removeEventListener("mousemove", handleGlobalMouseMove);
      window.removeEventListener("mouseup", handleGlobalMouseUp);
      window.removeEventListener("touchmove", handleGlobalTouchMove);
      window.removeEventListener("touchend", handleGlobalMouseUp);
    };
  }, [isDragging]);

  const handleClick = (e: React.MouseEvent) => {
    handleUpdate(e.clientX);
  };

  // Stagger & float attributes per card position
  let initialStyle = {};
  let animationTarget = {};
  let hoverStyle = {};
  let baseCardClass = "relative bg-white p-5 rounded-[24px] shadow-[0_2px_4px_rgba(0,0,0,0.04),0_8px_16px_rgba(0,0,0,0.08),0_24px_48px_rgba(0,0,0,0.10),0_48px_80px_rgba(0,0,0,0.06)] hover:shadow-[0_4px_8px_rgba(0,0,0,0.06),0_16px_32px_rgba(0,0,0,0.10),0_40px_64px_rgba(0,0,0,0.12),0_64px_100px_rgba(0,0,0,0.08)] transition-shadow duration-400 text-left w-full max-w-[360px] mx-auto select-none";

  if (index === 0) {
    // Card 1 — slight -2deg rotation
    initialStyle = { opacity: 0, y: 40, rotate: -2 };
    animationTarget = { opacity: 1, y: 0, rotate: -2 };
    hoverStyle = { y: -8, scale: 1.01, rotate: -2 };
  } else if (index === 1) {
    // Card 2 — neutral, elevated centre
    initialStyle = { opacity: 0, y: 24, rotate: 0 };
    animationTarget = { opacity: 1, y: -16, rotate: 0 };
    hoverStyle = { y: -24, scale: 1.01, rotate: 0 };
    baseCardClass += " z-10 md:translate-y-[-16px]";
  } else {
    // Card 3 — slight +2deg rotation
    initialStyle = { opacity: 0, y: 40, rotate: 2 };
    animationTarget = { opacity: 1, y: 0, rotate: 2 };
    hoverStyle = { y: -8, scale: 1.01, rotate: 2 };
  }

  return (
    <motion.div
      initial={initialStyle}
      whileInView={animationTarget}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      whileHover={hoverStyle}
      className={baseCardClass}
    >
      {/* Slider Image Container Wrapper */}
      <div
        ref={containerRef}
        onClick={handleClick}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
        className="relative aspect-[3/4] w-full bg-[#1A1A1A] overflow-hidden rounded-[16px] cursor-grab active:cursor-grabbing select-none slider-wrapper"
      >
        {/* BEFORE IMAGE (Bottom base layer) */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${beforeImg})` }}
        />

        {/* AFTER IMAGE (Laid on top, width restricted by clipPath) */}
        <div
          className="absolute inset-0 bg-cover bg-center pointer-events-none"
          style={{
            backgroundImage: `url(${afterImg})`,
            clipPath: `inset(0 ${100 - percent}% 0 0)`
          }}
        />

        {/* Dynamic Drag Handle Vertical Line & Pill elements */}
        <div
          className="absolute top-0 bottom-0 z-20 pointer-events-none drag-handle"
          style={{ left: `${percent}%` }}
        >
          {/* Vertical white handle-line */}
          <div
            className="absolute top-0 bottom-0 w-[2px] bg-white/90 -translate-x-1/2 handle-line"
            style={{ boxShadow: "0 0 12px rgba(255,255,255,0.5)" }}
          />

          {/* Interactive circle handle button with arrows */}
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-white flex items-center justify-center gap-1 shadow-[0_4px_12px_rgba(0,0,0,0.20),0_0_0_2px_rgba(232,25,106,0.3)] transition-transform duration-200 select-none handle-circle">
            <svg
              className="w-3.5 h-3.5 text-[#E8196A]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={3}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            <svg
              className="w-3.5 h-3.5 text-[#E8196A]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={3}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>

        {/* Pill labels */}
        <span className="absolute top-3.5 left-3.5 z-10 font-dmsans text-[10px] font-semibold tracking-[0.14em] uppercase px-2.5 py-1.5 rounded-full bg-[#1A1A1A]/75 text-white backdrop-blur-[6px] select-none pointer-events-none slider-label label-before">
          BEFORE
        </span>
        <span className="absolute top-3.5 right-3.5 z-10 font-dmsans text-[10px] font-semibold tracking-[0.14em] uppercase px-2.5 py-1.5 rounded-full bg-[#E8196A]/90 text-white backdrop-blur-[6px] select-none pointer-events-none slider-label label-after">
          AFTER
        </span>
      </div>

      {/* Card Editorial Footer */}
      <div className="pt-4 pb-1 px-1 slider-card-footer">
        <h4 className="font-playfair font-bold italic text-[#1A1A1A] text-[15px] leading-tight mb-2 slider-caption">
          "{caption}"
        </h4>
        <div className="flex">
          <span className="inline-block font-dmsans text-[10px] font-bold tracking-[0.12em] uppercase text-[#E8196A] bg-[#FFE4EF] px-2.5 py-1 rounded-full slider-tag">
            {tag}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function BeforeAfter() {
  const sliders = [
    {
      before: "/images/before-1.jpg",
      after: "/images/after-1.jpg",
      caption: "Bare nails → BIAB Builder Gel",
      tag: "✦ BIAB"
    },
    {
      before: "/images/before-2.jpg",
      after: "/images/after-2.jpg",
      caption: "Grown-out set → Fresh re-balance infill",
      tag: "✦ RE-BALANCE"
    },
    {
      before: "/images/before-3.jpg",
      after: "/images/after-3.jpg",
      caption: "Natural nails → Long design set with art",
      tag: "✦ DESIGN SET"
    }
  ];

  return (
    <section id="before-after" className="py-24 bg-[#FDFAF7] text-center relative overflow-hidden grain-overlay sliders-section">
      {/* Soft pink ambient backdrop light behind card cluster */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-[#E8196A]/8 to-transparent blur-[80px] rounded-full pointer-events-none select-none z-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header Title */}
        <div className="text-center mb-20 md:mb-24">
          <span className="font-dmsans text-[11px] font-bold tracking-[0.25em] text-[#E8196A] uppercase block mb-3">
            ✦ THE ASL EFFECT
          </span>
          <h2
            className="font-playfair italic text-accent-dark tracking-tight leading-tight block font-medium"
            style={{ fontSize: "clamp(32px, 4.5vw, 56px)" }}
          >
            See the difference.
          </h2>
          <p className="font-dmsans text-text-muted text-base mt-2 max-w-xl mx-auto leading-relaxed">
            Drag the handle left and right to reveal the transformation.
          </p>
          <div className="w-16 h-[1.5px] bg-[#E8196A]/20 mx-auto mt-6" />
        </div>

        {/* 3 Slider Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-6 justify-center items-stretch mt-8 mb-16 pt-6">
          {sliders.map((s, index) => (
            <div key={index} className="w-full flex items-center justify-center">
              <NailSlider
                beforeImg={s.before}
                afterImg={s.after}
                caption={s.caption}
                tag={s.tag}
                index={index}
              />
            </div>
          ))}
        </div>

        {/* Footer info & Social action */}
        <div className="mt-16 text-center space-y-3">
          <p className="font-dmsans text-xs italic text-text-muted">
            Every photo is a real client. No filters, no edits — just ASL's work.
          </p>
          <a
            href="https://www.instagram.com/nailedbyasl_"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block font-bebas text-base uppercase tracking-widest text-[#E8196A] hover:text-[#1A1A1A] transition-colors duration-200"
          >
            See more on Instagram @nailedbyasl_ →
          </a>
        </div>
      </div>
    </section>
  );
}
