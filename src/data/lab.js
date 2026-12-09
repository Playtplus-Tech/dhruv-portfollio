export const LAB_PAGE = {
  breadcrumb: "The Lab",
  eyebrow: "THE LAB",
  titleStart: "Not everything I build becomes a business. ",
  titleAccent: "Sometimes I build to understand.",
  lead: "Each experiment records the question, hypothesis, tools, process, outcome and lessons. Some are complete, some are ongoing, and every one taught me something.",
};

export const FEATURED_EXPERIMENT = {
  eyebrow: "EXP-01 · Featured",
  status: "SHIPPED",
  title: "An AI-built meal-planning app",
  subtitle: "From idea to a working web app with AI coding tools.",
  description:
    "Planning balanced, varied, protein-rich meals is a decision people make every day — a perfect test case for a simple, genuinely useful app.",
  link: {
    label: "Ask about this experiment",
    href: "/contact",
  },
  steps: [
    {
      number: "01",
      title: "Use case",
      detail: "defined the everyday decision the app should make easier",
    },
    {
      number: "02",
      title: "Research",
      detail:
        "used ChatGPT to gather reference material on balanced, protein-rich meals",
    },
    {
      number: "03",
      title: "Requirements",
      detail: "turned preferences into explicit rules and meal categories",
    },
    {
      number: "04",
      title: "AI-assisted build",
      detail:
        "worked with Claude to turn the concept into a functional web application",
    },
    {
      number: "05",
      title: "Usable application",
      detail: "a meal-matching tool built for everyday use",
    },
  ],
};

export const EXPERIMENTS_GRID = [
  {
    id: "EXP-02",
    status: "COMPLETED",
    isOngoing: false,
    title: "Changing the rules of games",
    description:
      "Game modification as an early lesson in software and behaviour.",
    tags: ["Game files & configuration", "Community modding tools"],
    href: "/contact",
  },
  {
    id: "EXP-03",
    status: "ONGOING",
    isOngoing: true,
    title: "IoT and practical automation",
    description: "Everyday routines that run themselves.",
    tags: [
      "Smart switches & controllers",
      "Connected sensors",
      "Automation apps",
    ],
    href: "/contact",
  },
  {
    id: "EXP-04",
    status: "ONGOING",
    isOngoing: true,
    title: "Reading financial markets",
    description: "Strategy, psychology, policy and risk.",
    tags: ["Market research", "Policy & economic analysis", "Risk frameworks"],
    href: "/journey#chapter-02",
  },
  {
    id: "EXP-05",
    status: "ONGOING",
    isOngoing: true,
    title: "AI as a product-design partner",
    description: "Using AI across design, discovery, data and marketing.",
    tags: ["Claude", "ChatGPT", "Figma"],
    href: "/contact",
  },
  {
    id: "EXP-06",
    status: "ONGOING",
    isOngoing: true,
    title: "Software thinking on a mango farm",
    description:
      "Segmentation, retention and branding — applied to agriculture.",
    tags: ["Instagram", "Customer lists & segmentation", "Packaging design"],
    href: "/journey#chapter-06",
  },
];

export const LAB_CROSS_LINKS = [
  {
    eyebrow: "WHAT CHANGED OVER TIME",
    title: "Progress log",
    href: "/journey#chapter-07",
  },
  {
    eyebrow: "WHAT THESE BUILT",
    title: "Skills",
    href: "/skills",
  },
  {
    eyebrow: "WHAT I'M EXPLORING",
    title: "Now",
    href: "/now",
  },
];
