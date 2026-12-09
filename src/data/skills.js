export const SKILLS_PAGE = {
  breadcrumb: "Skills",
  eyebrow: "SKILLS & TECHNOLOGY",
  titleTop: "What I know,",
  titleAccent: "and how I know it.",
  lead: "Most of these skills were learned because a venture needed them. Each shows how I work with it: what I do myself, what I lead strategically, what my engineering teams build, and what I'm learning right now.",
};

export const SKILL_CLASSIFICATIONS = [
  {
    id: "all",
    label: "All classifications",
    dotClass: null,
  },
  {
    id: "strategic",
    label: "Strategic expertise",
    badgeText: "• STRATEGIC EXPERTISE",
    dotClass: "bg-primary",
    textClass: "text-primary",
    description: "I set direction and make the decisions.",
  },
  {
    id: "hands-on",
    label: "Hands-on",
    badgeText: "• HANDS-ON",
    dotClass: "bg-on-surface-variant",
    textClass: "text-secondary",
    description: "I do this work myself, regularly.",
  },
  {
    id: "working",
    label: "Working knowledge",
    badgeText: "• WORKING KNOWLEDGE",
    dotClass: "bg-secondary",
    textClass: "text-outline",
    description: "Enough depth to direct, review and challenge.",
  },
  {
    id: "team-led",
    label: "Team-led",
    badgeText: "• TEAM-LED",
    dotClass: "bg-outline",
    textClass: "text-outline",
    description: "Used by engineering teams under my product leadership.",
  },
  {
    id: "learning",
    label: "Currently learning",
    badgeText: "• CURRENTLY LEARNING",
    dotClass: "bg-primary/70",
    textClass: "text-primary",
    description: "Actively studying and experimenting.",
  },
];

export const SKILL_LEGEND_ITEMS = [
  {
    label: "• STRATEGIC EXPERTISE",
    colorClass: "text-primary",
    description: "I set direction and make the decisions.",
  },
  {
    label: "• HANDS-ON",
    colorClass: "text-on-surface-variant",
    description: "I do this work myself, regularly.",
  },
  {
    label: "• WORKING KNOWLEDGE",
    colorClass: "text-secondary",
    description: "Enough depth to direct, review and challenge.",
  },
  {
    label: "• TEAM-LED",
    colorClass: "text-outline",
    description: "Used by engineering teams under my product leadership.",
  },
  {
    label: "• CURRENTLY LEARNING",
    colorClass: "text-primary",
    description: "Actively studying and experimenting.",
  },
];

export const SKILL_AREAS = [
  {
    id: "product-strategy",
    title: "Product & Technology Strategy",
    description: "Turning ideas into products people use.",
    skills: [
      { name: "Product strategy", classification: "strategic" },
      { name: "Product management", classification: "strategic" },
      { name: "Feature planning & specifications", classification: "hands-on" },
      { name: "User journey mapping", classification: "hands-on" },
      { name: "Product research", classification: "hands-on" },
      { name: "Systems thinking", classification: "strategic" },
      { name: "Software architecture planning", classification: "working" },
      { name: "Analytics architecture", classification: "working" },
      { name: "Product monetisation", classification: "strategic" },
      { name: "Product-market validation", classification: "hands-on" },
      { name: "Business process automation", classification: "working" },
      { name: "Managing digital enterprises", classification: "strategic" },
      { name: "Technology entrepreneurship", classification: "strategic" },
    ],
  },
  {
    id: "design-creative",
    title: "Design & Creative",
    description: "Figma-first product and brand design.",
    skills: [
      { name: "Figma", classification: "hands-on" },
      { name: "Wireframing", classification: "hands-on" },
      { name: "UI/UX planning", classification: "hands-on" },
      { name: "Design systems", classification: "working" },
      { name: "User flows", classification: "hands-on" },
      { name: "Marketing creative direction", classification: "hands-on" },
      { name: "Brand development", classification: "hands-on" },
      { name: "Video editing", classification: "hands-on" },
    ],
  },
  {
    id: "ai-data",
    title: "AI & Data",
    description:
      "Applied AI, data strategy and personalisation — from the product side.",
    skills: [
      { name: "AI product strategy", classification: "strategic" },
      { name: "AI coding agents & prototyping", classification: "hands-on" },
      { name: "ChatGPT & Claude", classification: "hands-on" },
      { name: "Prompt engineering", classification: "hands-on" },
      { name: "AI-assisted research", classification: "hands-on" },
      { name: "Agentic workflow planning", classification: "learning" },
      { name: "Recommendation system strategy", classification: "learning" },
      { name: "Personalisation systems", classification: "learning" },
      { name: "Data collection planning", classification: "hands-on" },
      { name: "Audience segmentation", classification: "hands-on" },
      { name: "Product analytics", classification: "working" },
      { name: "AdTech data requirements", classification: "learning" },
      { name: "AI analytics", classification: "learning" },
      { name: "Statistics for management", classification: "working" },
      { name: "Business research methods", classification: "working" },
      { name: "Data management & analysis", classification: "learning" },
      { name: "Data visualisation", classification: "learning" },
      {
        name: "Machine learning applications for business",
        classification: "learning",
      },
      { name: "Big data & cloud computing", classification: "learning" },
      { name: "Industry 4.0 & connected systems", classification: "learning" },
    ],
  },
  {
    id: "business-finance",
    title: "Business & Finance",
    description: "Models, money and the decisions behind them.",
    skills: [
      { name: "Business model development", classification: "strategic" },
      { name: "Startup strategy", classification: "strategic" },
      { name: "Financial modelling", classification: "hands-on" },
      { name: "Financial planning", classification: "hands-on" },
      {
        name: "Cost analysis & expense optimisation",
        classification: "hands-on",
      },
      { name: "Revenue modelling", classification: "hands-on" },
      { name: "Pricing strategy", classification: "hands-on" },
      { name: "Unit economics", classification: "working" },
      { name: "Market research", classification: "hands-on" },
      {
        name: "Investment analysis & capital allocation",
        classification: "hands-on",
      },
      { name: "Fundraising preparation", classification: "hands-on" },
      { name: "Financial accounting & reporting", classification: "working" },
      { name: "Managerial economics", classification: "working" },
      { name: "Corporate finance", classification: "learning" },
      {
        name: "Macroeconomic environment of business",
        classification: "working",
      },
      { name: "Strategy formulation & execution", classification: "strategic" },
      {
        name: "Business models for the digital economy",
        classification: "strategic",
      },
      { name: "Innovation & IP management", classification: "learning" },
      { name: "Legal aspects of business", classification: "learning" },
      { name: "Business operations", classification: "strategic" },
    ],
  },
  {
    id: "marketing-growth",
    title: "Marketing & Growth",
    description: "Communities, brands and campaigns that compound.",
    skills: [
      { name: "Community-led growth", classification: "strategic" },
      { name: "Sponsorship development", classification: "hands-on" },
      { name: "Digital marketing", classification: "hands-on" },
      {
        name: "Social media & Instagram marketing",
        classification: "hands-on",
      },
      { name: "Content strategy", classification: "hands-on" },
      { name: "Campaign planning", classification: "hands-on" },
      { name: "Customer retention", classification: "hands-on" },
      { name: "CRM strategy", classification: "working" },
      { name: "Event promotion", classification: "hands-on" },
      { name: "Influencer & creator marketing", classification: "hands-on" },
      { name: "Lead generation", classification: "hands-on" },
      { name: "AdTech strategy", classification: "learning" },
      { name: "Marketing management", classification: "hands-on" },
      { name: "Services marketing", classification: "working" },
      { name: "Digital consumer behaviour", classification: "hands-on" },
    ],
  },
  {
    id: "leadership-operations",
    title: "Leadership & Operations",
    description: "Teams, partners and execution.",
    skills: [
      { name: "Team building & hiring", classification: "strategic" },
      { name: "Talent identification & mentoring", classification: "hands-on" },
      { name: "Cross-functional coordination", classification: "hands-on" },
      { name: "Event & tournament operations", classification: "hands-on" },
      { name: "Business partnerships", classification: "hands-on" },
      { name: "Vendor management", classification: "hands-on" },
      {
        name: "Stakeholder & client communication",
        classification: "hands-on",
      },
      { name: "Supply & delivery logistics", classification: "hands-on" },
      { name: "Technology leadership", classification: "hands-on" },
      { name: "Managing a digital workforce", classification: "hands-on" },
      {
        name: "Business & corporate communication",
        classification: "hands-on",
      },
    ],
  },
  {
    id: "tools-myself",
    title: "Tools I Use Myself",
    description: "Technical tools I personally work with.",
    skills: [
      { name: "Figma", classification: "hands-on" },
      { name: "Claude & AI coding agents", classification: "hands-on" },
      { name: "ChatGPT", classification: "hands-on" },
      { name: "Postman (API testing)", classification: "hands-on" },
      { name: "WordPress", classification: "hands-on" },
      { name: "REST APIs (reading & testing)", classification: "working" },
    ],
  },
  {
    id: "teams-led",
    title: "Products & Teams I've Led",
    description: "The stack my engineering teams build on.",
    skills: [
      { name: "JavaScript", classification: "team-led" },
      { name: "TypeScript", classification: "team-led" },
      { name: "Node.js", classification: "team-led" },
      { name: "Express", classification: "team-led" },
      { name: "Next.js", classification: "team-led" },
      { name: "React", classification: "team-led" },
      { name: "React Native", classification: "team-led" },
      { name: "MongoDB", classification: "team-led" },
      { name: "Redis", classification: "team-led" },
      { name: "Socket.IO", classification: "team-led" },
      { name: "AWS (S3, SES, Amplify)", classification: "team-led" },
      { name: "Razorpay payments", classification: "team-led" },
      { name: "GitHub workflows", classification: "team-led" },
    ],
  },
  {
    id: "technical-experiments",
    title: "Technical Experiments",
    description: "Curiosity projects outside the day job.",
    skills: [
      { name: "Game modification", classification: "hands-on" },
      { name: "IoT & home automation", classification: "hands-on" },
      { name: "Industrial electrical motors", classification: "working" },
      { name: "AI-assisted web applications", classification: "hands-on" },
      { name: "Financial market research", classification: "hands-on" },
    ],
  },
];

export const KNOWLEDGE_MAP_DETAIL = {
  area: "Product",
  sparked: "Every earlier chapter converging on one opportunity.",
  developed: "Product vision, specs and roadmap for PlaytPlus.",
  shaped: "The hub where community, marketing, operations and data meet.",
  connectsTo: [
    "Communities",
    "Marketing",
    "Design",
    "Data",
    "Operations",
    "Business Strategy",
  ],
  link: {
    label: "PlaytPlus",
    href: "/journey#chapter-07",
  },
};

export const KNOWLEDGE_TRAJECTORIES = [
  {
    steps: "Esports → Marketing → Community Building → ",
    highlight: "PlaytPlus",
  },
  {
    steps: "Agriculture → Customer Retention → Branding → ",
    highlight: "Commerce",
  },
  {
    steps: "Financial Markets → Risk → Business Models → ",
    highlight: "Capital Allocation",
  },
  {
    steps: "Game Modification → Software Curiosity → UX → ",
    highlight: "Product Design",
  },
  {
    steps: "PlaytPlus → Data Strategy → Recommendation Systems → ",
    highlight: "AI Workflows",
  },
];

export const SKILL_EVOLUTION = [
  {
    number: "01",
    title: "Esports",
    description: "Strategy & split-second decisions",
    isCurrent: false,
  },
  {
    number: "02",
    title: "Community",
    description: "Audiences that stay",
    isCurrent: false,
  },
  {
    number: "03",
    title: "Marketing",
    description: "Brands, sponsors, campaigns",
    isCurrent: false,
  },
  {
    number: "04",
    title: "Operations",
    description: "Events, farms, logistics",
    isCurrent: false,
  },
  {
    number: "05",
    title: "Product",
    description: "Design, specs, teams",
    isCurrent: false,
  },
  {
    number: "06",
    title: "AI & Data",
    description: "Intelligence layer",
    isCurrent: true,
  },
];

export const SKILLS_CROSS_LINKS = [
  {
    eyebrow: "SKILLS IN PRACTICE",
    title: "The Lab",
    href: "/lab",
  },
  {
    eyebrow: "WHERE I APPLIED THEM",
    title: "Experience",
    href: "/work",
  },
  {
    eyebrow: "WHAT'S NEXT",
    title: "Learning now",
    href: "/now",
  },
];
