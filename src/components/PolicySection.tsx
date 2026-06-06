import { POLICIES_DATA } from "../data";

export default function PolicySection() {
  return (
    <section
      id="policy"
      className="relative py-24 bg-bg-secondary overflow-hidden grain-overlay"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 w-full">
        
        {/* Header Block */}
        <div className="text-left mb-12">
          <span className="font-dmsans text-[11px] font-bold tracking-[0.2em] text-accent-pink uppercase block mb-3">
            04 / BOOKING POLICY
          </span>
          <h2 className="font-cormorant italic text-accent-dark tracking-tight font-medium" style={{ fontSize: "clamp(36px, 5vw, 64px)" }}>
            A little respect goes both ways.
          </h2>
          <p className="font-dmsans text-text-body text-base mt-3 max-w-2xl leading-relaxed">
            These guidelines protect both your time slot and ASL's focus in the studio. Please review fully 
            before rendering your scheduled booking.
          </p>
        </div>

        {/* Layout: Two Column */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Policies details list */}
          <div className="lg:col-span-7 space-y-4">
            {POLICIES_DATA.map((policy) => (
              <div
                key={policy.id}
                className="bg-white p-6 md:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.06)] transition-shadow duration-300 border border-border-warm flex gap-5 items-start text-left"
              >
                {/* Policy icon wrapper */}
                <div className="text-2xl md:text-3xl p-3 bg-bg-primary select-none flex-shrink-0 leading-none">
                  {policy.icon}
                </div>
                <div>
                  <h4 className="font-playfair font-bold text-accent-dark text-base md:text-lg mb-1.5">
                    {policy.title}
                  </h4>
                  <p className="font-dmsans text-[13px] md:text-sm text-text-body leading-relaxed">
                    {policy.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Warning Highlight Card */}
          <div className="lg:col-span-5 sticky top-28 bg-[#C0144F] text-white p-8 md:p-12 shadow-[0_16px_50px_rgba(192,20,79,0.25)] flex flex-col justify-between text-left">
            <div>
              <div className="inline-flex items-center gap-2 mb-6">
                <span className="text-lg">⚠️</span>
                <span className="font-dmsans text-[10px] font-bold tracking-[0.25em] text-accent-pink-soft uppercase">
                  CRITICAL BOOKING CONDITION
                </span>
              </div>

              <h3 className="font-bebas text-4xl md:text-5xl lg:text-[52px] leading-tight text-white mb-6 tracking-wide">
                NO DEPOSIT = NO APPOINTMENT
              </h3>
              
              <p className="font-dmsans text-sm md:text-base leading-relaxed text-white/90 mb-8">
                Your slots are not confirmed or locked without paying the £15 deposit. ASL reserves her artistic energy and studio time exclusively for you. 
                <br /><br />
                If the deposit transfer is not authorized within 4 hours of your submission, your time slot will be automatically released back onto the booking board for other clients.
              </p>
            </div>

            <div className="pt-6 border-t border-white/20 flex justify-between items-center text-xs font-dmsans tracking-wider uppercase">
              <span className="text-accent-pink-soft font-bold">✓ DEPOSIT SECURED</span>
              <span className="opacity-60">ASL Studio Protocol</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
