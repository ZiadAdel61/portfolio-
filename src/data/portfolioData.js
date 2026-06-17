// Single source of truth for the portfolio content.
// The buyer can easily modify this file to customize their entire portfolio.

export const portfolioData = {
  personalInfo: {
    name: "Alex Rivera",
    title: "Senior Frontend Developer & Creative Designer",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400&h=400", // Sleek profile picture
    cvLink: "#", // Add CV/Resume PDF link here
    roles: [
      "Frontend Developer",
      "UI/UX Designer",
      "React Specialist",
      "Creative Thinker"
    ],
    bio: "I craft responsive, pixel-perfect, and modern web interfaces. With 5+ years of experience in translating complex design files into highly interactive and performance-optimized react components, I love building applications that feel fast, clean, and intuitive.",
    socialLinks: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
      dribbble: "https://dribbble.com",
      email: "mailto:alex.rivera@example.com"
    }
  },
  
  statistics: [
    { label: "Years Experience", value: "5+" },
    { label: "Projects Completed", value: "40+" },
    { label: "Happy Clients", value: "25+" },
    { label: "Review Rating", value: "4.9" }
  ],

  // Categorized skills with associated Lucide Icon names
  skills: {
    frontend: [
      { name: "React / Next.js", level: "95%", iconName: "Code2" },
      { name: "JavaScript (ES6+)", level: "90%", iconName: "Layers" },
      { name: "Tailwind CSS", level: "95%", iconName: "Paintbrush" },
      { name: "HTML5 / CSS3", level: "98%", iconName: "Globe" },
      { name: "TypeScript", level: "85%", iconName: "Terminal" },
      { name: "Redux / Zustand", level: "80%", iconName: "Database" }
    ],
    design: [
      { name: "Figma UI/UX", level: "85%", iconName: "Palette" },
      { name: "Responsive Design", level: "95%", iconName: "MonitorSmartphone" },
      { name: "Prototyping", level: "80%", iconName: "Cpu" },
      { name: "Wireframing", level: "90%", iconName: "LayoutGrid" }
    ],
    tools: [
      { name: "Git / GitHub", level: "90%", iconName: "GitBranch" },
      { name: "Vite / Webpack", level: "85%", iconName: "Zap" },
      { name: "REST / GraphQL", level: "88%", iconName: "Network" },
      { name: "Jest / Cypress", level: "75%", iconName: "ShieldCheck" }
    ]
  },

  projects: [
    {
      id: 1,
      title: "Nova SaaS Dashboard",
      description: "A premium analytical dashboard featuring complex chart systems, dynamic filters, dark mode optimization, and real-time metric tracking.",
      category: "Web Dev", // Available: Web Dev, UI/UX, Mobile
      imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800&h=500",
      tags: ["React", "Tailwind CSS", "Recharts", "Framer Motion"],
      githubLink: "https://github.com",
      liveLink: "https://example.com"
    },
    {
      id: 2,
      title: "Vibe Music App UI",
      description: "A gorgeous, user-centered mobile design with smooth transitions, custom audio wave visuals, and immersive blurred glass aesthetics.",
      category: "UI/UX",
      imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800&h=500",
      tags: ["Figma", "UI/UX", "Design System", "Prototyping"],
      githubLink: "https://github.com",
      liveLink: "https://example.com"
    },
    {
      id: 3,
      title: "Zenith Crypto Wallet",
      description: "A secure cross-platform mobile wallet supporting biometric auth, real-time value indexing, and localized transaction notifications.",
      category: "Mobile",
      imageUrl: "https://images.unsplash.com/photo-1621416894569-0f39ed31d247?auto=format&fit=crop&q=80&w=800&h=500",
      tags: ["React Native", "TypeScript", "Tailwind CSS", "Zustand"],
      githubLink: "https://github.com",
      liveLink: "https://example.com"
    },
    {
      id: 4,
      title: "EcoSphere E-Commerce",
      description: "Next-gen green commerce platform incorporating full cart flows, optimized stripe checkout integration, and headless Shopify architecture.",
      category: "Web Dev",
      imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800&h=500",
      tags: ["Next.js", "GraphQL", "Tailwind CSS", "Stripe"],
      githubLink: "https://github.com",
      liveLink: "https://example.com"
    },
    {
      id: 5,
      title: "Aura Smart Home App",
      description: "Concept UI detailing home control widgets, dynamic atmospheric theme transitions, and voice-assisted peripheral controllers.",
      category: "UI/UX",
      imageUrl: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=800&h=500",
      tags: ["Figma", "Interaction Design", "Smart Home", "Heuristics"],
      githubLink: "https://github.com",
      liveLink: "https://example.com"
    },
    {
      id: 6,
      title: "FitTrack Gym Sync",
      description: "An offline-first workout companion app implementing local SQLite persistence, voice instruction guides, and calorie tracking modules.",
      category: "Mobile",
      imageUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800&h=500",
      tags: ["React Native", "SQLite", "Framer Motion", "Tailwind"],
      githubLink: "https://github.com",
      liveLink: "https://example.com"
    }
  ],

  timeline: [
    {
      id: 1,
      role: "Lead Frontend Engineer",
      company: "InnovateTech Solutions",
      date: "2024 - Present",
      description: "Orchestrating design-to-code implementations for multi-tenant enterprise dashboards. Optimizing load times by 40% using Code Splitting and custom state caching workflows. Mentoring junior developers.",
      type: "work", // Available: work, education
      current: true
    },
    {
      id: 2,
      role: "Frontend Developer",
      company: "CloudVibe SaaS Systems",
      date: "2022 - 2024",
      description: "Built pixel-perfect responsive layouts utilizing Tailwind CSS and React context layers. Structured modular designs that became the blueprint company-wide for component isolation.",
      type: "work",
      current: false
    },
    {
      id: 3,
      role: "UI/UX Developer (Contract)",
      company: "Freelance & Digital Products",
      date: "2020 - 2022",
      description: "Designed and engineered customized landing pages, product interfaces, and interactive dashboards for 15+ startups worldwide. Achieved consistent positive feedback.",
      type: "work",
      current: false
    },
    {
      id: 4,
      role: "B.S. in Computer Science",
      company: "Apex University of Science",
      date: "2016 - 2020",
      description: "Specialized in Software Engineering principles, Advanced Web Development, and Visual Design human-computer interaction heuristics.",
      type: "education",
      current: false
    }
  ],

  contact: {
    email: "alex.rivera@example.com",
    phone: "+1 (555) 019-2834",
    location: "San Francisco, CA (Open to Remote)",
    formspreeId: "your-formspree-id-here" // Buyer replaces this to activate their contact form immediately
  }
};
