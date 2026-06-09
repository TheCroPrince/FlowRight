export type FinancingPlan = {
  name: string;
  highlight: string;
  description: string;
  bestFor: string;
  popular?: boolean;
};

export type FinancingUseCase = {
  title: string;
  description: string;
  icon: "alert" | "wrench" | "leaf" | "wallet";
};

export type FinancingStep = {
  title: string;
  description: string;
};

export const financingPlans: FinancingPlan[] = [
  {
    name: "0% for 12 months",
    highlight: "No interest",
    description: "Pay no interest for a full year on approved repairs and installations when paid within the promotional period.",
    bestFor: "Planned furnace, AC, or water heater replacements"
  },
  {
    name: "Low monthly payments",
    highlight: "From 24-60 months",
    description: "Spread the cost of larger work into predictable fixed monthly payments that fit your budget.",
    bestFor: "Major system upgrades and multi-trade projects",
    popular: true
  },
  {
    name: "Emergency same-day decision",
    highlight: "Fast approval",
    description: "Get a quick financing decision so urgent repairs are never delayed by an unexpected bill.",
    bestFor: "Burst pipes, no heat, sewer backups"
  },
  {
    name: "Deferred first payment",
    highlight: "Start now, pay later",
    description: "Begin essential work today and make your first payment down the road, around your pay cycle.",
    bestFor: "Budgeting around cash flow"
  }
];

export const financingUseCases: FinancingUseCase[] = [
  {
    title: "Unexpected emergencies",
    description: "A burst pipe or a furnace that quits in a -25°C cold snap can't wait. Financing keeps the repair moving while spreading the cost.",
    icon: "alert"
  },
  {
    title: "Major replacements",
    description: "Furnaces, air conditioners, and water heaters are large one-time costs. Financing turns a big number into a manageable monthly payment.",
    icon: "wrench"
  },
  {
    title: "Efficiency upgrades",
    description: "High-efficiency equipment can lower your monthly bills. Financing lets the savings help offset the payments over time.",
    icon: "leaf"
  },
  {
    title: "Budget-friendly options",
    description: "Options are available for a range of budgets and credit situations, so protecting your home doesn't mean draining your savings.",
    icon: "wallet"
  }
];

export const financingRequirements: string[] = [
  "Be 18+ and a resident within the FlowRight service area",
  "Government-issued photo ID",
  "Basic income or employment details (depending on amount requested)",
  "The property address where the work will be completed",
  "A soft or hard credit check may apply depending on the amount - approval is not guaranteed"
];

export const financingSteps: FinancingStep[] = [
  {
    title: "Choose financing",
    description: "Select financing when you book service or request a quote - just tell your coordinator you'd like to apply."
  },
  {
    title: "Apply online",
    description: "Complete a short pre-qualification in minutes. A soft check helps us match you to an option without affecting your score."
  },
  {
    title: "Get a decision",
    description: "Receive your options quickly - often a same-day decision for urgent emergency repairs."
  },
  {
    title: "Get the work done",
    description: "We complete the repair or installation, and you pay over time with your selected plan."
  }
];

export const financingFaq = [
  {
    question: "Does applying affect my credit score?",
    answer:
      "Pre-qualification typically uses a soft credit check, which does not affect your score. A hard check may apply before final approval on larger amounts."
  },
  {
    question: "What credit score do I need?",
    answer:
      "Options are designed for a range of credit situations. There is no single cutoff, and approval depends on the full application."
  },
  {
    question: "How fast is approval?",
    answer:
      "Many applications receive a decision the same day, and emergency repairs are prioritized so work is not delayed."
  },
  {
    question: "Can I pay off my balance early?",
    answer: "Yes. You can pay down or pay off your balance early without a prepayment penalty."
  },
  {
    question: "Is this real financing?",
    answer:
      "No. FlowRight is a fictional portfolio demo. This page shows how a service business could present financing - no application is submitted, stored, or credit-checked."
  }
];
