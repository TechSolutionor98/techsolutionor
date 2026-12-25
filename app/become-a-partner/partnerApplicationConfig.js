export const APPLICANT_TYPES = [
  {
    id: 'individual',
    title: 'Individual',
    description: 'For freelancers, consultants, sales professionals, and independent business developers.',
  },
  {
    id: 'company',
    title: 'Company',
    description: 'For agencies, software houses, IT companies, and registered business organizations.',
  },
];

export const INDIVIDUAL_FIELDS = [
  { id: 'city', label: 'City', type: 'text', autoComplete: 'address-level2', optional: true },
  { id: 'occupation', label: 'Professional occupation', type: 'text', autoComplete: 'organization-title', optional: true },
  { id: 'professionalExperience', label: 'Professional experience', type: 'textarea', optional: true, placeholder: 'Tell us briefly about the work you do and the markets you understand.' },
  { id: 'professionalProfile', label: 'Website or professional profile', type: 'url', optional: true, placeholder: 'https://example.com/profile' },
  { id: 'preferredBusinessMarket', label: 'Preferred business market', type: 'text', optional: true, placeholder: 'Countries, regions, or industries you know well' },
];

export const COMPANY_FIELDS = [
  { id: 'registrationNumber', label: 'Company registration number', type: 'text', optional: true },
  { id: 'businessAddress', label: 'Business address', type: 'text', autoComplete: 'street-address', optional: true },
  { id: 'city', label: 'Business city', type: 'text', autoComplete: 'address-level2', optional: true },
  { id: 'businessType', label: 'Business type', type: 'text', optional: true, placeholder: 'Agency, software house, consultancy, etc.' },
  { id: 'industry', label: 'Industry', type: 'text', optional: true },
  { id: 'companySize', label: 'Company size', type: 'select', optional: true, options: ['1–10 people', '11–50 people', '51–200 people', '201+ people'] },
  { id: 'representativeDesignation', label: 'Representative designation', type: 'text', autoComplete: 'organization-title', optional: true },
  { id: 'website', label: 'Company website', type: 'url', optional: true, placeholder: 'https://example.com' },
];

export const CATEGORY_APPLICATION_FIELDS = {
  'agency-referral': [
    { id: 'businessDevelopmentExperience', label: 'Referral or business development experience', type: 'textarea', optional: true },
    { id: 'existingClientNetwork', label: 'Existing client network', type: 'textarea', optional: true },
    { id: 'targetIndustries', label: 'Target industries', type: 'text', optional: true, placeholder: 'For example: healthcare, retail, logistics' },
    { id: 'targetMarkets', label: 'Target countries or markets', type: 'text', optional: true },
    { id: 'servicesOfInterest', label: 'Services of interest', type: 'text', optional: true, placeholder: 'Web, mobile, cloud, automation, etc.' },
    { id: 'expectedReferralOpportunities', label: 'Expected referral opportunities', type: 'textarea', optional: true },
    { id: 'additionalInformation', label: 'Additional partnership information', type: 'textarea', optional: true },
  ],
  'white-label': [
    { id: 'servicesRequired', label: 'Services required', type: 'text', optional: true, placeholder: 'Development, design, cloud, QA, etc.' },
    { id: 'existingClientBase', label: 'Existing client base', type: 'textarea', optional: true },
    { id: 'currentDevelopmentCapabilities', label: 'Current development capabilities', type: 'textarea', optional: true },
    { id: 'preferredCollaborationModel', label: 'Preferred collaboration model', type: 'select', optional: true, options: ['White-label delivery', 'Co-engineering', 'Overflow development support', 'Project-based collaboration'] },
    { id: 'typicalProjectRequirements', label: 'Typical project requirements', type: 'textarea', optional: true },
    { id: 'expectedProjectOpportunities', label: 'Expected project opportunities', type: 'textarea', optional: true },
    { id: 'additionalRequirements', label: 'Additional white-label requirements', type: 'textarea', optional: true },
  ],
  'technology-cloud': [
    { id: 'technicalExpertise', label: 'Technical expertise', type: 'textarea', optional: true },
    { id: 'technologyStack', label: 'Technology stack', type: 'text', optional: true },
    { id: 'existingPlatforms', label: 'Existing platforms or solutions', type: 'textarea', optional: true },
    { id: 'integrationRequirements', label: 'Integration requirements', type: 'textarea', optional: true },
    { id: 'cloudExperience', label: 'Cloud technology experience', type: 'textarea', optional: true },
    { id: 'preferredTechnicalCollaboration', label: 'Preferred technical collaboration', type: 'select', optional: true, options: ['Software integration', 'Cloud implementation', 'Joint development', 'Technical consulting', 'Architecture and discovery'] },
    { id: 'additionalTechnicalInformation', label: 'Additional technical information', type: 'textarea', optional: true },
  ],
  'regional-reseller': [
    { id: 'targetRegion', label: 'Target country or region', type: 'text', optional: true },
    { id: 'salesDistributionExperience', label: 'Sales and distribution experience', type: 'textarea', optional: true },
    { id: 'targetIndustries', label: 'Target industries', type: 'text', optional: true },
    { id: 'existingBusinessNetwork', label: 'Existing business network', type: 'textarea', optional: true },
    { id: 'servicesOfInterest', label: 'Services of interest', type: 'text', optional: true },
    { id: 'regionalBusinessOpportunities', label: 'Regional business opportunities', type: 'textarea', optional: true },
    { id: 'additionalDistributionRequirements', label: 'Additional distribution requirements', type: 'textarea', optional: true },
  ],
};

export function getCategoryFields(categoryId) {
  return CATEGORY_APPLICATION_FIELDS[categoryId] || [];
}
