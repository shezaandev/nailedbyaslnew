import { Instagram, Smartphone, Sparkles, MapPin } from "lucide-react";

interface FooterProps {
  onBookClick: () => void;
}

export default function Footer({ onBookClick }: FooterProps) {
  return (
    <footer className="bg-accent-dark text-white pt-20 pb-10 border-t border-accent-pink/10 relative overflow-hidden text-left font-dmsans">
      {/* Decorative logo watermark in backdrop */}
      <div className="absolute right-0 bottom-0 text-[180px] font-bebas text-white/[0.02] select-none pointer-events-none tracking-widest leading-none">
        NAILED
      </div>

      <div className="max-w-[1200px] mx-auto px-6 md:px-12 w-full grid grid-cols-1 md:grid-cols-3 gap-12 mb-16 relative z-10">
        
        {/* Left Column */}
        <div className="space-y-4 text-left">
          <div className="flex items-center gap-3">
            <img 
              src="/images/logo.jpg" 
              alt="Nailed by ASL logo" 
              className="w-10 h-10 rounded-md object-cover border border-white/20 shrink-0"
              width="40"
              height="40"
            />
            <span className="font-dmsans uppercase text-white text-xs font-bold tracking-[0.25em] border-l border-white/20 pl-3 leading-none">
              NAILED BY ASL
            </span>
          </div>
          <p className="font-dmsans text-sm text-white/60 leading-relaxed max-w-xs">
            Solo nail tech rendering meticulous structures across Erith, Bexley, and wider SE London. 
            Precision, dedication, and luxury beauty without compromise.
          </p>
          <div className="flex gap-2 text-accent-pink text-[11px] font-bold tracking-widest uppercase items-center">
            <Sparkles size={13} /> <span>Est. London SE</span>
          </div>
        </div>

        {/* Centre Column */}
        <div className="space-y-4 text-left">
          <h4 className="font-playfair text-lg font-bold text-white tracking-wide border-b border-white/10 pb-2">
            The Studio Location & Hours
          </h4>
          <div className="space-y-2.5 text-sm text-white/70">
            <p className="flex items-center gap-2">
              <MapPin size={16} className="text-accent-pink flex-shrink-0" />
              <span>Erith, Bexley, SE London (DA8)</span>
            </p>
            <p className="pl-6 text-white/50 text-xs">
              Meticulous private residential studio space.
            </p>
            <p className="pl-6">
              <strong>Tuesday – Saturday:</strong> 10:00 AM – 6:00 PM <br />
              <span className="text-white/40 italic text-xs">Sunday & Monday closed.</span>
            </p>
            <p className="pl-6 pt-1.5">
              <a
                href="https://nailedbyasl.as.me"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-pink italic underline hover:text-opacity-80 transition-colors cursor-crosshair"
              >
                nailedbyasl.as.me original dashboard
              </a>
            </p>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-4 text-left">
          <h4 className="font-playfair text-lg font-bold text-white tracking-wide border-b border-white/10 pb-2">
            Socials & Channels
          </h4>
          <p className="text-sm text-white/70 leading-relaxed">
            Direct message on Instagram for same-day urgent openings and general design consultation.
          </p>
          <div className="space-y-3 pt-1">
            <a
              href="https://www.instagram.com/nailedbyasl_"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 text-sm text-white/80 hover:text-accent-pink transition-colors cursor-crosshair group width-fit"
            >
              <Instagram size={18} className="text-accent-pink group-hover:scale-110 transition-transform" />
              <span>Instagram ➔ <strong className="text-white font-medium">@nailedbyasl_</strong></span>
            </a>
            <a
              href="https://www.tiktok.com/@nailedbyasl_"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 text-sm text-white/80 hover:text-accent-pink transition-colors cursor-crosshair group width-fit"
            >
              <Smartphone size={18} className="text-accent-pink group-hover:scale-110 transition-transform" />
              <span>TikTok ➔ <strong className="text-white font-medium">nailedbyasl_</strong></span>
            </a>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 w-full pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/40 font-dmsans">
        <p>
          &copy; {new Date().getFullYear()} Nailed by ASL. All rights reserved. 
        </p>
        <p className="flex items-center gap-1.5">
          <span>Made with love in SE London</span>
          <span className="text-accent-pink animate-pulse">💅</span>
        </p>
      </div>
    </footer>
  );
}
