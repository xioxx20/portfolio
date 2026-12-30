// src/data/siteData.js

export const globalData = {
  devName: "Xiomara González",
  tagline: "SENIOR WEB DEVELOPER & PRODUCT ENGINEER",
  nav: {
    workLabel: "Work",
    aboutLabel: "About",
    resumeLabel: "Resume",
    resumeUrl: "/resume-xiomara-gonzalez.pdf",
    availableLabel: "Available for remote roles",
    links: [
      { label: "Home", path: "/" },
      { label: "Savvy", path: "/savvy" },
      { label: "FleetSoul", path: "/fleetsoul" },
    ],
  },
  contactSection: {
    pretitle: "04 / CONTACT",
    eyebrowRight: "OPEN TO REMOTE ROLES",
    title: "Let's build something meaningful.",
    footerLeft: "XIOMARA GONZÁLEZ",
    footerRight: "PORTFOLIO / VOL. 01",
  },
  footer: {
    links: [
      { label: "Email", url: "mailto:xygb2@gmail.com", external: true },
      { label: "GitHub", url: "https://github.com/xioxx20", external: true },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/xiomara-gonz%C3%A1lez-barboza/?locale=en-US",
        external: true,
      },
    ],
  },
};

export const homeData = {
  hero: {
    pretitle: "01 / INTRODUCTION",
    badge: "Logic & Rhythm.",
    title: "Engineering digital products with soul.",
    description:
      "Senior Full Stack & Design Engineer — Bridging scalable architecture with human-centered brand experiences.",
    ctaLabel: "View Selected Work",
    ctaTarget: "#case-studies",
    widget: {
      eyebrow: "FIG. 01",
      captionRight: "SIGNAL / FORM",
      labelLeft: "STRUCTURE",
      labelRight: "EXPRESSION",
    },
  },
  dualSection: {
    pretitle: "02 / PROJECT INDEX",
    eyebrowRight: "01–02 / FEATURED PROJECTS",
    title: "Selected Work",
    cards: [
      {
        id: "savvy",
        number: "01",
        theme: "teal",
        eyebrow: "01 / FINTECH PRODUCT",
        title: "Savvy — Credit Matching MVP",
        description:
          "A credit-matching MVP for Costa Rica that calculates Debt-to-Income (DTI) eligibility and compares real loan terms across local banks.",
        tags: ["REACT", "REDUX", "NODE.JS", "UX"],
        image: "/images/savvy-results.png",
        ctaLabel: "Read Case Study",
        link: "/savvy",
      },
      {
        id: "fleetsoul",
        number: "02",
        theme: "terracotta",
        eyebrow: "02 / BRAND & DIGITAL ECOSYSTEM",
        title: "FleetSoul — Café & Sunset Club",
        description:
          "From brand identity to React architecture—a mobile-first digital ecosystem uniting a specialty coffee concept (FleetSoul Café) with open-air sunset DJ sessions (FleetSoul Club).",
        tags: ["DESIGN ENGINEERING", "MOBILE-FIRST", "BRAND ARCHITECTURE"],
        image: "/images/fleetsoul-mockup.png",
        ctaLabel: "Explore Project",
        link: "/fleetsoul",
      },
    ],
  },
  aboutSection: {
    eyebrow: "03 / ABOUT",
    eyebrowRight: "STRUCTURE & EXPRESSION",
    title: "Two Rhythms",
    pillars: [
      {
        number: "01",
        tag: "SYSTEMS / ENGINEERING",
        title: "The Architect",
        description:
          "I build interfaces and the systems behind them. My focus is on accessible React experiences, clear TypeScript architecture, and Node.js services that can grow with the product.",
      },
      {
        number: "02",
        tag: "SONGWRITING, PRODUCTION & DJING",
        title: "The Creator",
        description:
          "Outside of engineering, I write, produce, and mix original songs—and curate melodic & indie house sets under FleetSoul Club. Working with lyrics, sound design, and live transitions teaches me how pacing, texture, and subtle details shape the way people feel an experience.",
      },
    ],
    mediaLinks: [
      {
        statusLabel: "ORIGINAL RELEASE • SONGWRITING & MIX",
        trackTitle: "Xio González — Refugio",
        url: "https://youtu.be/FAPUdpL5HJM?si=wiVsFXq70uRNdJWD",
        badgeRight: "YOUTUBE / 03:58",
      },
      {
        statusLabel: "LIVE DJ SET • PALMARES, CR",
        trackTitle: "FleetSoul Sessions 01 | Sunset Picnic Mix",
        url: "https://youtu.be/-3zcmTM41hE?si=BTORiZ2qwWA8u4pv",
        badgeRight: "YOUTUBE / 01:06:10",
      },
    ],
  },
};

export const caseStudies = {
  savvy: {
    id: "savvy",
    backLabel: "← Back to Work",
    headerContext: "XIOMARA GONZÁLEZ / SELECTED WORK",
    pretitle: "01 / FINTECH PRODUCT & FULL STACK ARCHITECTURE",
    eyebrowRight: "PRODUCT MVP · COSTA RICA",
    title: "Savvy: Transparent Bank Credit Matching",
    subtitle:
      "An 'Airbnb for loans' built for Costa Rica—calculating real Debt-to-Income (DTI) eligibility across local banks to show exact monthly installments, insurance estimates, and approval rules before you apply.",
    meta: [
      { label: "ROLE", value: "Founder & Lead Full Stack Engineer" },
      { label: "STACK", value: "React, Redux, Node.js, MongoDB" },
      { label: "MARKET", value: "Costa Rica (CRC ₡ / USD $)" },
      { label: "STATUS", value: "Private MVP · Demo Walkthrough" },
    ],
    mockup: {
      captionLeft: "FIG. 01 / DTI ELIGIBILITY & BANK COMPARISON (UI IN SPANISH FOR CR MARKET)",
      captionRight: "DESKTOP / MVP",
      image: "/images/savvy-results.png",
    },
    videoSection: {
      pretitle: "02 / INTERACTIVE PRODUCT WALKTHROUGH",
      eyebrowRight: "LIVE FLOW · 60 SEC DEMO",
      title: "See the matching engine in action",
      description:
        "A 1-minute narrated walkthrough demonstrating how a borrower enters their financial profile, how the Node.js engine evaluates bank DTI thresholds in real time, and how qualified leads are generated.",
      // Cuando subas el video a YouTube (No listado), pega aquí solo el ID (ej: "dQw4w9WgXcQ")
      youtubeId: "rpHoxJNZYag",
      placeholderTitle: "Product Walkthrough Video (01:00)",
      placeholderSubtitle: "Narrated demo recording in progress — Full-stack flow from profile input to DTI match.",
    },
    problemSection: {
      pretitle: "03 / ORIGIN STORY & CORE RULE",
      eyebrowRight: "UX RESEARCH → FINANCIAL TRANSPARENCY",
      problem: {
        title: "The Problem",
        description:
          "Born from my own frustration while house-hunting in Costa Rica: comparing loans meant navigating fragmented bank portals, confusing reference rates (TBP/TRI), and hidden insurance fees—or receiving unsolicited sales calls at the wrong time. Borrowers deserve an 'Airbnb for loans' where they know what they qualify for upfront.",
      },
      rule: {
        eyebrow: "ELIGIBILITY ≠ APPROVAL",
        title: "Core Business Rule",
        description:
          "Savvy evaluates net income, existing debt, employment sector, and tenure against each bank's DTI rules to explain why you qualify—or why a ratio is exceeded. Final credit approval always remains with the bank.",
      },
    },
    architectureSection: {
      pretitle: "04 / UX FLOW & ARCHITECTURE",
      eyebrowRight: "PROFILE → DTI ENGINE → LEAD",
      title: "From financial profile to qualified matches",
      steps: [
        {
          number: "01.",
          tag: "ONBOARDING",
          title: "Financial Profile & Search State (Redux)",
          description:
            "Users complete a single-step financial profile (net income in Colones, monthly debts, employment sector, and tenure) paired with loan amount, term, and currency filters.",
        },
        {
          number: "02.",
          tag: "MATCH ENGINE",
          title: "Real-Time DTI & Installment Breakdown",
          description:
            "The matching engine compares options from local banks—flagging DTI limits (e.g., 40.8% vs. 30% max) alongside base payments and insurance.",
        },
        {
          number: "03.",
          tag: "LEAD",
          title: 'Qualified "Me Interesa" Lead Handoff',
          description:
            "Authenticated borrowers can review transparent disclaimers and submit a direct interest request ('Me interesa') once they find a loan that fits their budget.",
        },
      ],
    },
    nextProject: {
      eyebrow: "02 / BRAND & DIGITAL ECOSYSTEM",
      title: "Next Project: FleetSoul Café & Club →",
      link: "/fleetsoul",
    },
  },


  fleetsoul: {
    id: "fleetsoul",
    backLabel: "← Back to Work",
    headerContext: "XIOMARA GONZÁLEZ / SELECTED WORK",
    pretitle: "02 / BRAND DIRECTION & DESIGN ENGINEERING",
    eyebrowRight: "STEALTH MODE · LAUNCHING 2027",
    title: "FleetSoul: One Soul, Two Rhythms",
    subtitle:
      "End-to-end brand identity, art direction, and mobile-first React architecture for a dual-concept lifestyle brand in Costa Rica—uniting a specialty coffee trailer (FleetSoul Café) with open-air sunset DJ sessions (FleetSoul Club).",
    meta: [
      { label: "ROLE", value: "Founder, Creative Director & Frontend Engineer" },
      { label: "STACK", value: "React, React Router, CSS Modules, Vite" },
      { label: "SCOPE", value: "Brand Identity, UI/UX System & Web App" },
      { label: "STATUS", value: "Stealth / Pre-Launch (2027)" },
    ],
    mockup: {
      captionLeft: "FIG. 02 / FLEETSOUL DUAL-EXPERIENCE INTERFACE",
      captionRight: "DESIGN SYSTEM & PROTOTYPE",
      image: "/images/fleetsoul-mockup.png",
    },
    brandSystemSection: {
      pretitle: "02 / VISUAL IDENTITY & DESIGN TOKENS",
      eyebrowRight: "DAYLIGHT PALETTE × GOLDEN HOUR",
      title: "Translating atmosphere into code",
      description:
        "Created the complete visual language from scratch—from the fox emblem and custom illustrations to a contextual color token system that shifts temperature as the day unfolds.",
      colors: [
        { name: "Forest Teal", hex: "#1F7373", role: "Daytime / Café Anchor" },
        { name: "Warm Cream", hex: "#F2EDDC", role: "Editorial Canvas" },
        { name: "Sunset Terracotta", hex: "#D9965B", role: "Golden Hour Accent" },
        { name: "Dusk Clay", hex: "#8C4A4A", role: "Evening / Club Atmosphere" },
      ],
      typography: {
        primary: "Poppins — Clean geometric headings",
        secondary: "Quicksand — Warm, approachable body copy",
      },
      // Puedes usar aquí una composición lado a lado de tus vistas /cafe y /club
      showcaseImages: [
        {
          caption: "FLEETSOUL CAFÉ (/cafe) — Daylight specialty menu & trailer guide",
          image: "/images/fleetsoul-cafe-view.png",
        },
        {
          caption: "FLEETSOUL CLUB (/club) — Dusk melodic sessions & private curation",
          image: "/images/fleetsoul-club-view.png",
        },
      ],
    },
    problemSection: {
      pretitle: "03 / BRAND ARCHITECTURE & CHALLENGE",
      eyebrowRight: "CAFÉ TRAILER × SUNSET SESSIONS",
      problem: {
        title: "The Challenge",
        description:
          "FleetSoul lives across two distinct physical experiences: slow mornings at the specialty coffee trailer (FleetSoul Café) and golden-hour community gatherings with melodic & indie house sets (FleetSoul Club). The digital platform needed to give each sub-brand its own sensory identity without fragmenting the user journey.",
      },
      rule: {
        eyebrow: "ONE SOUL, TWO RHYTHMS",
        title: "Core Architecture Rule",
        description:
          "Instead of separate sites, FleetSoul uses a shared design token system with contextual sub-routes (/cafe and /club)—allowing visitors to explore menus, check trailer locations, or tune into recorded sunset sessions in two taps.",
      },
    },
    architectureSection: {
      pretitle: "04 / UX FLOW & COMPONENT SYSTEM",
      eyebrowRight: "TOKENS → ROUTING → COMMUNITY",
      title: "Built for mobile discovery on the go",
      steps: [
        {
          number: "01.",
          tag: "DESIGN TOKENS",
          title: "Contextual Theme & Sub-Brand Routing",
          description:
            "Structured client-side routing separates FleetSoul Café and FleetSoul Club into dedicated atmospheric spaces while preserving shared navigation, earth-toned palettes, and editorial typography.",
        },
        {
          number: "02.",
          tag: "MOBILE-FIRST",
          title: "Thumb-Friendly Drawer & Field-Guide Layout",
          description:
            "Designed from 375px up with a custom slide-down navigation drawer so guests outdoors or at events can browse schedules, locations, and updates effortlessly.",
        },
        {
          number: "03.",
          tag: "MEDIA & CULTURE",
          title: "Direct Integration with FleetSoul Sessions",
          description:
            "Connects physical picnic gatherings in Palmares with digital archives, embedding curated tracklists and live sunset mixes directly into the community hub.",
        },
      ],
    },
    nextProject: {
      eyebrow: "01 / FINTECH PRODUCT",
      title: "Next Project: Savvy Credit Matching →",
      link: "/savvy",
    },
  },
};
