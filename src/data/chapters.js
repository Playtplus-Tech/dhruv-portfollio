import { PORTRAIT_IMAGES } from "@/data/site-images";

export const JOURNEY_HERO = {
  breadcrumb: "Journey",
  eyebrow: "MY JOURNEY",
  titleTop: "An unconventional",
  titleStart: "path, ",
  titleAccent: "walked on purpose.",
  lead: "Each chapter below explains what happened, why I made the decision, what I learned and what came next. None of it was random — every phase built a capability the next one needed.",
  portrait: {
    ...PORTRAIT_IMAGES.journey,
    alt: "Dhruvrajsinh Parmar",
    caption: "EIGHT CHAPTERS · INDUSTRY → STARTUPS",
  },
};

export const CHAPTERS = [
  {
    id: "chapter-01",
    number: "01",
    navLabel: "Experimenter",
    eyebrow: "CHAPTER 01 \u00A0 INDUSTRY",
    title: "The Experimenter",
    subtitle: "Learning how machines work",
    paragraphs: [
      "My curiosity has always started with one question: how does this actually work? I wanted to understand machines, and I learned fastest when I could see the system working in front of me.",
      "At Om Sai Electricals I completed a two-month internship studying industrial electrical motors and machinery, including motors used in ONGC oil-rig applications. I learned how heavy electrical systems are specified, maintained and repaired, and how disciplined maintenance keeps critical systems running.",
      "An industrial visit to Tata's Trombay Power Station showed the same principles at national scale. It set a pattern that still defines how I work: learn the fundamentals properly, then go and test them in the real world.",
    ],
    links: [],
    achievements: [
      "Two-month industrial internship at Om Sai Electricals",
      "Hands-on exposure to ONGC oil-rig motor applications",
      "Industrial visit to Tata Trombay Power Station",
    ],
    skills: [
      "Industrial electrical systems",
      "Motor maintenance",
      "Systems thinking",
      "Self-directed learning",
    ],
    mastered: "Mastered complex industrial systems quickly, on the job.",
    carriedForward:
      "Comfort with unfamiliar, technical environments — and the confidence to learn on the job.",
  },
  {
    id: "chapter-02",
    number: "02",
    navLabel: "Market Student",
    eyebrow: "CHAPTER 02 \u00A0 FINANCIAL MARKETS",
    title: "The Market Student",
    subtitle: "Reading markets, and the people in them",
    paragraphs: [
      "Machines run on physics; businesses run on incentives. Financial markets were where I first studied that second system seriously — how government policy, business fundamentals and human emotion combine into a price.",
      "I spent years studying market behaviour, trader psychology, risk and reward, and capital allocation — and applied it with real discipline.",
      "Markets taught me to separate a good story from a good business, to size risk before chasing reward, and to pay close attention to how people actually behave under pressure. Every company I have built since has borrowed from those lessons.",
    ],
    links: [],
    achievements: [
      "Years of disciplined market study",
      "Risk-first decision-making",
    ],
    skills: [
      "Market analysis",
      "Risk management",
      "Capital allocation",
      "Behavioural economics",
      "Business fundamentals",
    ],
    mastered:
      "Built a disciplined, risk-first process in a fast-moving environment.",
    carriedForward:
      "A financial lens on every decision: incentives, downside, and capital efficiency.",
  },
  {
    id: "chapter-03",
    number: "03",
    navLabel: "Competitive Gamer",
    eyebrow: "CHAPTER 03 \u00A0 2018 ONWARD",
    title: "The Competitive Gamer",
    subtitle: "Leading under pressure",
    paragraphs: [
      "Around 2018 I entered competitive esports and played PUBG Mobile at a professional level. Across seasons 3 to 5 I ranked among the Top 300 players in Asia, and over the following years I competed in more than 1,000 tournaments.",
      "I usually played as in-game leader — the person responsible for reading the map, making rotation calls and keeping four people aligned with seconds to decide. I competed in brand-backed tournaments including POCO and PVR events.",
      "Elite esports is an unusually honest teacher. Every decision is measured, every match can be replayed and studied, and leadership is earned in the moment. It trained the skills I now use as a founder: fast decisions with incomplete information, clear communication, and staying calm when plans change.",
    ],
    links: [
      {
        label: "Continue to The Community Builder",
        href: "#chapter-04",
        icon: "arrow",
      },
    ],
    achievements: [
      "Top 300 in Asia, PUBG Mobile seasons 3–5",
      "1,000+ tournaments competed in",
      "Competed in POCO and PVR tournaments",
      "In-game leader across competitive lineups",
    ],
    skills: [
      "Strategic thinking",
      "Rapid decision-making",
      "Team coordination",
      "Leadership under pressure",
      "Competitive analysis",
    ],
    mastered:
      "Sustained elite performance across more than 1,000 competitions in a fast-growing industry.",
    carriedForward:
      "Leadership under pressure, and a deep, first-hand understanding of gaming communities.",
  },
  {
    id: "chapter-04",
    number: "04",
    navLabel: "Community Builder",
    eyebrow: "CHAPTER 04 \u00A0 ESPORTS ERA",
    title: "The Community Builder",
    subtitle: "Building Nox Official",
    paragraphs: [
      "Nox Official started as a team and grew into an esports and community organisation. It fielded lineups in PUBG Mobile, Free Fire, Call of Duty Mobile and Valorant, supported by graphic designers, 3D artists, tournament staff, moderators, marketers and creators.",
      "The community reached 40,000 Discord members, with access to a wider network of more than a million gamers. We organised 20–30 events and tournaments and scheduled hundreds of matches every day. We ran campaigns and activations with national consumer brands, telecom and gaming platforms, and streaming and tournament partners — and one commercial deal alone was worth ₹5 lakh.",
      "I took on every role the organisation needed, including esports commentary. Two players I personally mentored went on to compete at national level. Running Nox showed me a clear opportunity: bring communities, tournaments, ticketing and sponsors together on one platform. That insight later became PlaytPlus. Today Nox is paused by design, ready to return as a community built on PlaytPlus.",
    ],
    links: [
      {
        label: "Nox Official venture",
        href: "/ventures#nox-official",
        icon: "arrow",
      },
    ],
    achievements: [
      "Grew the Discord community to 40,000 members",
      "1M+ gamers reachable through the wider network",
      "20–30 events and tournaments organised",
      "₹5 lakh single commercial deal",
      "Two mentored players reached national-level competition",
    ],
    skills: [
      "Community building",
      "Sponsorship development",
      "Event & tournament operations",
      "Brand partnerships",
      "Team building",
      "Talent development",
    ],
    mastered:
      "Built commercial partnerships early, as India's esports sponsorship market was taking shape.",
    carriedForward:
      "How communities actually form, retain and monetise — the foundation of PlaytPlus.",
  },
  {
    id: "chapter-05",
    number: "05",
    navLabel: "Mentor",
    eyebrow: "CHAPTER 05 \u00A0 FRONTROW",
    title: "The Mentor",
    subtitle: "Teaching what I had learned",
    paragraphs: [
      "At FrontRow I moved from practising a craft to teaching it. As an esports, marketing and content mentor I worked with more than 50 students on esports fundamentals, gaming strategy, responsible gaming, content creation, video editing and brand building.",
      "Teaching forced clarity. To explain what wins team fights, or what makes a creator's channel grow, I turned instinct into frameworks. Working alongside a growing education company and its leadership team also gave me a close view of how a venture-backed startup scales content, community and operations.",
    ],
    links: [],
    achievements: [
      "50+ students mentored",
      "Responsible-gaming advocacy for young players",
    ],
    skills: [
      "Mentoring",
      "Curriculum delivery",
      "Content strategy",
      "Video editing",
      "Audience behaviour",
      "Communication",
    ],
    mastered:
      "Turned intuitive, high-speed decisions into teachable frameworks.",
    carriedForward:
      "The ability to explain complex ideas simply — to teams, customers and investors.",
  },
  {
    id: "chapter-06",
    number: "06",
    navLabel: "Operator",
    eyebrow: "CHAPTER 06 \u00A0 2021 ONWARD",
    title: "The Operator",
    subtitle: "Anidhra Farms and other people's businesses",
    paragraphs: [
      "Anidhra Farms is a father-and-son family business in Gujarat — a high-density Kesar mango farm and a seasonal business built around the summer harvest. In 2021 I took on its day-to-day operations. I had grown up in the city, so I learned agriculture the practical way: cultivation, Kesar mango characteristics, harvest timing, packaging, logistics and pricing.",
      "Instead of selling only through traditional channels, I built Anidhra Farms into a consumer brand. Instagram marketing, repeat-purchase campaigns and careful packaging turned first-time buyers into returning customers. In the early seasons I personally delivered orders to customers.",
      "In parallel I began helping other businesses grow — refining the business model of a HealthTech emergency-response platform, restructuring costs for a digital marketing agency, guiding a fashion label from concept, and building digital infrastructure for a pharmaceutical exporter.",
    ],
    links: [
      {
        label: "Anidhra Farms venture",
        href: "/ventures#anidhra-farms",
        icon: "arrow",
      },
      {
        label: "Advisory work",
        href: "/work",
        icon: "arrow",
      },
    ],
    achievements: [
      "A Kesar mango brand built on repeat customers",
      "Direct relationships with customers across Gujarat and Maharashtra",
      "Advisory work across HealthTech, marketing, fashion and pharma",
    ],
    skills: [
      "D2C operations",
      "Brand building",
      "Customer retention",
      "Logistics",
      "Pricing",
      "Business consulting",
    ],
    mastered:
      "Learned agriculture from the ground up while running a seasonal, premium-produce business.",
    carriedForward:
      "Trust, retention and brand matter as much in agriculture as they do in software.",
  },
  {
    id: "chapter-07",
    number: "07",
    navLabel: "Product Builder",
    eyebrow: "CHAPTER 07 \u00A0 2024 – PRESENT",
    title: "The Product Builder",
    subtitle: "PlaytPlus",
    paragraphs: [
      "Around 2024 I started building PlaytPlus — one platform for communities, events, ticketing, esports and venues. Early design and development were outsourced. To lead the product properly I taught myself Figma and product design, then progressively brought engineering and design capability in-house.",
      "Today I own the product vision, business model, UI/UX direction, feature specifications, hiring, partnerships, marketing, financial modelling and investor communication, working with a core team of engineers and a designer.",
      "We launched in March 2026 with a focused seven-week validation sprint: 15 organisers ran esports tournaments, college events and comedy shows with digital registration, ticketing and QR passes, and thousands of users have joined since. Since May 2026 we have been back in build mode — venue listing is now live, and we are building venue management tools, real-world sports event tools, role-based access and marketing infrastructure.",
    ],
    links: [
      {
        label: "PlaytPlus venture",
        href: "/ventures#playtplus",
        icon: "arrow",
      },
      {
        label: "playtplus.com",
        href: "https://playtplus.com",
        icon: "external",
        isExternal: true,
      },
    ],
    achievements: [
      "Launched March 2026",
      "Thousands of users acquired",
      "15 organisers onboarded in seven weeks",
      "Featured in SiliconIndia, October 2026",
    ],
    skills: [
      "Product strategy",
      "UI/UX design (Figma)",
      "Hiring",
      "Business modelling",
      "Investor communication",
      "Data strategy",
    ],
    mastered:
      "Leading a technology company as a product-first founder, and building an in-house team to match.",
    carriedForward:
      "A platform that turns a decade of community and operations experience into software.",
  },
  {
    id: "chapter-08",
    number: "08",
    navLabel: "Next Chapter",
    eyebrow: "CHAPTER 08 \u00A0 2026 →",
    title: "The Next Chapter",
    subtitle: "AI, data and connected platforms",
    paragraphs: [
      "My focus now is the intelligence layer: audience data, recommendation systems, AdsViv — an AI-powered advertising tool and algorithm — and AI agents that take real operational work off the plates of organisers and venue owners. Some of it is already shipping, and the rest is in active design. That is exactly where I like to be.",
    ],
    links: [
      {
        label: "What I'm focused on now",
        href: "/now",
        icon: "arrow",
      },
      {
        label: "The Lab",
        href: "/lab",
        icon: "arrow",
      },
    ],
    achievements: [
      "Playt AI assistant in exploration",
      "AdsViv: an AI-powered advertising tool and algorithm",
      "Data strategy for discovery and recommendations",
    ],
    skills: [
      "AI product strategy",
      "Recommendation systems",
      "AdTech",
      "Agentic workflows",
      "Technology strategy",
    ],
    mastered:
      "Turning AI capability into reliable, everyday tools for small businesses.",
    carriedForward: "Still learning. Still building.",
  },
];

export const CHAPTER_EXTRA_LINK = {
  id: "education",
  symbol: "+",
  label: "Education",
  href: "#education",
};

export const JOURNEY_EDUCATION = {
  eyebrow: "EDUCATION & CONTINUED LEARNING",
  titleStart: "Formal study, ",
  titleAccent: "practical first.",
  description:
    "Formal business education gives structure to years of practical operating experience — and practical experience makes the frameworks far more useful.",
  degree: {
    period: "2026 – 2028 (expected)",
    title: "Executive MBA in Technology",
    institution: "Indian Institute of Technology Jodhpur",
    tags: [
      "AI analytics",
      "Technology strategy",
      "Business transformation",
      "Financial strategy",
      "Platform businesses",
    ],
  },
  evolution: [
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
  ],
};

export const JOURNEY_CROSS_LINKS = [
  {
    eyebrow: "WHAT I BUILT",
    title: "Ventures",
    href: "/ventures",
  },
  {
    eyebrow: "WHAT I KNOW",
    title: "Skills map",
    href: "/skills",
  },
  {
    eyebrow: "WHERE IT'S GOING",
    title: "Now & next",
    href: "/now",
  },
];
