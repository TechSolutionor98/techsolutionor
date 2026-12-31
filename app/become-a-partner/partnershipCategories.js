export const PARTNERSHIP_CATEGORIES = [
  {
    id: "agents-and-companies",
    model: "Agents & Companies",
    title: "Agents & Companies",
    eyebrow: "For business referrals and client acquisition",
    summary: "Turn your professional network into new business opportunities by referring clients to Tech Solutionor and developing business with our team.",
    audience: "Agents, consultants, sales professionals, agencies, companies, and business developers with a network of potential clients.",
    businessModel: "Refer clients who need technology solutions while Tech Solutionor handles discovery, planning, and technical delivery. Business development, referral attribution, and eligible commission terms are agreed in the written partnership agreement.",
    opportunities: [
      "Business referrals and client introductions",
      "Client acquisition and new business development",
      "Client discovery and proposal collaboration",
      "Long-term business development relationships",
    ],
    benefits: [
      "Referral and business development earning opportunities",
      "Access to multidisciplinary technology expertise",
      "Dedicated project discovery and delivery support",
      "Clearly defined referral and commercial terms",
    ],
  },
  {
    id: "software-builders",
    model: "Software Builders",
    title: "Software Builders",
    eyebrow: "For developers and engineering teams",
    summary: "Collaborate with Tech Solutionor on software engineering and joint product development, contributing your development expertise to build reliable solutions.",
    audience: "Software developers, development teams, engineering leads, software houses, and technical collaborators.",
    businessModel: "Contribute software engineering expertise to collaborative product development and delivery. Technical responsibilities, project scope, intellectual property, and commercial terms are agreed in the written partnership agreement.",
    opportunities: [
      "Collaborative product development",
      "Software engineering and implementation",
      "Development team collaboration",
      "Joint solution design and delivery",
    ],
    benefits: [
      "Collaborate on real software products",
      "Access complementary engineering expertise",
      "Work with a structured technical team",
      "Grow through long-term engineering partnerships",
    ],
  },
  {
    id: "product-api-integration",
    model: "Product & API Integration Partners",
    title: "Product & API Integration Partners",
    eyebrow: "For product, platform, and technology partners",
    summary: "Build connected products and platforms with Tech Solutionor through third-party integrations, API connectivity, and technology partnerships.",
    audience: "SaaS providers, product companies, platform vendors, API providers, and technology partners.",
    businessModel: "Collaborate on product collaboration, third-party integrations, and API connectivity. Technical responsibilities, integration scope, customer ownership, and commercial terms are agreed in the written partnership agreement.",
    opportunities: [
      "Product collaboration and co-development",
      "Third-party integrations and API connectivity",
      "Technology partnerships and platform integrations",
      "Joint product and integration roadmaps",
    ],
    benefits: [
      "Connect your product with Tech Solutionor solutions",
      "Access complementary technology expertise",
      "Collaborate on integration and API projects",
      "Unlock joint technology opportunities",
    ],
  },
  {
    id: "agency-partnerships",
    model: "Agency Partnerships",
    title: "Agency Partnerships",
    eyebrow: "For agencies and delivery partners",
    summary: "Deliver more for your clients with Tech Solutionor as a white-label, outsourcing, and long-term project delivery partner.",
    audience: "Digital agencies, software houses, IT consultancies, and delivery teams looking to expand capacity and service offerings.",
    businessModel: "You manage your brand and client relationships while Tech Solutionor provides white-label services, outsourcing, and project delivery support. Scope, confidentiality, responsibilities, and commercial terms are agreed before work begins.",
    opportunities: [
      "White-label services under your brand",
      "Outsourcing and overflow delivery",
      "Project delivery and joint delivery",
      "Long-term agency collaboration",
    ],
    benefits: [
      "Deliver solutions under your own brand",
      "Access flexible technical delivery resources",
      "Maintain ownership of your client relationships",
      "Scale delivery capacity without expanding in-house teams",
    ],
  },
];

export const PARTNERSHIP_CATEGORY_BY_ID = Object.fromEntries(
  PARTNERSHIP_CATEGORIES.map((category) => [category.id, category]),
);

export const LEGACY_PARTNERSHIP_CATEGORIES = [
  { id: "agency-referral", title: "Agency & Referral Partner", model: "Agency & Referral Partner" },
  { id: "white-label", title: "White-Label Co-Engineering", model: "White-Label Co-Engineering" },
  { id: "technology-cloud", title: "Technology & Cloud Integration", model: "Technology & Cloud Integration" },
  { id: "regional-reseller", title: "Regional Reseller & Channel Partner", model: "Regional Reseller & Channel Partner" },
];

export const LEGACY_PARTNERSHIP_CATEGORY_BY_ID = Object.fromEntries(
  LEGACY_PARTNERSHIP_CATEGORIES.map((category) => [category.id, category]),
);

export function isNewPartnershipCategory(value) {
  return Object.prototype.hasOwnProperty.call(PARTNERSHIP_CATEGORY_BY_ID, value);
}

export function isLegacyPartnershipCategory(value) {
  return Object.prototype.hasOwnProperty.call(LEGACY_PARTNERSHIP_CATEGORY_BY_ID, value);
}

export function isKnownPartnershipCategory(value) {
  return isNewPartnershipCategory(value) || isLegacyPartnershipCategory(value);
}
