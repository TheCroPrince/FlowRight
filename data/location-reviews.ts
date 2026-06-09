import type { Testimonial } from "@/data/testimonials";

/** Locale-specific demo reviews keyed by location slug. */
export const locationReviews: Record<string, Testimonial[]> = {
  calgary: [
    {
      name: "Priya M.",
      location: "Beltline, Calgary",
      rating: 5,
      service: "Emergency Plumbing",
      quote:
        "A pipe let go under our Beltline condo on a Sunday. FlowRight had someone out fast, explained the fix clearly, and left everything spotless."
    },
    {
      name: "Curtis R.",
      location: "Mahogany, Calgary",
      rating: 5,
      service: "Furnace Repair",
      quote:
        "Furnace died during a January cold snap. The tech diagnosed it quickly and we had heat back the same afternoon. Great communication throughout."
    }
  ],
  airdrie: [
    {
      name: "Danielle W.",
      location: "Coopers Crossing, Airdrie",
      rating: 5,
      service: "Water Heater",
      quote:
        "Booked a water heater replacement online and the crew showed up right in the window. Tidy, professional, and no surprise charges."
    },
    {
      name: "Sukhdeep S.",
      location: "Bayside, Airdrie",
      rating: 5,
      service: "Drain Cleaning",
      quote:
        "Recurring kitchen drain clog finally sorted. They actually explained what was causing it instead of just clearing it and leaving."
    }
  ],
  okotoks: [
    {
      name: "Brenda L.",
      location: "Drake Landing, Okotoks",
      rating: 5,
      service: "Maintenance Plan",
      quote:
        "The maintenance visit caught a small leak on our hot water tank before it became a flood. Worth it just for the peace of mind."
    },
    {
      name: "Marc T.",
      location: "Crystal Shores, Okotoks",
      rating: 5,
      service: "Furnace & HVAC",
      quote: "Honest assessment on our aging furnace - no pressure, just clear options. Ended up doing a tune-up and it runs great."
    }
  ],
  cochrane: [
    {
      name: "Jess H.",
      location: "Sunset Ridge, Cochrane",
      rating: 5,
      service: "Emergency Plumbing",
      quote: "Frozen line in the garage on a brutal weekend. They walked me through shutting the water off, then had it thawed and repaired."
    },
    {
      name: "Aiden K.",
      location: "Fireside, Cochrane",
      rating: 5,
      service: "Drain Cleaning",
      quote: "Quick, friendly, and reasonably priced. The technician wore boot covers and cleaned up completely. Will use again."
    }
  ],
  chestermere: [
    {
      name: "Olivia F.",
      location: "Rainbow Falls, Chestermere",
      rating: 5,
      service: "Water Heater",
      quote: "Lost hot water mid-week and they fit us in same day. Clear pricing up front and a clean tankless install."
    },
    {
      name: "Ravi P.",
      location: "Kinniburgh, Chestermere",
      rating: 5,
      service: "Maintenance Plan",
      quote: "Signed up for the maintenance plan after our first visit. Reminders are handy and the priority scheduling is a real perk."
    }
  ],
  "high-river": [
    {
      name: "Sandra B.",
      location: "Montrose, High River",
      rating: 5,
      service: "Furnace & HVAC",
      quote: "Great service prepping our furnace for winter. The tech explained everything in plain language and answered all my questions."
    },
    {
      name: "Dylan O.",
      location: "Hampton Hills, High River",
      rating: 4,
      service: "Drain Cleaning",
      quote: "Solid work clearing a stubborn main line. Took a little longer than expected but they stayed until it was done right."
    }
  ],
  strathmore: [
    {
      name: "Megan C.",
      location: "Lakewood, Strathmore",
      rating: 5,
      service: "Emergency Plumbing",
      quote: "Burst outdoor tap flooded part of the basement. Fast response, stopped the source, and helped coordinate the cleanup."
    },
    {
      name: "Tyler G.",
      location: "Edgefield, Strathmore",
      rating: 5,
      service: "Water Heater",
      quote: "Straightforward water heater swap. Upfront quote matched the final bill exactly. Refreshingly honest."
    }
  ],
  canmore: [
    {
      name: "Hannah D.",
      location: "Three Sisters, Canmore",
      rating: 5,
      service: "Maintenance Plan",
      quote: "We rent out our Canmore place, so reliable maintenance matters. FlowRight keeps the systems in great shape between guests."
    },
    {
      name: "Liam N.",
      location: "Spring Creek, Canmore",
      rating: 5,
      service: "Furnace & HVAC",
      quote: "Mountain weather is hard on equipment. Their seasonal tune-up kept our heating running smoothly all winter."
    }
  ]
};
