import type { Concern, Proposal, Role } from "../types/domain";

export const roles: Role[] = [
  "Barangay Representative",
  "Student / Researcher",
  "University Coordinator",
  "Platform Administrator",
];

export const seedConcerns: Concern[] = [
  {
    id: "seasonal-flooding-sitio-riverside",
    title: "Seasonal flooding around Sitio Riverside",
    category: "Flooding",
    location: "Brgy. San Isidro, Marikina",
    status: "Under Review",
    date: "Nov 18, 2026",
  },
  {
    id: "water-access-dry-months",
    title: "Water access during the dry months",
    category: "Water Shortages",
    location: "Brgy. Mabini, Iloilo",
    status: "Matching",
    date: "Nov 12, 2026",
  },
  {
    id: "rice-plots-prolonged-heat",
    title: "Rice plots affected by prolonged heat",
    category: "Drought",
    location: "Brgy. Maligaya, Nueva Ecija",
    status: "In Research",
    date: "Oct 29, 2026",
  },
];

export const studentProposals: Proposal[] = [
  {
    title: "Community water access mapping",
    concernId: "water-access-dry-months",
    concern: "Water access during the dry months",
    researcher: "Ren",
    date: "Nov 20, 2026",
    status: "Under Review",
    focus: "Water management and local infrastructure",
  },
  {
    title: "Flood route documentation study",
    concernId: "seasonal-flooding-sitio-riverside",
    concern: "Seasonal flooding around Sitio Riverside",
    researcher: "Ren",
    date: "Nov 8, 2026",
    status: "Draft",
    focus: "Community flood mapping and early warning",
  },
];

export const studentResearch = [
  {
    title: "RiverWatch",
    community: "Brgy. San Isidro, Marikina",
    focus: "Community flood mapping and early warning research",
    stage: "Field interviews",
    progress: "68%",
  },
];

export const coordinatorResearchers = [
  {
    name: "Ren",
    interests: "Community mapping, water resilience, and climate adaptation",
    proposals: 2,
    collaborations: 1,
  },
];

export const matchingConnections: Record<string, { field: string; detail: string }> = {
  Flooding: {
    field: "Community flood mapping and early warning",
    detail: "A demonstration connection for research on drainage, mapping, and local preparedness.",
  },
  "Water Shortages": {
    field: "Water management and local infrastructure",
    detail: "A demonstration connection for research on reliable access, conservation, and community water systems.",
  },
  Drought: {
    field: "Climate-smart agriculture and water conservation",
    detail: "A demonstration connection for research on crop resilience, soil conditions, and adaptation practices.",
  },
};

export const submissionStatuses = [
  "All statuses",
  "Under Review",
  "Matching",
  "In Research",
] as const;
