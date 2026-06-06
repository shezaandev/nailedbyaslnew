import { ServiceCategory, ReviewItem, PolicyItem } from "./types";

// Premium generated image paths
export const IMAGES = {
  heroMain: "/images/hero-main.jpg",
  heroSecond: "/images/hero-second.jpg",
  // High quality local styling photos for gallery
  gallery: [
    "/images/gallery-nude.jpg",
    "/images/gallery-art.jpg",
    "/images/gallery-pedi.jpg",
    "/images/gallery-lineart.jpg"
  ]
};

export const SERVICES_DATA: ServiceCategory[] = [
  {
    id: "biab-overlay",
    name: "BIAB & Overlay",
    tag: "BIAB & OVERLAY",
    startingPrice: 35,
    duration: "1.5 - 2 hours",
    subServices: [
      {
        id: "biab-plain",
        name: "BIAB Plain",
        price: 35,
        duration: "1h 30m",
        description: "Structured overlay using developer-grade builder gel for strength & natural growth."
      },
      {
        id: "biab-french",
        name: "BIAB French Tip",
        price: 40,
        duration: "2h 00m",
        description: "Signature BIAB overlay paired with hand-painted classic, micro, or colored French tips."
      },
      {
        id: "biab-design",
        name: "BIAB With Design",
        price: 45,
        duration: "2h 00m",
        description: "Detailed custom hand-painted nail designs on a rock-solid builder gel base."
      },
      {
        id: "biab-infill",
        name: "BIAB Infill",
        price: 35,
        duration: "1h 30m",
        description: "Maintenance fill for growth gaps. Includes detailed re-shaping and detailed cuticle care."
      },
      {
        id: "biab-rebalance",
        name: "BIAB Re-balance",
        price: 40,
        duration: "2h 00m",
        description: "Complete correction and balance-reconstruction of the natural nail apex and stress points."
      },
      {
        id: "acrylic-overlay",
        name: "Acrylic Overlay",
        price: 35,
        duration: "1h 30m",
        description: "Super protective raw overlay using ultra-fine professional acrylic on your natural length."
      }
    ]
  },
  {
    id: "design-sets",
    name: "Design Sets",
    tag: "DESIGN SETS",
    startingPrice: 45,
    duration: "1.5 - 2.5 hours",
    subServices: [
      {
        id: "short-design",
        name: "Short Design Set",
        price: 45,
        duration: "1h 30m",
        description: "Gorgeous detailed hand-painted custom art on your natural length or mini tips."
      },
      {
        id: "medium-design",
        name: "Medium Design Set",
        price: 50,
        duration: "2h 00m",
        description: "Custom nail art, foils, chrome effects, or graphic linework on medium length tips."
      },
      {
        id: "long-design",
        name: "Long Design Set",
        price: 55,
        duration: "2h 30m",
        description: "Max-length showstopping editorial sets featuring ASL's signature intricate nail mastercraft."
      },
      {
        id: "infill-design",
        name: "Infill Design",
        price: 45,
        duration: "2h 00m",
        description: "BIAB/Acrylic infill coupled with a complete, fresh redesign of nail art styles."
      },
      {
        id: "rebalance-design",
        name: "Re-balance Design Set",
        price: 50,
        duration: "2h 30m",
        description: "Structural overhaul/apex shift paired with dynamic, beautiful custom nail artwork."
      }
    ]
  },
  {
    id: "french-tips",
    name: "French Tips",
    tag: "FRENCH TIPS",
    startingPrice: 40,
    duration: "1.5 - 2.5 hours",
    subServices: [
      {
        id: "short-french",
        name: "Short French Tips",
        price: 40,
        duration: "1h 30m",
        description: "Micro-french smiles, classic pink & whites, or cute custom colors on short tips."
      },
      {
        id: "medium-french",
        name: "Medium French Tips",
        price: 45,
        duration: "2h 00m",
        description: "V-cuts, deep dramatic smiles, or double-outline French line-work on medium tips."
      },
      {
        id: "long-french",
        name: "Long French Tips",
        price: 50,
        duration: "2h 30m",
        description: "Drama smile-lines and steep architectural side-wall sweeps on long extensions."
      },
      {
        id: "infill-french",
        name: "Infill French",
        price: 40,
        duration: "1h 30m",
        description: "Infill refresh with crisp, elegant new smile arches painted over."
      }
    ]
  },
  {
    id: "toe-sets",
    name: "Toe Sets",
    tag: "TOE SETS",
    startingPrice: 35,
    duration: "1 - 1.5 hours",
    subServices: [
      {
        id: "full-toe-set",
        name: "Full Toe Set",
        price: 35,
        duration: "1h 30m",
        description: "Extensive dry-prep, trim, and premium acrylic overlay or BIAB sculpting on toes."
      },
      {
        id: "infill-toe",
        name: "Infill Toe",
        price: 30,
        duration: "1h 00m",
        description: "Pruning, re-growth filling, and color/top-coat replenishment for acrylic toes."
      },
      {
        id: "toe-design",
        name: "Toe set with Design",
        price: 40,
        duration: "1h 30m",
        description: "Luxe French smiles or delicate geometric designs on thumbs and all toes."
      },
      {
        id: "toe-removal",
        name: "Toe Product Removal",
        price: 15,
        duration: "45m",
        description: "Careful non-abrasive filing, soak off, structural cleaning, and nourishing oil conditioning."
      },
      {
        id: "jelly-pedi",
        name: "Jelly Pedicure Spa",
        price: 45,
        duration: "1h 15m",
        description: "Immersive luxury warm massage pool with heat-retaining aromatherapy gel crystals and detailing."
      }
    ]
  },
  {
    id: "save-money",
    name: "Save Money Deals",
    tag: "SAVE MONEY DEALS",
    startingPrice: 70,
    duration: "2.5 - 3 hours",
    subServices: [
      {
        id: "combo-hands-toes",
        name: "Nails x Toes Combo",
        price: 70,
        duration: "3h 00m",
        description: "Fresh structured finger set (BIAB/French/Design) coupled with a complete fresh toe set."
      },
      {
        id: "combo-infill",
        name: "Nail x Toe Infill Combo",
        price: 65,
        duration: "2h 30m",
        description: "Combined maintenance for regular clients seeking optimized infilling on fingers and toes."
      },
      {
        id: "pinterest-recreation",
        name: "Pinterest Recreation Set",
        price: 75,
        duration: "3h 00m",
        description: "Do you have an unbelievable dream photo? We recreate full-scale complex visual challenges."
      }
    ]
  },
  {
    id: "removals",
    name: "Removals",
    tag: "REMOVALS",
    startingPrice: 10,
    duration: "40 - 45 mins",
    subServices: [
      {
        id: "soak-off-nails",
        name: "Soak Off Nails Only",
        price: 10,
        duration: "45m",
        description: "Safe, damage-free professional acetone wraps, gentle removal, filing, and cuticle massage."
      },
      {
        id: "toe-removal-simple",
        name: "Toe Product Removal",
        price: 15,
        duration: "40m",
        description: "Gentle non-damaging buffing, specialized acetone packs, and raw nail strengthening seal."
      }
    ]
  }
];

export const REVIEWS_DATA: ReviewItem[] = [
  {
    id: "review-1",
    rating: 5,
    name: "Grace T.",
    reviewText: "Unbelievable precision work. I am absolutely obsessed with the result, my cuticles have literally never looked this clean. Def returning for infills!",
    subtitle: "Verified BIAB Client",
    colSpanDesktop: 2,
    isHighlight: true
  },
  {
    id: "review-2",
    rating: 5,
    name: "Maya R.",
    reviewText: "ASL made me feel so incredibly comfortable throughout the session. Real cozy studio environment and great chats. Would recommend to absolutely everyone.",
    subtitle: "Verified French Tip Client",
    colSpanDesktop: 1
  },
  {
    id: "review-3",
    rating: 5,
    name: "Lauren S.",
    reviewText: "I'm a first time client and incredibly hard to please with nail shaping. ASL was so patient and was genuinely impressive. Perfect square taper!",
    subtitle: "Verified Design Set Client",
    colSpanDesktop: 1
  },
  {
    id: "review-4",
    rating: 5,
    name: "Chloe P.",
    reviewText: "She understood exactly the high-end editorial vibe I wanted from my Pinterest moodboard and entirely nailed it. Hot magenta nails that stay perfect.",
    subtitle: "Verified Custom Set Client",
    colSpanDesktop: 2,
    isHighlight: true
  },
  {
    id: "review-5",
    rating: 5,
    name: "Nesha B.",
    reviewText: "Absolute patience and perfection. She takes her time, zero rush, so you leave with pristine edges. My nails look healthier thanks to BIAB magic.",
    subtitle: "Verified Regular Client",
    colSpanDesktop: 1
  }
];

export const POLICIES_DATA: PolicyItem[] = [
  {
    id: "policy-deposit",
    icon: "💳",
    title: "Deposit Required",
    description: "£15 non-refundable deposit is required to secure your appointment. You will receive an SMS/DM text with payment instructions after reserving your slot."
  },
  {
    id: "policy-cash",
    icon: "💵",
    title: "Cash Only",
    description: "The remaining balance must be paid exclusively in cash on the day of your appointment. Under no circumstance are cards or bank transfers accepted in-studio."
  },
  {
    id: "policy-cancel",
    icon: "⏰",
    title: "Cancellation & Reschedule",
    description: "Cancel or reschedule 48 hours or more before your slot for a full deposit transfer. Under 48 hours forfeits deposit. Maximum of 2 reschedules per client allowed."
  },
  {
    id: "policy-lateness",
    icon: "🕐",
    title: "Lateness Policy",
    description: "15+ mins late incurs a strict £10 late fee and simplifies design. 20+ mins late results in automatic cancellation and immediate deposit loss."
  },
  {
    id: "policy-condition",
    icon: "💅",
    title: "Nail Condition",
    description: "Arrive with fully bare nails (no prior gel/acrylic unless booking removal). Severe nail damage, infections, or open cuts will be turned away with a forfeited deposit."
  },
  {
    id: "policy-repairs",
    icon: "🔧",
    title: "Free Repairs (7 Days)",
    description: "Any accidental chips, lifting, or breaks within 7 days of service are fixed completely free! After 7 days, repairs are charged at £5 per nail."
  },
  {
    id: "policy-unhappy",
    icon: "⚠️",
    title: "Unhappy with Your Set",
    description: "Any shaping or color issues must be brought up with ASL before you leave the studio. No structural refunds or corrections can be done once you leave."
  }
];

export const TIME_SLOTS = [
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM"
];
