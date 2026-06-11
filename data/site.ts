export const siteConfig = {
  name: "FlowRight Plumbing & HVAC",
  shortName: "FlowRight",
  tagline: "Precision plumbing for modern homes and businesses. Reliable flow. Expert care.",
  description:
    "A premium Plumbing & HVAC website demo by Armatir, showcasing modern service pages, smooth navigation, and reusable client-ready website components.",
  url: "https://flowright.armatir.com",
  phoneDisplay: "403-555-0148",
  phoneHref: "tel:4035550148",
  email: "demo@flowright.armatir.com",
  address: "240 Demo Service Road SW, Calgary, AB",
  serviceAreaLabel: "Calgary & Southern Alberta",
  serviceAreaCommunities: [
    "Calgary",
    "Airdrie",
    "Okotoks",
    "Cochrane",
    "Chestermere",
    "High River",
    "Strathmore",
    "Canmore"
  ],
  primaryCta: "Schedule Online",
  secondaryCta: "Call Now",
  heroImage: "/brand/flowright-hero-van.png",
  demoDisclaimer:
    "Demo website by Armatir. FlowRight is a fictional demo company created to showcase premium Plumbing & HVAC web design.",
  appPromo: {
    headline: "Get the FlowRight Home App",
    subtext: "Easy scheduling, maintenance reminders, and service history.",
    buttonLabel: "Download"
  },
  nav: [
    { label: "Locations", href: "/locations/calgary" },
    { label: "Plumbing", href: "/services#plumbing" },
    { label: "HVAC", href: "/services#hvac" },
    { label: "Drains", href: "/services#drains" },
    { label: "Commercial", href: "/services#commercial" },
    { label: "Water Quality", href: "/services#water-quality" },
    { label: "Blog", href: "/blog" },
    { label: "Coupons", href: "/coupons" }
  ],
  utilityNav: [
    { label: "Financing", href: "/financing" },
    { label: "Contact", href: "/contact" },
    { label: "Privacy", href: "/privacy" }
  ],
  proofPoints: [
    {
      title: "Reputation",
      description: "Highly trained professionals with practical field experience."
    },
    {
      title: "Transparency",
      description: "Clear options before work begins, with no pressure tactics."
    },
    {
      title: "Efficiency",
      description: "Same-day and emergency service options across Southern Alberta."
    },
    {
      title: "Quality",
      description: "Full-service plumbing, HVAC, drains, water quality, and cleanup."
    },
    {
      title: "Financing",
      description: "Flexible demo financing copy for larger repairs and upgrades."
    }
  ],
  appFeatures: [
    "Schedule service in minutes",
    "Save your home system details",
    "Get seasonal reminders",
    "View service summaries"
  ],
  faq: [
    {
      question: "Do you offer emergency service?",
      answer:
        "Yes. FlowRight offers emergency plumbing and HVAC support across Calgary and surrounding communities."
    },
    {
      question: "Do you provide upfront pricing?",
      answer:
        "Yes. Technicians explain the issue and available options before work begins."
    },
    {
      question: "Do you work with commercial properties?",
      answer:
        "Yes. FlowRight supports small commercial spaces, offices, cafes, multi-family properties, and property managers."
    },
    {
      question: "Can I schedule maintenance instead of waiting for a problem?",
      answer:
        "Yes. FlowRight maintenance plans are designed to reduce emergency surprises and keep plumbing and HVAC systems in better condition."
    },
    {
      question: "Is FlowRight a real company?",
      answer:
        "No. FlowRight is a fictional portfolio demo created to show premium website design and development capabilities."
    }
  ]
} as const;
