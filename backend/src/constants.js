const ROLES = ["admin", "farmer", "expert", "public"];

const DEFAULT_USERS = [
  { name: "Platform Admin", username: "admin", password: "admin123", role: "admin" },
  { name: "Farmer Demo", username: "farmer", password: "farmer123", role: "farmer" },
  { name: "Expert Demo", username: "expert", password: "expert123", role: "expert" },
  { name: "Public Demo", username: "public", password: "public123", role: "public" }
];

const DEFAULT_RESOURCES = [
  {
    title: "Soil Health and Fertility Basics",
    type: "Guide",
    audience: ["farmer", "expert"],
    provider: "Agri University Cell",
    content: "Step-by-step practices for maintaining soil health and improving yields."
  },
  {
    title: "PM-KISAN and Subsidy Checklist",
    type: "Scheme",
    audience: ["farmer", "admin"],
    provider: "Government Support Desk",
    content: "Eligibility criteria and application checklist for major farmer schemes."
  },
  {
    title: "Community Awareness Toolkit",
    type: "Campaign",
    audience: ["public", "admin"],
    provider: "Rural Outreach Team",
    content: "Material to conduct social campaigns around farming awareness."
  },
  {
    title: "Pest Outbreak Rapid Response Note",
    type: "Advisory",
    audience: ["expert", "farmer"],
    provider: "Plant Protection Unit",
    content: "Quick decision tree to assess pest outbreaks and immediate control actions."
  }
];

const DEFAULT_SECTORS = [
  {
    sector: "Agri-Finance",
    opportunity: "Low-interest crop loan clinic",
    impact: "Improves seasonal working capital for small farmers."
  },
  {
    sector: "Food Processing",
    opportunity: "Contract supply for tomato and millet clusters",
    impact: "Reduces post-harvest losses and improves price stability."
  },
  {
    sector: "Retail & E-commerce",
    opportunity: "Direct farm-to-home produce partnerships",
    impact: "Boosts farmer income and consumer traceability."
  },
  {
    sector: "Technology",
    opportunity: "IoT irrigation and weather-alert pilot",
    impact: "Supports better water use and crop planning."
  }
];

const DEFAULT_INITIATIVES = [
  {
    title: "Village Soil Health Week",
    owner: "Agricultural Expert Network",
    status: "Open",
    goal: "Screen 2,000 farms and issue corrective plans."
  },
  {
    title: "Farm-to-School Nutrition Drive",
    owner: "Public + Local NGOs",
    status: "Open",
    goal: "Connect local produce to school meal programs."
  },
  {
    title: "Market Linkage Sprint",
    owner: "Admin + Sector Partners",
    status: "Planning",
    goal: "Create direct buyer channels before harvest season."
  }
];

const DEFAULT_DISCUSSIONS = [
  {
    authorName: "Farmer Group - Kurnool",
    role: "farmer",
    text: "Looking for low-cost drip irrigation options for groundnut fields."
  },
  {
    authorName: "Dr. Meera (Agri Expert)",
    role: "expert",
    text: "I can host a short session this Friday on pest management for pulses."
  },
  {
    authorName: "Community Volunteer Team",
    role: "public",
    text: "We can support weekend awareness stalls in urban markets."
  }
];

module.exports = {
  ROLES,
  DEFAULT_USERS,
  DEFAULT_RESOURCES,
  DEFAULT_SECTORS,
  DEFAULT_INITIATIVES,
  DEFAULT_DISCUSSIONS
};
