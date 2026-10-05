export const services = [
  {
    number: "01",
    slug: "web-development",
    name: "Web development",
    short: "Websites and platforms made to perform, adapt and grow.",
    intro: "Digital experiences built around the people who use them and the goals your business needs to reach.",
    details: [
      "Business websites and landing pages",
      "Custom web applications and portals",
      "Responsive, accessible user experiences",
      "Ongoing improvements and support",
    ],
  },
  {
    number: "02",
    slug: "mobile-apps",
    name: "Mobile apps",
    short: "Thoughtful mobile experiences for the people you serve.",
    intro: "Useful mobile products that bring your services closer to customers, wherever they are.",
    details: [
      "iOS and Android product experiences",
      "Customer and team applications",
      "Product planning and interface design",
      "Release support and continued iteration",
    ],
  },
  {
    number: "03",
    slug: "cloud-setup",
    name: "Cloud setup",
    short: "Infrastructure that helps your business stay ready for what’s next.",
    intro: "A dependable cloud foundation designed to support your operations today and your growth tomorrow.",
    details: [
      "Cloud environment planning and setup",
      "Deployment and workflow improvements",
      "Performance and reliability foundations",
      "Practical guidance for your team",
    ],
  },
  {
    number: "04",
    slug: "digital-marketing",
    name: "Digital marketing",
    short: "Sharper digital strategies to reach the right audience.",
    intro: "Focused digital campaigns and content that help the right people find and understand your business.",
    details: [
      "Digital strategy and campaign planning",
      "Search and social channel support",
      "Content and audience development",
      "Measurement and ongoing refinement",
    ],
  },
  {
    number: "05",
    slug: "cybersecurity",
    name: "Cybersecurity",
    short: "Security-minded solutions to protect your digital presence.",
    intro: "Practical security support to help reduce risk across your digital tools, systems and customer experiences.",
    details: [
      "Security posture reviews",
      "Risk-aware website and app planning",
      "Safer access and operational practices",
      "Guidance on improving digital resilience",
    ],
  },
] as const;

export type Service = (typeof services)[number];