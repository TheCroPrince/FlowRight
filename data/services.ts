export type ServiceCategory =
  | "plumbing"
  | "hvac"
  | "drains"
  | "maintenance"
  | "restoration"
  | "commercial"
  | "water-quality";

export type Service = {
  slug: string;
  title: string;
  category: ServiceCategory;
  categoryLabel: string;
  shortDescription: string;
  longDescription: string;
  icon: string;
  urgency?: "standard" | "same-day" | "emergency";
  featured?: boolean;
  benefits: string[];
  commonIssues: string[];
  ctaLabel: string;
};

export const services: Service[] = [
  {
    slug: "emergency-plumbing",
    title: "Emergency Plumbing",
    category: "plumbing",
    categoryLabel: "Plumbing",
    shortDescription:
      "Fast help for burst pipes, active leaks, blocked fixtures, and urgent plumbing issues.",
    longDescription:
      "FlowRight provides urgent plumbing support across Calgary and Southern Alberta with clear communication and practical repair options.",
    icon: "emergency",
    urgency: "emergency",
    featured: true,
    benefits: ["24/7 response options", "Clear explanation before repair", "Clean, respectful work practices"],
    commonIssues: ["Burst pipes", "Active leaks", "Overflowing fixtures", "No hot water"],
    ctaLabel: "Schedule Emergency Service"
  },
  {
    slug: "drain-cleaning",
    title: "Drain Cleaning",
    category: "drains",
    categoryLabel: "Drains",
    shortDescription:
      "Powerful drain cleaning for sinks, tubs, floor drains, sewer lines, and recurring clogs.",
    longDescription:
      "Drain issues can point to deeper system problems. FlowRight helps restore flow and explain what caused the blockage.",
    icon: "drain",
    urgency: "same-day",
    featured: true,
    benefits: ["Clog removal", "Sewer line support", "Modern diagnostic options"],
    commonIssues: ["Slow drains", "Sewer backups", "Recurring clogs", "Floor drain issues"],
    ctaLabel: "Book Drain Service"
  },
  {
    slug: "furnace-repair",
    title: "Furnace & HVAC",
    category: "hvac",
    categoryLabel: "HVAC",
    shortDescription:
      "Heating, cooling, indoor air quality, furnace repair, heat pumps, and seasonal tune-ups.",
    longDescription:
      "Southern Alberta weather demands reliable heating and cooling. FlowRight supports repairs, inspections, and maintenance.",
    icon: "hvac",
    urgency: "same-day",
    featured: true,
    benefits: ["Heating repair", "Seasonal tune-ups", "Indoor comfort support"],
    commonIssues: ["No heat", "Short cycling", "Poor airflow", "Unusual noises"],
    ctaLabel: "Schedule HVAC Service"
  },
  {
    slug: "water-heaters",
    title: "Water Heaters",
    category: "plumbing",
    categoryLabel: "Plumbing",
    shortDescription:
      "Repair and replacement for tank, tankless, gas, and electric water heater systems.",
    longDescription:
      "FlowRight helps homeowners restore hot water and choose efficient replacement options when repairs are no longer practical.",
    icon: "water-heater",
    featured: true,
    benefits: ["Tank and tankless options", "Efficiency guidance", "Clean replacement process"],
    commonIssues: ["No hot water", "Leaking tank", "Pilot issues", "Inconsistent temperature"],
    ctaLabel: "Book Water Heater Service"
  },
  {
    slug: "maintenance-plans",
    title: "Maintenance Plans",
    category: "maintenance",
    categoryLabel: "Maintenance",
    shortDescription:
      "Preventative plumbing and HVAC care with reminders, priority scheduling, and long-term savings.",
    longDescription:
      "Maintenance plans help homeowners reduce emergency surprises and keep important home systems in better condition.",
    icon: "maintenance",
    featured: true,
    benefits: ["Priority scheduling", "Seasonal reminders", "Inspection summaries"],
    commonIssues: ["Aging systems", "Missed maintenance", "Hidden leaks", "Efficiency loss"],
    ctaLabel: "Explore Plans"
  },
  {
    slug: "water-damage-restoration",
    title: "Water Damage Restoration",
    category: "restoration",
    categoryLabel: "Restoration",
    shortDescription:
      "Emergency extraction, cleanup coordination, drying, and repair support after water-related damage.",
    longDescription:
      "When water spreads into floors, walls, or utility areas, FlowRight helps stop the source and coordinate cleanup support.",
    icon: "restoration",
    urgency: "emergency",
    featured: true,
    benefits: ["Source control", "Cleanup coordination", "Damage reduction focus"],
    commonIssues: ["Flooding", "Sewer backup", "Appliance leaks", "Burst pipes"],
    ctaLabel: "Get Cleanup Help"
  },
  {
    slug: "commercial-services",
    title: "Commercial Services",
    category: "commercial",
    categoryLabel: "Commercial",
    shortDescription:
      "Backflow prevention, hydro jetting, fixture repairs, and service for small commercial spaces.",
    longDescription:
      "FlowRight supports property managers, cafes, offices, and multi-family spaces with responsive plumbing, drain, and HVAC coordination.",
    icon: "commercial",
    featured: false,
    benefits: ["Small commercial support", "Priority scheduling options", "Clear visit summaries"],
    commonIssues: ["Backflow concerns", "Recurring clogs", "Fixture downtime", "Heating complaints"],
    ctaLabel: "Plan Commercial Service"
  },
  {
    slug: "water-quality",
    title: "Water Quality",
    category: "water-quality",
    categoryLabel: "Water Quality",
    shortDescription:
      "Hard water testing, filtration options, softeners, and fixture-protecting recommendations.",
    longDescription:
      "FlowRight helps homeowners understand hard water, mineral buildup, filtration options, and practical ways to protect fixtures and appliances.",
    icon: "water-quality",
    featured: false,
    benefits: ["Hard water guidance", "Filtration recommendations", "Fixture protection"],
    commonIssues: ["Scale buildup", "Fixture spotting", "Taste concerns", "Appliance wear"],
    ctaLabel: "Review Water Options"
  }
];
