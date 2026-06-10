export type LocationFaq = { question: string; answer: string };

/** Locale-specific demo FAQs keyed by location slug. */
export const locationFaqs: Record<string, LocationFaq[]> = {
  calgary: [
    {
      question: "How fast can you get to my Calgary home?",
      answer:
        "Our dispatch hub is in Calgary, so emergency calls inside the city typically see the fastest response windows we offer — often the same morning or afternoon."
    },
    {
      question: "Do you serve all Calgary quadrants?",
      answer:
        "Yes. Crews are routed across NW, NE, SW, and SE Calgary daily, from inner-city communities like Beltline and Bridgeland to newer areas like Mahogany."
    },
    {
      question: "Is Calgary's hard water a problem for my plumbing?",
      answer:
        "Calgary water is moderately hard, which contributes to scale buildup in water heaters and fixtures over time. We offer water quality testing, softener options, and tank flushes to manage it."
    }
  ],
  airdrie: [
    {
      question: "Do Airdrie calls cost extra for travel?",
      answer: "No. Airdrie is inside our core service area, and there is no travel surcharge for standard or emergency visits."
    },
    {
      question: "How quickly can you reach Airdrie in an emergency?",
      answer:
        "Airdrie is a short run up the QE2 from our Calgary hub, so emergency response times are usually close to what we offer inside Calgary."
    },
    {
      question: "My Airdrie home is newer — do I still need maintenance?",
      answer:
        "Yes. Newer builds in communities like Coopers Crossing and Bayside still benefit from annual furnace tune-ups and plumbing checks, and warranty terms often require documented maintenance."
    }
  ],
  okotoks: [
    {
      question: "Do you charge extra to come out to Okotoks?",
      answer: "No. Okotoks is part of our standard service area with no travel surcharge."
    },
    {
      question: "Can you help with Okotoks' water restrictions and efficiency?",
      answer:
        "Okotoks has a strong water-conservation culture. We can recommend low-flow fixtures, efficient water heaters, and leak detection to keep usage down."
    },
    {
      question: "Do you service rural properties around Okotoks?",
      answer: "Yes. Acreages and rural properties in the surrounding MD are served — mention it when booking so we bring the right equipment."
    }
  ],
  cochrane: [
    {
      question: "How soon can a technician reach Cochrane?",
      answer:
        "Cochrane is roughly half an hour from our Calgary hub. Same-day windows are common, and emergencies are prioritized on the dispatch board."
    },
    {
      question: "Do you handle the West winds' toll on heating systems?",
      answer:
        "Chinook swings are hard on furnaces — rapid temperature changes mean frequent cycling. Seasonal tune-ups help systems in Sunset Ridge, Fireside, and Riversong cope."
    },
    {
      question: "Can you winterize my Cochrane home before a cold snap?",
      answer: "Yes. Pipe insulation, hose-bib winterization, and vulnerable-area checks are available as a single visit before deep winter."
    }
  ],
  chestermere: [
    {
      question: "Is Chestermere in your regular coverage area?",
      answer: "Yes. Chestermere is minutes from east Calgary, and crews route through communities like Westmere and Kinniburgh regularly."
    },
    {
      question: "Do lakefront properties need special plumbing attention?",
      answer:
        "Properties near the lake can see higher groundwater and sump activity. We can inspect sump pumps, backwater valves, and drainage as part of a maintenance visit."
    },
    {
      question: "Can you do same-day water heater swaps in Chestermere?",
      answer: "Usually yes, depending on tank availability and access. Emergency no-hot-water calls are treated as same-day priorities."
    }
  ],
  "high-river": [
    {
      question: "Do you serve High River without a travel fee?",
      answer: "Yes. High River is inside our Southern Alberta service area with no travel surcharge."
    },
    {
      question: "Can you help with basement water protection in High River?",
      answer:
        "We install and service sump pumps, backwater valves, and leak sensors — popular requests in High River given the area's flood awareness."
    },
    {
      question: "How fast is emergency response to High River?",
      answer: "High River is about 45 minutes from our Calgary hub. Emergencies jump the queue, and we dispatch the nearest available crew."
    }
  ],
  strathmore: [
    {
      question: "Is Strathmore covered for emergency plumbing?",
      answer: "Yes. Strathmore receives the same emergency coverage as the rest of our service area, routed from the Calgary hub."
    },
    {
      question: "Do you work on older Strathmore homes?",
      answer:
        "Absolutely. Older homes often have galvanized or mixed-material plumbing. We assess what's there and explain options before any work starts."
    },
    {
      question: "Can rural properties east of Strathmore book service?",
      answer: "Yes — mention your land location when booking so dispatch can plan the route and bring the right parts."
    }
  ],
  canmore: [
    {
      question: "Do you really come out to Canmore?",
      answer:
        "Yes. Canmore is the western edge of our service area. We batch visits and prioritize emergencies, so planned work may be scheduled a day or two out."
    },
    {
      question: "Can you maintain my Canmore rental or vacation property?",
      answer:
        "Yes. Maintenance plans are popular with short-term-rental owners — we can coordinate around bookings and send post-visit summaries with photos."
    },
    {
      question: "Are mountain-home heating systems different to service?",
      answer:
        "Cold snaps run colder and longer in the Bow Valley, and many homes have in-floor heat or boilers. Our HVAC techs service both forced-air and hydronic systems."
    }
  ]
};
