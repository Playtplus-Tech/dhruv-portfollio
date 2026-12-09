import { COMPANY_LOGOS, PORTRAIT_IMAGES } from "@/data/site-images";

export const HOME_HERO = {
  status: {
    prefix: "BUILDING",
    venture: "PLAYTPLUS",
    credential: "EXECUTIVE MBA IN TECHNOLOGY, IIT JODHPUR",
  },
  firstName: "Dhruvrajsinh",
  lastName: "Parmar",
  roleStrip: ["FOUNDER", "OPERATOR", "PRODUCT THINKER", "LIFELONG LEARNER"],
  statementLines: ["Curiosity led me into", "different industries."],
  statementAccent: "Building things made me stay.",
  leadCopy:
    "From professional esports and community building to agriculture, business strategy, software products and AI, I have spent years learning how different industries work — and building ways to make them work better.",
  actions: {
    primary: { label: "Explore my journey", href: "#journey" },
    secondary: { label: "See what I'm building", href: "#ventures" },
    tertiary: { label: "Connect with me", href: "/contact" },
  },
  investorLinks: [
    { label: "VENTURES", href: "/ventures" },
    { label: "WORK OVERVIEW", href: "/work" },
    { label: "RECOGNITION", href: "#recognition" },
  ],
  portrait: {
    ...PORTRAIT_IMAGES.home,
    alt: "Portrait of Dhruvrajsinh Parmar, Founder of PlaytPlus",
    badge: "FOUNDER, PLAYTPLUS",
    stats: [
      { label: "BASED IN", value: "Mumbai, India", tabular: false },
      { label: "BUILDING", value: "PlaytPlus", tabular: false },
      { label: "VENTURES", value: "3 Led", tabular: true },
      { label: "PATH", value: "Esports → Startups", tabular: false },
    ],
  },
};

export const CREDENTIALS_TICKER = [
  { label: "FOUNDER · PLAYTPLUS", isGold: true },
  { label: "FEATURED · SILICONINDIA OCT 2026", isGold: false },
  { label: "TOP 300 ASIA · PUBG MOBILE", isGold: false },
  { label: "40,000-MEMBER ESPORTS COMMUNITY", isGold: false },
  { label: "1,000+ TOURNAMENTS", isGold: false },
];

export const EVIDENCE_METRICS = [
  {
    eyebrow: "PLAYTPLUS",
    value: "Thousands",
    label: "Users acquired on PlaytPlus",
    period: "Since launch · March 2026",
    context:
      "Organic and community-led growth across Mumbai and regional esports brackets.",
  },
  {
    eyebrow: "NOX OFFICIAL",
    value: "40,000",
    label: "Discord community members",
    period: "Community built",
    context:
      "Built from scratch through structured scrims, tournaments, and community moderation.",
  },
  {
    eyebrow: "NOX OFFICIAL",
    value: "1M+",
    label: "Gamers reachable through the wider network",
    period: "Network reach",
    context:
      "Combined reach across partner clans, tournament organisers, and regional servers.",
  },
  {
    eyebrow: "COMPETITIVE ESPORTS",
    value: "1,000+",
    label: "Esports tournaments competed in",
    period: "From 2018",
    context:
      "Years of high-pressure team play that later informed PlaytPlus tournament tooling.",
  },
  {
    eyebrow: "COMPETITIVE ESPORTS",
    value: "Top 300",
    label: "PUBG Mobile ranking in Asia",
    period: "Seasons 3–5 · 2018–2019",
    context:
      "Consistent top-tier Asia leaderboard placement across consecutive competitive seasons.",
  },
  {
    eyebrow: "NOX OFFICIAL",
    value: "₹5 Lakh",
    label: "Single commercial deal",
    period: "Esports era",
    context:
      "Negotiated and delivered end-to-end commercial sponsorship and tournament activation.",
  },
  {
    eyebrow: "FRONTROW",
    value: "50+",
    label: "Students mentored",
    period: "Mentorship tenure",
    context:
      "Taught game sense, team coordination, and structured review to aspiring players.",
  },
  {
    eyebrow: "PLAYTPLUS",
    value: "15",
    label: "Organisers onboarded in seven weeks",
    period: "3 Mar – 18 Apr 2026",
    context:
      "Early supply-side traction validating PlaytPlus event and venue workflows.",
  },
];

export const HOME_STEPPER_CHAPTERS = [
  {
    id: "01",
    navLabel: "Experimenter",
    eyebrow: "01 · EARLY YEARS",
    title: "The Experimenter",
    subtitle: "Curiosity & early builds",
    copy: "Taking apart software, experimenting with digital tools, and learning how systems work by building small projects from scratch.",
    highlights: [
      "First digital experiments",
      "Self-taught web & tooling",
      "Pattern recognition across domains",
    ],
    skills: ["Curiosity", "Systems thinking", "Rapid prototyping"],
  },
  {
    id: "02",
    navLabel: "Market Student",
    eyebrow: "02 · MARKETS & ANALYSIS",
    title: "The Market Student",
    subtitle: "Financial markets & risk",
    copy: "Studying price action, macro trends, and risk management — learning how incentives and capital allocation shape real businesses.",
    highlights: [
      "Capital allocation discipline",
      "Risk-reward frameworks",
      "Unit economics intuition",
    ],
    skills: ["Financial modelling", "Risk analysis", "Decision frameworks"],
  },
  {
    id: "03",
    navLabel: "Competitive Gamer",
    eyebrow: "03 · 2018 – 2020",
    title: "The Competitive Gamer",
    subtitle: "PUBG Mobile Asia Top 300",
    copy: "Competing across 1,000+ esports tournaments, reaching Top 300 in Asia across Seasons 3–5, and learning high-pressure team execution.",
    highlights: [
      "Top 300 PUBG Mobile in Asia",
      "1,000+ tournaments competed in",
      "High-tempo squad leadership",
    ],
    skills: ["Leadership", "Competitive strategy", "Team coordination"],
  },
  {
    id: "04",
    navLabel: "Community Builder",
    eyebrow: "04 · ESPORTS ERA",
    title: "The Community Builder",
    subtitle: "Nox Official",
    copy: "Turning a competitive squad into a 40,000-member Discord community with 1M+ wider network reach and commercial sponsorships.",
    highlights: [
      "40,000 Discord community members",
      "1M+ wider network reach",
      "₹5 Lakh single commercial deal",
    ],
    skills: ["Community-led growth", "Sponsorship sales", "Event operations"],
  },
  {
    id: "05",
    navLabel: "Mentor",
    eyebrow: "05 · MENTORSHIP",
    title: "The Mentor",
    subtitle: "FrontRow",
    copy: "Mentoring 50+ students in structured gameplay, communication, and competitive discipline — turning tacit experience into teachable frameworks.",
    highlights: [
      "50+ students mentored",
      "Structured curriculum design",
      "1-on-1 coaching",
    ],
    skills: ["Coaching", "Communication", "Curriculum design"],
  },
  {
    id: "06",
    navLabel: "Operator",
    eyebrow: "06 · 2021 – PRESENT",
    title: "The Operator",
    subtitle: "Anidhra Farms",
    copy: "Growing a father-and-son family farm into a direct-to-consumer Kesar mango brand built around seasonal harvests and repeat customer trust.",
    highlights: [
      "D2C Kesar mango brand",
      "End-to-end supply chain",
      "High customer retention",
    ],
    skills: ["Operations", "D2C brand", "Supply chain"],
  },
  {
    id: "07",
    navLabel: "Product Builder",
    eyebrow: "07 \u00A0·\u00A0 2024 – PRESENT",
    title: "The Product Builder",
    subtitle: "PlaytPlus",
    copy: "Founding PlaytPlus, learning product design in Figma, bringing engineering in-house, and launching to thousands of users.",
    highlights: [
      "Launched March 2026",
      "Thousands of users acquired",
      "15 organisers onboarded in seven weeks",
      "Featured in SiliconIndia, October 2026",
    ],
    skills: ["Product strategy", "Figma", "Team building"],
  },
  {
    id: "08",
    navLabel: "Next Chapter",
    eyebrow: "08 · 2026 →",
    title: "The Next Chapter",
    subtitle: "AI, data & connected platforms",
    copy: "Building the intelligence layer: audience data, recommendation systems, AdsViv, and AI agents that take real work off organisers and venue owners.",
    highlights: [
      "Playt AI assistant in exploration",
      "AdsViv AI advertising engine",
      "Discovery & recommendation data strategy",
    ],
    skills: ["AI product strategy", "Recommendation systems", "AdTech"],
  },
];

export const HOME_VENTURES = {
  featured: {
    eyebrow: "FOUNDER & DIRECTOR · 2024 – PRESENT",
    title: "PlaytPlus",
    description:
      "A community-driven event discovery, venue listing and management platform built for real-world gatherings, esports and venues.",
    href: "/ventures",
    logoSrc: COMPANY_LOGOS.playtplus,
    logoAlt: "PlaytPlus logo",
    fallbackText: "P+",
    stats: [
      { label: "Users acquired", value: "Thousands" },
      { label: "Organisers in 7 weeks", value: "15" },
      { label: "Event categories validated", value: "3" },
      { label: "Public launch", value: "Mar 2026" },
    ],
  },
  secondary: [
    {
      id: "nox",
      variant: "dark",
      eyebrow: "FOUNDER · ESPORTS ERA – PRESENT",
      title: "Nox Official",
      description:
        "From a competitive squad to an esports and community organisation.",
      status: "PAUSED BY DESIGN · RETURNING ON PLAYTPLUS",
      href: "/ventures",
      logoSrc: COMPANY_LOGOS.nox,
      logoAlt: "Nox Official logo",
      fallbackText: "NX",
      stats: [
        { label: "Discord members", value: "40K" },
        { label: "Network reach", value: "1M+" },
      ],
    },
    {
      id: "anidhra",
      variant: "light",
      eyebrow: "OWNER & OPERATOR · 2021 – PRESENT",
      title: "Anidhra Farms",
      description:
        "A father-and-son family business, grown into a direct-to-consumer Kesar mango brand.",
      status: "SEASONAL · BUILT AROUND THE SUMMER HARVEST",
      href: "/ventures",
      logoSrc: COMPANY_LOGOS.anidhra,
      logoAlt: "Anidhra Farms logo",
      fallbackText: "AF",
      stats: [
        { label: "Signature mango", value: "Kesar" },
        { label: "Business model", value: "D2C" },
      ],
    },
  ],
};

export const HOME_SELECTED_WORK = [
  {
    eyebrow: "HEALTHTECH",
    title: "Emergency Response Platform",
    description:
      "Refining the business model of a smart emergency-response platform built around the golden hour.",
    role: "Business & product strategy advisor",
    isLive: false,
    href: "/work",
  },
  {
    eyebrow: "PLAYTPLUS · PRODUCT",
    title: "Venue listing & onboarding",
    description:
      "Designing how venues list and structure their spaces on PlaytPlus.",
    role: "Product lead & designer",
    isLive: true,
    href: "/work",
  },
  {
    eyebrow: "DIGITAL MARKETING",
    title: "Digital Marketing Agency",
    description:
      "Restructuring costs and modernising operations for a digital marketing business.",
    role: "Financial & operations advisor",
    isLive: false,
    href: "/work",
  },
  {
    eyebrow: "PLAYTPLUS · PRODUCT",
    title: "Esports tournament experience",
    description:
      "Bringing a decade of competitive experience into tournament and bracket tooling.",
    role: "Product lead & designer",
    isLive: true,
    href: "/work",
  },
  {
    eyebrow: "PHARMACEUTICAL EXPORTS",
    title: "Pharmaceutical Exporter",
    description:
      "Building the digital infrastructure and lead engine for a pharmaceutical exporter.",
    role: "Digital, marketing & product advisor",
    isLive: false,
    href: "/work",
  },
  {
    eyebrow: "FASHION",
    title: "Fashion Label",
    description:
      "Helping a fashion label go from founder idea to brand, plan and growth strategy.",
    role: "Early brand & business advisor",
    isLive: false,
    href: "/work",
  },
];

export const HOME_SKILLS_DEPTH = [
  { name: "Product strategy", level: "STRATEGIC EXPERTISE" },
  { name: "Figma", level: "HANDS-ON" },
  { name: "AI product strategy", level: "STRATEGIC EXPERTISE" },
  { name: "Business model development", level: "STRATEGIC EXPERTISE" },
  { name: "Financial modelling", level: "HANDS-ON" },
  { name: "Community-led growth", level: "STRATEGIC EXPERTISE" },
  { name: "Team building & hiring", level: "STRATEGIC EXPERTISE" },
  { name: "AI coding agents & prototyping", level: "HANDS-ON" },
];

export const HOME_LEARNING_ITEMS = [
  { title: "AI analytics", context: "AI as a product-design partner" },
  { title: "Recommendation systems", context: "PlaytPlus discovery" },
  { title: "Agentic AI", context: "Playt AI concept" },
  { title: "AdTech", context: "AdsViv" },
  { title: "Financial modelling", context: "Reading financial markets" },
  { title: "Product data architecture", context: "Venue data model" },
  { title: "Software automation", context: "Meal planner build" },
  { title: "IoT", context: "IoT & automation" },
  { title: "Emerging business models", context: "Advisory work" },
];

export const HOME_LAB_FEATURED = {
  eyebrow: "FROM THE LAB · EXP-01",
  status: "SHIPPED",
  title: "An AI-built meal-planning app",
  description: "From idea to a working web app with AI coding tools.",
  steps: [
    { label: "Use case", isFinal: false },
    { label: "Research", isFinal: false },
    { label: "Requirements", isFinal: false },
    { label: "AI-assisted build", isFinal: false },
    { label: "Usable application", isFinal: true },
  ],
  ctaLabel: "Read the experiment",
  href: "/lab",
};

export const HOME_NOW_ITEMS = [
  {
    title: "Building PlaytPlus",
    description:
      "Venue management tools (venue listing is live), real-world sports events, role-based access and marketing infrastructure.",
  },
  {
    title: "Financial modelling for PlaytPlus",
    description:
      "The operating and financial model: revenue streams, unit economics and growth scenarios.",
  },
  {
    title: "Preparing the venue CRM & premium tools",
    description: "Planned for December 2026.",
  },
  {
    title: "Product data strategy",
    description:
      "What PlaytPlus captures, and how it powers discovery and analytics.",
  },
  {
    title: "AI analytics & AI-assisted operations",
    description: "Where AI can take real work off organisers and venue owners.",
  },
  {
    title: "AdsViv & recommendations",
    description:
      "AdsViv, an AI-powered advertising tool and algorithm, and the discovery engine behind it.",
  },
];

export const HOME_ESSAYS = [
  { title: "Why I started PlaytPlus", readTime: "3 min read" },
  { title: "What competitive esports taught me", readTime: "2 min read" },
  {
    title: "What running a mango farm taught me about business",
    readTime: "2 min read",
  },
  {
    title: "Leading a technology company as a product-first founder",
    readTime: "2 min read",
  },
];

export const HOME_CONTACT_TOPICS = [
  "Investment discussions",
  "Startup partnerships",
  "Product strategy",
  "Business model refinement",
  "AI product opportunities",
  "EventTech & AdTech",
  "Growth & marketing",
  "Advisory work",
];
