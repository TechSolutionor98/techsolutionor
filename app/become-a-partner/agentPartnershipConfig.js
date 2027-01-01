// Configuration-driven definition for the Agents & Companies partnership application.
// This file is the single source of truth for the Agents & Companies form, its
// validation rules and the CRM payload contract. Other categories keep using
// partnerApplicationConfig.js unchanged.

export const AGENTS_CATEGORY_ID = "agents-and-companies";

// Reuses the service definitions published on /services (OurServicesGrid).
export const TECH_SOLUTIONOR_SERVICES = [
  "Web Development",
  "Software Development",
  "App Development",
  "E-commerce Development",
  "Graphics Design",
  "Social Media",
  "Digital Marketing",
  "Lead Generation",
  "PPC & Amazon",
  "Search Engine Optimization",
  "Content Writing",
  "Call Center",
];

export const INDUSTRY_OPTIONS = [
  "Technology & Software",
  "Retail & E-commerce",
  "Healthcare",
  "Finance & Banking",
  "Logistics & Supply Chain",
  "Real Estate & Construction",
  "Education",
  "Manufacturing",
  "Professional Services",
  "Hospitality & Travel",
  "Marketing & Media",
  "Other",
];

export const GEO_REGIONS = [
  "Pakistan",
  "United Arab Emirates",
  "Saudi Arabia",
  "Qatar",
  "United Kingdom",
  "European Union",
  "United States",
  "Canada",
  "Australia",
  "South Asia",
  "Southeast Asia",
  "Middle East",
  "Africa",
  "Global / Multiple regions",
];

export const BUSINESS_TYPE_OPTIONS = [
  "Agency",
  "Software house",
  "IT consultancy",
  "Sales & marketing company",
  "Referral network",
  "Reseller / distributor",
  "Individual practice",
  "Other",
];

export const COMPANY_SIZE_OPTIONS = ["1-10 people", "11-50 people", "51-200 people", "201-500 people", "500+ people"];

export const EXPERIENCE_OPTIONS = ["Less than 1 year", "1-3 years", "3-5 years", "5-10 years", "More than 10 years"];

export const TECH_SALES_EXPERIENCE_OPTIONS = ["No experience", "Basic", "Intermediate", "Advanced"];

export const YES_NO_OPTIONS = ["Yes", "No"];

export const SUB_AGENT_INTEREST_OPTIONS = ["Yes", "No", "Not sure yet"];

export const MONTHLY_REFERRAL_RANGES = ["1-2", "3-5", "6-10", "11-25", "25+"];

export const ANNUAL_CLIENT_RANGES = ["1-5", "6-15", "16-30", "31-60", "60+"];

export const CLIENT_ACQUISITION_METHODS = [
  "Direct outreach",
  "Referrals from existing clients",
  "Networking events",
  "LinkedIn / social selling",
  "Cold email campaigns",
  "Channel and agency partners",
  "Existing client base",
  "Marketplace or directory listings",
];

export const MARKETING_CHANNELS = [
  "LinkedIn",
  "Email marketing",
  "Social media",
  "Webinars and events",
  "Paid advertising",
  "Partner directories",
  "Content marketing",
  "WhatsApp / messaging",
  "Other",
];

export const REFERRAL_MODELS = [
  "Direct client referrals",
  "Joint business development",
  "Account-based introductions",
  "Event and network referrals",
  "Sub-Agent network referrals",
  "Long-term strategic partnership",
];

export const AGENT_STEPS = [
  { id: "get-started", title: "Get started", description: "Tell us who you are and verify your email." },
  { id: "business-information", title: "Personal & business information", description: "Your contact details and, for companies, your business details." },
  { id: "professional-experience", title: "Professional experience", description: "Your background, experience and network." },
  { id: "sales-opportunities", title: "Sales & business opportunities", description: "Services, markets and referral expectations." },
  { id: "network-references", title: "Agent network & references", description: "Your sales network and optional references." },
  { id: "payout-agreement", title: "Payout & agreement", description: "Payout details, acknowledgements and your signature." },
  { id: "review-submit", title: "Review & submit", description: "Check every section, then submit your application." },
];

// Step 02 - common personal and business information (both applicant types).
export const AGENT_COMMON_FIELDS = [
  { id: "fullName", label: "Full name", type: "text", required: true, maxLength: 120, autoComplete: "name" },
  { id: "phone", label: "Phone number with country code", type: "tel", required: true, maxLength: 40 },
  { id: "country", label: "Country", type: "country", required: true, maxLength: 100 },
  { id: "city", label: "City", type: "text", required: true, maxLength: 120, autoComplete: "address-level2" },
  { id: "stateRegion", label: "State / region", type: "text", required: false, maxLength: 120, autoComplete: "address-level1" },
  { id: "businessAddress", label: "Business address", type: "textarea", required: false, maxLength: 400, autoComplete: "street-address" },
  { id: "occupation", label: "Current occupation or business activity", type: "text", required: true, maxLength: 160, autoComplete: "organization-title" },
  { id: "profileUrl", label: "LinkedIn or professional profile URL", type: "url", required: false, maxLength: 300, placeholder: "https://www.linkedin.com/in/your-profile" },
];

// Step 02 - company-only fields. Hidden and never required for Individual applicants.
export const AGENT_COMPANY_FIELDS = [
  { id: "companyName", label: "Company name", type: "text", required: true, maxLength: 180, autoComplete: "organization" },
  { id: "businessType", label: "Business type", type: "select", required: true, options: BUSINESS_TYPE_OPTIONS, maxLength: 120 },
  { id: "companySize", label: "Company size", type: "select", required: true, options: COMPANY_SIZE_OPTIONS, maxLength: 80 },
  { id: "representativeName", label: "Representative name", type: "text", required: true, maxLength: 120 },
  { id: "representativeDesignation", label: "Representative designation", type: "text", required: true, maxLength: 160, autoComplete: "organization-title" },
  { id: "website", label: "Company website", type: "url", required: false, maxLength: 300, placeholder: "https://example.com" },
  { id: "yearEstablished", label: "Year established", type: "year", required: false, min: 1900, max: new Date().getFullYear() },
  { id: "registrationNumber", label: "Company registration number", type: "text", required: false, maxLength: 120 },
];

// Step 03 - professional experience.
export const AGENT_EXPERIENCE_FIELDS = [
  { id: "motivation", label: "Why do you want to partner with Tech Solutionor?", type: "textarea", required: true, maxLength: 1600, placeholder: "Tell us what attracts you to the Agents & Companies partnership." },
  { id: "professionalBackground", label: "Professional background or business introduction", type: "textarea", required: true, maxLength: 1600, placeholder: "Describe your professional background or introduce your business." },
  { id: "salesExperience", label: "Years of sales or business development experience", type: "select", required: false, options: EXPERIENCE_OPTIONS, maxLength: 80 },
  { id: "referralExperience", label: "Previous referral experience", type: "textarea", required: false, maxLength: 1200, placeholder: "Describe referrals you have made or managed." },
  { id: "currentIndustry", label: "Current industry", type: "select", required: false, options: INDUSTRY_OPTIONS, maxLength: 120 },
  { id: "clientNetwork", label: "Existing client network", type: "textarea", required: false, maxLength: 1200, placeholder: "Describe the clients or contacts you can introduce." },
  { id: "previousPartnerships", label: "Previous business partnerships", type: "textarea", required: false, maxLength: 1200, placeholder: "Describe any existing or previous business partnerships." },
  { id: "technologySalesExperience", label: "Experience selling technology services", type: "select", required: false, options: TECH_SALES_EXPERIENCE_OPTIONS, maxLength: 80 },
  { id: "portfolioUrl", label: "Portfolio URL", type: "url", required: false, maxLength: 300, placeholder: "https://example.com/portfolio" },
];

// Step 04 - sales and business opportunities.
export const AGENT_OPPORTUNITY_FIELDS = [
  { id: "servicesOfInterest", label: "Services interested in promoting", type: "multi", required: true, options: TECH_SOLUTIONOR_SERVICES, maxSelections: TECH_SOLUTIONOR_SERVICES.length },
  { id: "targetIndustries", label: "Target industries", type: "multi", required: true, options: INDUSTRY_OPTIONS, maxSelections: INDUSTRY_OPTIONS.length },
  { id: "geographicRegions", label: "Geographic sales regions", type: "multi", required: false, options: GEO_REGIONS, maxSelections: GEO_REGIONS.length },
  { id: "expectedMonthlyReferrals", label: "Expected qualified monthly referrals", type: "select", required: true, options: MONTHLY_REFERRAL_RANGES, maxLength: 40 },
  { id: "expectedAnnualClients", label: "Expected annual client acquisition", type: "select", required: true, options: ANNUAL_CLIENT_RANGES, maxLength: 40 },
  { id: "acquisitionMethods", label: "Client acquisition methods", type: "multi", required: true, options: CLIENT_ACQUISITION_METHODS, maxSelections: CLIENT_ACQUISITION_METHODS.length },
  { id: "marketingChannels", label: "Marketing and distribution channels", type: "multi", required: false, options: MARKETING_CHANNELS, maxSelections: MARKETING_CHANNELS.length },
  { id: "crmTools", label: "Existing CRM tools", type: "text", required: false, maxLength: 200, placeholder: "e.g. HubSpot, Salesforce, Zoho" },
  { id: "referralModel", label: "Preferred referral collaboration model", type: "select", required: true, options: REFERRAL_MODELS, maxLength: 120 },
  { id: "additionalBusinessPlans", label: "Additional business plans", type: "textarea", required: false, maxLength: 1500 },
];

// Step 05 - agent network and references.
export const AGENT_NETWORK_FIELDS = [
  { id: "managesSalesReps", label: "Do you currently manage sales representatives?", type: "select", required: true, options: YES_NO_OPTIONS, maxLength: 20 },
  { id: "representativeCount", label: "Number of sales representatives", type: "number", requiredWhen: { field: "managesSalesReps", equals: "Yes" }, min: 1, max: 500 },
  { id: "hasSubAgentNetwork", label: "Do you have an existing Sub-Agent network?", type: "select", required: true, options: YES_NO_OPTIONS, maxLength: 20 },
  { id: "subAgentCount", label: "Number of Sub-Agents", type: "number", requiredWhen: { field: "hasSubAgentNetwork", equals: "Yes" }, min: 1, max: 5000 },
  { id: "interestedInSubAgentNetwork", label: "Interested in building a Sub-Agent network?", type: "select", required: true, options: SUB_AGENT_INTEREST_OPTIONS, maxLength: 40 },
];

// Optional professional reference rows. A row is validated as a group: if any
// field of the row is filled, the name, company and contact are all required.
export const AGENT_REFERENCE_ROWS = [
  { key: "reference1", label: "Professional reference 1", nameId: "reference1Name", companyId: "reference1Company", contactId: "reference1Contact" },
  { key: "reference2", label: "Professional reference 2", nameId: "reference2Name", companyId: "reference2Company", contactId: "reference2Contact" },
  { key: "reference3", label: "Professional reference 3", nameId: "reference3Name", companyId: "reference3Company", contactId: "reference3Contact" },
];

export const AGENT_REFERENCE_FIELDS = AGENT_REFERENCE_ROWS.flatMap((row) => [
  { id: row.nameId, label: "Reference name", type: "text", required: false, maxLength: 120 },
  { id: row.companyId, label: "Reference company", type: "text", required: false, maxLength: 160 },
  { id: row.contactId, label: "Reference contact", type: "text", required: false, maxLength: 160 },
]);

export const AGENT_CLIENT_REFERENCE_FIELDS = [
  { id: "clientReferences", label: "Previous client or project references", type: "textarea", required: false, maxLength: 1500 },
];

export const AGENT_STEP_FIELDS = {
  2: [...AGENT_COMMON_FIELDS, ...AGENT_COMPANY_FIELDS],
  3: AGENT_EXPERIENCE_FIELDS,
  4: AGENT_OPPORTUNITY_FIELDS,
  5: [...AGENT_NETWORK_FIELDS, ...AGENT_REFERENCE_FIELDS, ...AGENT_CLIENT_REFERENCE_FIELDS],
};

export const AGENT_COMPANY_FIELD_IDS = AGENT_COMPANY_FIELDS.map((field) => field.id);

// Common contact fields stored at the top level of the application record.
export const AGENT_CONTACT_FIELDS = [
  { id: "fullName", label: "Full name", type: "text", required: true, maxLength: 120, autoComplete: "name" },
  { id: "phone", label: "Phone number with country code", type: "tel", required: true, maxLength: 40 },
  { id: "country", label: "Country", type: "country", required: true, maxLength: 100 },
];

// Answers stored in categoryData (everything except fullName/email/phone/country).
export const AGENT_CATEGORY_FIELDS = [
  ...AGENT_COMMON_FIELDS.filter((field) => !AGENT_CONTACT_FIELDS.some((contact) => contact.id === field.id)),
  ...AGENT_COMPANY_FIELDS,
  ...AGENT_EXPERIENCE_FIELDS,
  ...AGENT_OPPORTUNITY_FIELDS,
  ...AGENT_NETWORK_FIELDS,
  ...AGENT_REFERENCE_FIELDS,
  ...AGENT_CLIENT_REFERENCE_FIELDS,
];

export const AGENT_CATEGORY_FIELD_IDS = AGENT_CATEGORY_FIELDS.map((field) => field.id);

export const AGENT_CATEGORY_FIELD_BY_ID = Object.fromEntries(AGENT_CATEGORY_FIELDS.map((field) => [field.id, field]));

export const AGENT_MULTI_FIELDS = new Set(
  [...AGENT_EXPERIENCE_FIELDS, ...AGENT_OPPORTUNITY_FIELDS, ...AGENT_NETWORK_FIELDS].filter((field) => field.type === "multi").map((field) => field.id),
);

export const AGENT_PAYOUT_FIELDS = ["bankName", "accountHolder", "accountNumber", "iban", "swift", "bankCountry", "currency", "signature"];

const URL_FIELDS = new Set(["profileUrl", "website", "portfolioUrl"]);

function isFilled(value) {
  if (Array.isArray(value)) return value.length > 0;
  if (typeof value === "number") return Number.isFinite(value);
  return typeof value === "string" && value.trim() !== "";
}

export function isUrlField(id) {
  return URL_FIELDS.has(id);
}

export function validUrl(value) {
  if (!value) return true;
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol) && url.hostname.includes(".");
  } catch {
    return false;
  }
}

export function isFieldRequired(field, values) {
  if (field.required) return true;
  if (field.requiredWhen) return values[field.requiredWhen.field] === field.requiredWhen.equals;
  return false;
}

export function isFieldApplicable(field, values) {
  if (field.requiredWhen) return values[field.requiredWhen.field] === field.requiredWhen.equals;
  return true;
}

/**
 * Validates a single Agents & Companies field against the configuration.
 * Returns an error message or an empty string.
 */
export function validateAgentField(field, value, values = {}) {
  const required = isFieldRequired(field, values);
  if (field.type === "multi") {
    const list = Array.isArray(value) ? value : [];
    if (required && list.length === 0) return "Select at least one option.";
    if (list.length > (field.maxSelections || 50)) return "Select fewer options.";
    if (!list.every((item) => field.options.includes(item))) return "Choose options from the list.";
    return "";
  }
  if (field.type === "number" || field.type === "year") {
    if (!isFilled(value)) return required ? "This field is required." : "";
    const number = Number(value);
    if (!Number.isInteger(number)) return "Enter a whole number.";
    if (field.min !== undefined && number < field.min) return `Enter a number between ${field.min} and ${field.max}.`;
    if (field.max !== undefined && number > field.max) return `Enter a number between ${field.min} and ${field.max}.`;
    return "";
  }
  const text = typeof value === "string" ? value.trim() : "";
  if (!text) return required ? "This field is required." : "";
  if (field.options && !field.options.includes(text)) return "Choose an option from the list.";
  if (field.maxLength && text.length > field.maxLength) return `Keep this under ${field.maxLength} characters.`;
  if (field.type === "url" && !validUrl(text)) return "Enter a full web address, such as https://example.com.";
  if (field.id === "yearEstablished") {
    const year = Number(text);
    if (!Number.isInteger(year) || year < 1900 || year > new Date().getFullYear()) return "Enter a valid year.";
  }
  if (field.id === "companyName" && text.length < 2) return "Enter your company name.";
  if (field.id === "occupation" && text.length < 2) return "Describe your occupation or business activity.";
  if (field.id === "motivation" && text.length < 20) return "Please add at least 20 characters.";
  if (field.id === "professionalBackground" && text.length < 20) return "Please add at least 20 characters.";
  return "";
}

/**
 * Validates a complete Agents & Companies category payload.
 * Returns a map of field id to error message.
 */
export function validateAgentPayload(payload, applicantType) {
  const values = payload || {};
  const errors = {};
  const fields = [...AGENT_EXPERIENCE_FIELDS, ...AGENT_OPPORTUNITY_FIELDS, ...AGENT_NETWORK_FIELDS, ...AGENT_REFERENCE_FIELDS, ...AGENT_CLIENT_REFERENCE_FIELDS];
  for (const field of fields) {
    const message = validateAgentField(field, values[field.id], values);
    if (message) errors[field.id] = message;
  }
  for (const row of AGENT_REFERENCE_ROWS) {
    const filled = [row.nameId, row.companyId, row.contactId].some((id) => isFilled(values[id]));
    if (filled) {
      for (const id of [row.nameId, row.companyId, row.contactId]) {
        if (!isFilled(values[id]) && !errors[id]) errors[id] = "Complete the reference name, company and contact.";
      }
    }
  }
  if (applicantType === "company") {
    for (const field of AGENT_COMPANY_FIELDS) {
      const message = validateAgentField(field, values[field.id], values);
      if (message) errors[field.id] = message;
    }
  } else {
    for (const id of AGENT_COMPANY_FIELD_IDS) {
      if (isFilled(values[id])) errors[id] = "Company-only information cannot be submitted for an individual application.";
    }
  }
  for (const field of AGENT_COMMON_FIELDS) {
    const message = validateAgentField(field, values[field.id], values);
    if (message) errors[field.id] = message;
  }
  return errors;
}
// ---------------------------------------------------------------------------
// Server-side helpers for the Agents & Companies application.
// The website API route uses these to whitelist, type-check and validate the
// category payload before it is written to MongoDB.
// ---------------------------------------------------------------------------

// Top-level keys the Agents & Companies payload is allowed to contain. Any
// other key is rejected so hidden or unexpected fields can never be stored.
export const AGENT_TOP_LEVEL_KEYS = new Set([
  "categoryId", "applicantType", "fullName", "email", "phone", "country",
  "partnerModel", "categoryData", "companyName", "jobTitle", "website",
  "companyProfile", "individualProfile",
  "bankName", "accountHolder", "accountNumber", "iban", "swift", "bankCountry", "currency",
  "signature", "acceptsTerms", "confirmsAuthority", "acceptsPrivacy",
  "emailVerificationToken", "submissionToken",
]);

const AGENT_SUBMISSION_TOKEN = /^[A-Za-z0-9-]{8,80}$/;

export function isValidSubmissionToken(value) {
  return typeof value === "string" && AGENT_SUBMISSION_TOKEN.test(value);
}

/**
 * Converts an incoming Agents & Companies payload into the canonical
 * categoryData map (all values are strings, multi-selects are ", "-joined).
 * Returns { categoryData, errors, rejected }.
 */
export function parseAgentCategoryData(body, applicantType) {
  const source = body && typeof body === "object" && body.categoryData && typeof body.categoryData === "object" && !Array.isArray(body.categoryData)
    ? body.categoryData
    : {};
  const categoryData = {};
  const errors = [];
  const isIndividual = applicantType !== "company";

  for (const [key, value] of Object.entries(source)) {
    if (!AGENT_CATEGORY_FIELD_IDS.includes(key)) {
      errors.push(`Unexpected field: ${key}.`);
      continue;
    }
    if (isIndividual && AGENT_COMPANY_FIELD_IDS.includes(key)) {
      errors.push(`${key} cannot be submitted for an individual application.`);
      continue;
    }
    const field = AGENT_CATEGORY_FIELD_BY_ID[key];
    if (value === null || value === undefined) continue;

    if (field.type === "multi") {
      const list = Array.isArray(value)
        ? value
        : typeof value === "string" ? value.split(",").map((item) => item.trim()).filter(Boolean) : null;
      if (!list) { errors.push(`${field.label}: choose options from the list.`); continue; }
      if (list.length === 0) continue;
      if (list.length > (field.maxSelections || 50)) { errors.push(`${field.label}: select fewer options.`); continue; }
      if (!list.every((item) => field.options.includes(item))) { errors.push(`${field.label}: choose options from the list.`); continue; }
      categoryData[key] = list.join(", ").slice(0, 1600);
      continue;
    }

    if (typeof value !== "string" && typeof value !== "number") {
      errors.push(`${field.label}: invalid value.`);
      continue;
    }
    const text = String(value).trim();
    if (!text) continue;
    if (text.length > 1600) { errors.push(`${field.label}: keep this under 1600 characters.`); continue; }
    categoryData[key] = text;
  }
  return { categoryData, errors };
}

/**
 * Runs the full Agents & Companies validation (required fields, conditional
 * requirements, option membership, numeric ranges, URL formats, reference rows
 * and company-only fields) against canonical categoryData.
 * Returns an array of error messages.
 */
export function validateAgentCategoryData(categoryData, applicantType) {
  // Multi-select answers are stored as ", "-joined strings; expand them back to
  // arrays so the shared validator can check option membership.
  const values = {};
  for (const [key, value] of Object.entries(categoryData || {})) {
    values[key] = AGENT_MULTI_FIELDS.has(key) && typeof value === "string"
      ? value.split(",").map((item) => item.trim()).filter(Boolean)
      : value;
  }
  const errors = {};
  for (const [key, message] of Object.entries(validateAgentPayload(values, applicantType))) {
    // fullName, phone and country live at the top level of the application
    // record and are validated by the API route, not as category data.
    if (!AGENT_CATEGORY_FIELD_BY_ID[key]) continue;
    errors[key] = `${AGENT_CATEGORY_FIELD_BY_ID[key].label}: ${message}`;
  }
  return errors;
}