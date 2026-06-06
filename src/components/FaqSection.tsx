import { useState } from "react";
import { Plus, Minus, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface FaqItemData {
  id: string;
  question: string;
  answer: string;
}

interface FaqGroupData {
  title: string;
  items: FaqItemData[];
}

export default function FaqSection() {
  const [activeId, setActiveId] = useState<string | null>(null);

  const faqData: FaqGroupData[] = [
    {
      title: "BEFORE YOUR APPOINTMENT",
      items: [
        {
          id: "prep",
          question: "Do I need to do anything to prepare before my appointment?",
          answer: "Yes! Please arrive with completely bare nails — no nail polish, gel, or acrylic on. If you have product on from another salon, you'll need to book a soak off removal first. Also avoid cutting your nails right before — length helps ASL work with your natural nail."
        },
        {
          id: "short-bitten",
          question: "Can you work on very short or bitten nails?",
          answer: "Absolutely. Short and bitten nails are totally workable — ASL specialises in building structure on natural nails. Just avoid cutting them shorter than they already are before your appointment."
        },
        {
          id: "bring",
          question: "Do I need to bring anything?",
          answer: "Just yourself and your inspo pics! ASL has everything else. Cash for your remaining balance is essential as she doesn't accept card or bank transfer. If you've got inspo saved, share it in your booking notes or via Instagram DM beforehand."
        },
        {
          id: "guest",
          question: "Can I bring a friend?",
          answer: "Unfortunately no — the studio is a private, one-client-at-a-time space. This means you get ASL's full, undivided attention the entire time."
        }
      ]
    },
    {
      title: "ABOUT THE SERVICES",
      items: [
        {
          id: "diff",
          question: "What's the difference between BIAB and acrylic?",
          answer: "BIAB (Builder In A Bottle) is a gel-based builder product applied directly over your natural nail. It's more flexible and gentler than acrylic, and doesn't require a tip or extension — it works with your natural length. Acrylic can build more length and structure. Both give beautiful results — it depends on your nail goals."
        },
        {
          id: "dur",
          question: "How long do the nails last?",
          answer: "BIAB and acrylics typically last 3–4 weeks before needing an infill or re-balance. Design sets hold well too — the longevity depends on how you care for them. ASL will give you aftercare tips at the end of your appointment."
        },
        {
          id: "shape",
          question: "What nail shapes can you do?",
          answer: "ASL does all shapes — almond, coffin, square, squoval, stiletto, oval. Just bring your inspo and she'll match it or advise what works best for your natural nail shape."
        },
        {
          id: "art",
          question: "Do you do nail art and designs?",
          answer: "Yes — design sets are one of ASL's specialities. From minimal line art and florals to bold editorial sets. Browse her Instagram @nailedbyasl_ for examples. Book a Short, Medium or Long Design Set depending on your length."
        },
        {
          id: "toes",
          question: "Do you do toe nails?",
          answer: "Yes! ASL offers acrylic toe sets, toe infills, toes with designs, and a jelly pedicure (includes foot soak, scrub, dead skin removal, foot cream and oil). There are also money-saving deals combining hand and toe services."
        }
      ]
    },
    {
      title: "BOOKING & PAYMENT",
      items: [
        {
          id: "book",
          question: "How do I book?",
          answer: "You can book directly through this website using the booking form below, or through nailedbyasl.as.me. For same-day or emergency slots, DM @nailedbyasl_ on Instagram."
        },
        {
          id: "dep",
          question: "Why do I need to pay a deposit?",
          answer: "The £15 deposit secures your slot and means ASL turns away other clients for that time. Without a deposit, she cannot hold your appointment — slots are released automatically if no deposit is received."
        },
        {
          id: "refund",
          question: "Is the deposit refundable?",
          answer: "The deposit is non-refundable. However, if you cancel or reschedule at least 48 hours before your appointment, your deposit will carry over to your next booking. Cancellations within 48 hours forfeit the deposit entirely."
        },
        {
          id: "payment",
          question: "What payment methods do you accept?",
          answer: "The £15 deposit is collected digitally to confirm your booking. The remaining balance must be paid in cash only on the day — ASL does not accept card or bank transfer for the remaining amount."
        },
        {
          id: "resched",
          question: "Can I reschedule?",
          answer: "Yes — you can reschedule up to twice per booking as long as you give at least 48 hours notice. After two reschedules, a new appointment must be booked. Rescheduling within 48 hours means your deposit is lost."
        }
      ]
    },
    {
      title: "AFTER YOUR APPOINTMENT",
      items: [
        {
          id: "repair",
          question: "What if I chip a nail or it breaks?",
          answer: "ASL offers free repairs for chips or breaks within 1 week of your service date. Just get in touch and she'll sort it. After one week, repairs are charged at £5 per nail."
        },
        {
          id: "unsat",
          question: "What if I'm not happy with my nails?",
          answer: "Any concerns must be raised before you leave the studio — once you've walked out, nothing can be done. ASL takes quality seriously and will always address issues during your appointment if you speak up."
        }
      ]
    }
  ];

  const toggleItem = (id: string) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 bg-[#F5EEE8] relative overflow-hidden text-left">
      {/* Decorative stars */}
      <div className="absolute top-12 right-12 text-[#E8196A]/10 text-4xl">✦</div>
      <div className="absolute bottom-16 left-12 text-[#E8196A]/15 text-3xl">+</div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Title Header Block */}
        <div className="text-center mb-16">
          <span className="font-dmsans text-[11px] font-bold tracking-[0.25em] text-[#E8196A] uppercase block mb-3">
            ✦ FAQ
          </span>
          <h2 className="font-playfair italic text-accent-dark tracking-tight leading-none block font-medium" style={{ fontSize: "clamp(32px, 4.5vw, 56px)" }}>
            Got questions? She's got answers.
          </h2>
          <p className="font-dmsans text-text-muted text-base mt-2 max-w-xl mx-auto leading-relaxed">
            Everything you need to know before booking. Still confused? DM @nailedbyasl_ on Instagram.
          </p>
        </div>

        {/* Categories of FAQs Accordion Container */}
        <div className="space-y-10">
          {faqData.map((group) => (
            <div key={group.title} className="space-y-3">
              {/* Group category header */}
              <h3 className="font-dmsans text-[11px] font-bold tracking-[0.15em] text-[#E8196A] uppercase mb-4 pl-1">
                {group.title}
              </h3>

              {/* Group elements stack */}
              <div className="space-y-2">
                {group.items.map((item) => {
                  const isOpen = activeId === item.id;
                  return (
                    <div 
                      key={item.id} 
                      className={`border transition-all duration-300 overflow-hidden sharp-edges ${
                        isOpen 
                          ? "bg-[#FFF5F8] border-[#E8196A] shadow-sm" 
                          : "bg-white border-[#EDE8E3] hover:border-[#E8196A]/40"
                      }`}
                    >
                      {/* Accordion Question Bar */}
                      <button
                        onClick={() => toggleItem(item.id)}
                        className="w-full flex items-center justify-between p-5 md:p-6 text-left focus:outline-none cursor-crosshair gap-4"
                      >
                        <span className="font-playfair text-[15px] sm:text-[17px] font-bold text-accent-dark leading-tight">
                          Q: {item.question}
                        </span>
                        <div className="flex-shrink-0 ml-2">
                          <motion.span
                            animate={{ rotate: isOpen ? 45 : 0 }}
                            transition={{ duration: 0.3 }}
                            className="w-8 h-8 flex items-center justify-center border border-[#EDE8E3] text-[#E8196A] bg-transparent"
                          >
                            <Plus size={16} />
                          </motion.span>
                        </div>
                      </button>

                      {/* Smooth expandable content container */}
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.35, ease: "easeInOut" }}
                          >
                            <div className="px-5 pb-6 md:px-6 md:pb-8 text-left border-t border-dashed border-[#EDE8E3]/60 pt-4 bg-[#FFF5F8]">
                              <p className="font-dmsans text-sm sm:text-[15px] text-[#4A4A4A] leading-relaxed">
                                <strong className="text-accent-dark font-medium mr-1.5 font-playfair">A:</strong>
                                {item.answer}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Down section CTA */}
        <div className="mt-16 text-center">
          <a
            href="https://www.instagram.com/nailedbyasl_"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block font-bebas text-base uppercase tracking-widest text-[#E8196A] hover:text-[#1A1A1A] transition-colors duration-200 border-b border-dashed border-[#E8196A] pb-1"
          >
            Still have a question? DM @nailedbyasl_ on Instagram →
          </a>
        </div>

      </div>
    </section>
  );
}
