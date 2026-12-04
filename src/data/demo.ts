import type { CollaborationMilestone, Concern, DemoUniversity, DemoUser, Proposal, ResearchCollaboration, ResearchProject, Role } from "../types/domain";

export const roles: Role[] = [
  "Barangay Representative",
  "Student / Researcher",
  "University Coordinator",
  "Platform Administrator",
];

export const demoUniversities: DemoUniversity[] = [
  { id: "up-diliman", name: "University of the Philippines Diliman", location: "Quezon City, Metro Manila" },
  { id: "ateneo-manila", name: "Ateneo de Manila University", location: "Quezon City, Metro Manila" },
  { id: "dlsu-manila", name: "De La Salle University", location: "Manila, Metro Manila" },
  { id: "mapua-manila", name: "Mapúa University", location: "Manila, Metro Manila" },
  { id: "ust-manila", name: "University of Santo Tomas", location: "Manila, Metro Manila" },
  { id: "silliman-dumaguete", name: "Silliman University", location: "Dumaguete City, Negros Oriental" },
  { id: "usc-cebu", name: "University of San Carlos", location: "Cebu City, Cebu" },
  { id: "addu-davao", name: "Ateneo de Davao University", location: "Davao City, Davao del Sur" },
  { id: "vsu-leyte", name: "Visayas State University", location: "Baybay City, Leyte" },
  { id: "pup-san-juan", name: "Polytechnic University of the Philippines – San Juan Campus", location: "San Juan City, Metro Manila" },
];

const universityById = Object.fromEntries(demoUniversities.map((university) => [university.id, university]));

const barangayNames = [
  "Cedric Concepcion", "Tony Stark", "Steve Rogers", "Natasha Romanoff", "Bruce Banner", "Thor Odinson",
  "Clint Barton", "Wanda Maximoff", "Pietro Maximoff", "Peter Parker", "Stephen Strange", "Carol Danvers",
  "Sam Wilson", "Bucky Barnes", "Scott Lang", "Hope van Dyne", "Shuri", "T'Challa", "Peter Quill", "Gamora",
];

const barangayLocations = [
  "Marikina City, Metro Manila", "San Juan City, Metro Manila", "Quezon City, Metro Manila", "Manila, Metro Manila",
  "Pasig City, Metro Manila", "Antipolo City, Rizal", "Cainta, Rizal", "Taytay, Rizal", "Calamba City, Laguna",
  "Los Baños, Laguna", "Santa Rosa City, Laguna", "Batangas City, Batangas", "Lucena City, Quezon", "Legazpi City, Albay",
  "Naga City, Camarines Sur", "Baguio City, Benguet", "Dagupan City, Pangasinan", "Tuguegarao City, Cagayan",
  "Cebu City, Cebu", "Iloilo City, Iloilo",
];

const concernCategories = ["Flooding", "Water Shortages", "Drought", "Agriculture"];

const barangayUsers: DemoUser[] = barangayNames.map((name, index) => ({
  id: `barangay-${String(index + 1).padStart(2, "0")}`,
  name,
  role: "Barangay Representative",
  status: "Active",
  detail: "Demo community workspace account.",
  location: barangayLocations[index],
  concernCategories: [concernCategories[index % concernCategories.length], concernCategories[(index + 1) % concernCategories.length]],
}));

const studentNames = [
  "James Alvarez", "Francis Salonga", "Jericho Mascarenas", "Sandra Marie Francisco", "Nebula", "Mantis",
  "Loki Laufeyson", "Jennifer Walters", "Kate Bishop", "Yelena Belova", "Nick Fury", "Maria Hill",
  "Matt Murdock", "Jessica Jones", "Luke Cage", "Danny Rand", "Frank Castle", "Kamala Khan", "Riri Williams",
  "Miles Morales", "Gwen Stacy", "Eddie Brock", "Wade Wilson", "Ororo Munroe", "Logan Howlett", "Jean Grey",
  "Scott Summers", "Raven Darkholme", "Hank Pym", "Marc Spector",
];

const researchProfiles: [string, string[], string][] = [
  ["Flood risk mapping and disaster risk reduction", ["flood risk mapping", "GIS", "disaster risk reduction"], "Geographic Information Systems"],
  ["Water resource management and climate resilience", ["water resources", "climate resilience", "community planning"], "Environmental Engineering"],
  ["Agricultural technology for drought adaptation", ["agricultural technology", "drought", "food systems"], "Agricultural Engineering"],
  ["Environmental monitoring and climate data", ["environmental monitoring", "data analytics", "climate modeling"], "Environmental Science"],
  ["Renewable energy for resilient communities", ["renewable energy", "energy planning", "climate adaptation"], "Renewable Energy Engineering"],
  ["Community-based disaster preparedness", ["disaster risk reduction", "community planning", "risk communication"], "Development Studies"],
  ["Coastal flooding and watershed systems", ["flood risk mapping", "water resources", "environmental monitoring"], "Civil Engineering"],
  ["Climate-smart agriculture and soil health", ["agricultural technology", "soil science", "drought"], "Agricultural Science"],
  ["Spatial data for local climate planning", ["GIS", "data analytics", "community planning"], "Geography"],
  ["Low-cost climate sensors", ["environmental monitoring", "data analytics", "IoT"], "Computer Engineering"],
];

const studentLocations = [
  "Quezon City, Metro Manila", "Manila, Metro Manila", "Pasig City, Metro Manila", "Cebu City, Cebu", "Iloilo City, Iloilo",
  "Davao City, Davao del Sur", "Baguio City, Benguet", "Legazpi City, Albay", "Tacloban City, Leyte", "Cagayan de Oro City, Misamis Oriental",
];

const studentUsers: DemoUser[] = studentNames.map((name, index) => {
  const [researchInterests, expertiseTags, specialization] = researchProfiles[index % researchProfiles.length];
  const university = index < 3 ? universityById["pup-san-juan"] : demoUniversities[index % demoUniversities.length];
  return {
    id: `student-${String(index + 1).padStart(2, "0")}`,
    name,
    role: "Student / Researcher",
    status: "Active",
    detail: "Demo research workspace account.",
    location: studentLocations[index % studentLocations.length],
    universityId: university.id,
    universityName: university.name,
    researchInterests,
    expertiseTags,
    specialization,
    profileStatus: index % 5 === 0 ? "Available" : "Active",
  };
});

const coordinatorNames = [
  "Micah Bugayong", "Pepper Potts", "Happy Hogan", "Maria Rambeau", "Jimmy Woo", "Darcy Lewis", "Everett Ross", "Valkyrie", "Wong",
];

const coordinatorUsers: DemoUser[] = coordinatorNames.map((name, index) => {
  const university = index === 0 ? universityById["pup-san-juan"] : demoUniversities[index];
  return {
    id: `coordinator-${String(index + 1).padStart(2, "0")}`,
    name,
    role: "University Coordinator",
    status: "Active",
    detail: "Demo university coordination account.",
    location: university.location,
    universityId: university.id,
    universityName: university.name,
    researchInterests: "Climate resilience research coordination and community partnerships",
    expertiseTags: ["community planning", "research coordination", "climate resilience"],
    specialization: "Research Program Coordination",
    profileStatus: "Active",
  };
});

export const demoUsers: DemoUser[] = [
  {
    id: "admin-ren-lenon",
    name: "Ren Lenon",
    role: "Platform Administrator",
    status: "Active",
    detail: "Demo platform oversight account.",
    location: "San Juan City, Metro Manila",
    profileStatus: "Active",
  },
  ...barangayUsers,
  ...studentUsers,
  ...coordinatorUsers,
];

export const demoAccountsByRole: Record<Role, string> = {
  "Platform Administrator": "admin-ren-lenon",
  "Barangay Representative": "barangay-01",
  "Student / Researcher": "student-01",
  "University Coordinator": "coordinator-01",
};

export const researcherProfiles = demoUsers.filter((user) => user.role === "Student / Researcher");

export const seedConcerns: Concern[] = [
  { id: "concern-001", title: "Seasonal flooding around Sitio Riverside", category: "Flooding", location: "Brgy. San Isidro, Marikina City", status: "Matching", date: "Nov 18, 2026", submittedBy: "barangay-01", reviewDecision: "Verified", reviewedBy: "admin-ren-lenon", reviewedAt: "Dec 1, 2026", reviewReason: "Fictional demo verification: the concern contains enough community context for research exploration." },
  { id: "concern-002", title: "Water access during the dry months", category: "Water Shortages", location: "San Jose, Occidental Mindoro", status: "Matching", date: "Nov 12, 2026", submittedBy: "barangay-20" },
  { id: "concern-003", title: "Rice plots affected by prolonged heat", category: "Drought", location: "Tuguegarao City, Cagayan", status: "In Research", date: "Oct 29, 2026", submittedBy: "barangay-03" },
  { id: "concern-004", title: "Drainage overflow near the public market", category: "Flooding", location: "Tacloban City, Leyte", status: "Submitted", date: "Oct 24, 2026", submittedBy: "barangay-05" },
  { id: "concern-005", title: "Rainwater storage for dry-season households", category: "Water Shortages", location: "Quezon City, Metro Manila", status: "Matching", date: "Oct 18, 2026", submittedBy: "barangay-07" },
  { id: "concern-006", title: "Heat stress in vegetable growing areas", category: "Agriculture", location: "Cebu City, Cebu", status: "Under Review", date: "Oct 10, 2026", submittedBy: "barangay-09" },
  { id: "concern-007", title: "Community evacuation route mapping", category: "Flooding", location: "Cagayan de Oro City, Misamis Oriental", status: "In Research", date: "Sep 28, 2026", submittedBy: "barangay-14" },
  { id: "concern-008", title: "Water quality monitoring for shared wells", category: "Water Shortages", location: "Iloilo City, Iloilo", status: "Matching", date: "Sep 21, 2026", submittedBy: "barangay-15" },
  { id: "concern-009", title: "Slope runoff during intense rainfall", category: "Flooding", location: "Baguio City, Benguet", status: "Submitted", date: "Sep 12, 2026", submittedBy: "barangay-16" },
  { id: "concern-010", title: "Farm irrigation planning during El Niño", category: "Drought", location: "Legazpi City, Albay", status: "In Research", date: "Sep 03, 2026", submittedBy: "barangay-19" },
];

export const studentProposals: Proposal[] = [
  { id: "proposal-001", title: "Community water access mapping", concernId: "concern-002", concern: "Water access during the dry months", researcher: "James Alvarez", researcherId: "student-01", universityId: "pup-san-juan", date: "Nov 20, 2026", status: "Under Review", focus: "Water management and local infrastructure" },
  { id: "proposal-002", title: "Flood route documentation study", concernId: "concern-001", concern: "Seasonal flooding around Sitio Riverside", researcher: "Francis Salonga", researcherId: "student-02", universityId: "pup-san-juan", date: "Nov 8, 2026", status: "Draft", focus: "Community flood mapping and early warning" },
  { id: "proposal-003", title: "Heat-resilient rice monitoring", concernId: "concern-003", concern: "Rice plots affected by prolonged heat", researcher: "Jericho Mascarenas", researcherId: "student-03", universityId: "pup-san-juan", date: "Oct 30, 2026", status: "Submitted", focus: "Agricultural technology and crop resilience" },
  { id: "proposal-004", title: "Market drainage observation project", concernId: "concern-004", concern: "Drainage overflow near the public market", researcher: "Sandra Marie Francisco", researcherId: "student-04", universityId: "mapua-manila", date: "Oct 26, 2026", status: "Accepted", focus: "Urban drainage and disaster risk reduction" },
  { id: "proposal-005", title: "Household rainwater storage study", concernId: "concern-005", concern: "Rainwater storage for dry-season households", researcher: "Nebula", researcherId: "student-05", universityId: "ust-manila", date: "Oct 20, 2026", status: "Under Review", focus: "Water conservation and community planning" },
  { id: "proposal-006", title: "Vegetable farm heat mapping", concernId: "concern-006", concern: "Heat stress in vegetable growing areas", researcher: "Mantis", researcherId: "student-06", universityId: "silliman-dumaguete", date: "Oct 12, 2026", status: "Submitted", focus: "Climate-smart agriculture and data analytics" },
  { id: "proposal-007", title: "Evacuation route GIS prototype", concernId: "concern-007", concern: "Community evacuation route mapping", researcher: "Loki Laufeyson", researcherId: "student-07", universityId: "usc-cebu", date: "Oct 01, 2026", status: "Accepted", focus: "GIS-based disaster preparedness" },
  { id: "proposal-008", title: "Shared well monitoring plan", concernId: "concern-008", concern: "Water quality monitoring for shared wells", researcher: "Jennifer Walters", researcherId: "student-08", universityId: "addu-davao", date: "Sep 25, 2026", status: "Declined", focus: "Environmental monitoring and water safety" },
  { id: "proposal-009", title: "Slope runoff awareness toolkit", concernId: "concern-009", concern: "Slope runoff during intense rainfall", researcher: "Kate Bishop", researcherId: "student-09", universityId: "vsu-leyte", date: "Sep 18, 2026", status: "Accepted", focus: "Landslide risk awareness and community preparedness" },
  { id: "proposal-010", title: "Farm irrigation planning model", concernId: "concern-010", concern: "Farm irrigation planning during El Niño", researcher: "Yelena Belova", researcherId: "student-10", universityId: "usc-cebu", date: "Sep 10, 2026", status: "Accepted", focus: "Climate-resilient agriculture and water conservation" },
];

export const studentResearch: ResearchProject[] = [
  { id: "project-001", title: "RiverWatch", community: "Brgy. San Isidro, Marikina City", focus: "Community flood mapping and early warning research", stage: "Field interviews", progress: "68%", proposalId: "proposal-004", concernId: "concern-001", researcherId: "student-04", universityId: "mapua-manila" },
  { id: "project-002", title: "Evacuation Route Atlas", community: "Legazpi City, Albay", focus: "GIS-supported evacuation planning", stage: "Mapping sprint", progress: "42%", proposalId: "proposal-007", concernId: "concern-007", researcherId: "student-07", universityId: "usc-cebu" },
];

export const coordinatorResearchers = researcherProfiles.map((researcher) => ({
  id: researcher.id,
  name: researcher.name,
  interests: researcher.researchInterests ?? "Climate resilience research",
  expertiseTags: researcher.expertiseTags ?? [],
  specialization: researcher.specialization ?? "Interdisciplinary research",
  universityId: researcher.universityId,
  universityName: researcher.universityName,
  location: researcher.location,
  proposals: studentProposals.filter((proposal) => proposal.researcherId === researcher.id).length,
  collaborations: studentResearch.filter((project) => project.researcherId === researcher.id).length,
}));

const collaborationMilestones = [
  ["Community Problem Validation", "Confirm the concern, local context, and community needs."],
  ["Research Planning", "Agree on objectives, responsibilities, and methods."],
  ["Data Collection", "Gather field observations, interviews, or environmental data."],
  ["Research and Development", "Analyze evidence and develop the proposed output."],
  ["Testing and Evaluation", "Review the output with relevant participants."],
  ["Community Presentation", "Present findings and discuss next steps with the community."],
] as const;

function makeMilestones(id: string, researcherId: string, completed: number): CollaborationMilestone[] {
  return collaborationMilestones.map(([title, description], index) => ({
    id: `${id}-milestone-${index + 1}`,
    title,
    description,
    status: index < completed ? "Completed" : index === completed ? "In Progress" : "Not Started",
    assignedParticipantId: researcherId,
    targetDate: `2027-${String(Math.min(index + 1, 9)).padStart(2, "0")}-15`,
    ...(index < completed ? { completionDate: `2026-${String(Math.min(index + 9, 12)).padStart(2, "0")}-20` } : {}),
  }));
}

const collaborationSeeds = [
  ["collab-001", "Flood risk mapping in Marikina City", "concern-001", "proposal-002", "Flooding", "Marikina City, Metro Manila", "Map flood-prone routes and improve local early-warning information.", "GIS route map and community preparedness guide.", "student-02", ["up-diliman", "ateneo-manila"], ["student-02", "student-01"], 2, "Active"],
  ["collab-002", "Water conservation in San Jose", "concern-002", "proposal-001", "Water Shortages", "San Jose, Occidental Mindoro", "Identify practical household water-saving and storage options.", "Water conservation recommendations and storage prototype.", "student-01", ["up-diliman", "dlsu-manila"], ["student-01", "student-05"], 3, "Active"],
  ["collab-003", "Agricultural drought resilience in Tuguegarao", "concern-003", "proposal-003", "Drought", "Tuguegarao City, Cagayan", "Support farm planning during prolonged heat and limited water availability.", "Climate-smart agriculture recommendations.", "student-03", ["dlsu-manila", "vsu-leyte"], ["student-03", "student-10"], 2, "Planning"],
  ["collab-004", "Coastal flooding preparedness in Tacloban", "concern-004", "proposal-004", "Flooding", "Tacloban City, Leyte", "Improve awareness of coastal flood exposure and evacuation routes.", "Coastal risk map and preparedness guide.", "student-04", ["mapua-manila", "vsu-leyte"], ["student-04", "student-07"], 4, "Active"],
  ["collab-005", "Urban heat monitoring in Quezon City", "concern-005", "proposal-005", "Water Shortages", "Quezon City, Metro Manila", "Combine heat observations with water-access planning for vulnerable areas.", "Environmental monitoring proposal and heat map.", "student-05", ["ust-manila", "ateneo-manila"], ["student-05", "student-09"], 1, "Planning"],
  ["collab-006", "Rainwater harvesting in Cebu City", "concern-006", "proposal-006", "Agriculture", "Cebu City, Cebu", "Explore rainwater collection for community gardens and households.", "Rainwater harvesting design brief.", "student-06", ["usc-cebu", "silliman-dumaguete"], ["student-06", "student-08"], 3, "Active"],
  ["collab-007", "Landslide risk awareness in Baguio", "concern-009", "proposal-009", "Flooding", "Baguio City, Benguet", "Make rainfall and slope-risk information easier to understand locally.", "Risk awareness toolkit and map prototype.", "student-09", ["vsu-leyte", "up-diliman"], ["student-09", "student-02"], 5, "Active"],
  ["collab-008", "Flood early warning in Cagayan de Oro", "concern-007", "proposal-007", "Flooding", "Cagayan de Oro City, Misamis Oriental", "Document early-warning communication gaps and possible improvements.", "Early-warning communication plan.", "student-07", ["usc-cebu", "addu-davao"], ["student-07", "student-04"], 6, "Completed"],
  ["collab-009", "Climate-resilient agriculture in Iloilo", "concern-008", "proposal-008", "Water Shortages", "Iloilo City, Iloilo", "Study water-quality and irrigation information for local growers.", "Agricultural monitoring recommendations.", "student-08", ["addu-davao", "silliman-dumaguete"], ["student-08", "student-03"], 2, "On Hold"],
  ["collab-010", "Community disaster preparedness in Legazpi", "concern-010", "proposal-010", "Drought", "Legazpi City, Albay", "Connect local preparedness planning with climate and agriculture observations.", "Community preparedness guide and presentation.", "student-10", ["usc-cebu", "up-diliman"], ["student-10", "student-06"], 4, "Active"],
] as const;

export const demoCollaborations: ResearchCollaboration[] = collaborationSeeds.map(([id, title, concernId, proposalId, category, location, communityNeeds, expectedDeliverables, leadResearcherId, universityIds, researcherIds, completed, status]) => ({
  id,
  title,
  concernId,
  proposalId,
  category,
  location,
  communityNeeds,
  expectedDeliverables,
  leadResearcherId,
  leadCoordinatorId: `coordinator-${(universityIds.length % 9) + 1}`,
  universityIds: [...universityIds],
  researcherIds: [...researcherIds],
  responsibilities: Object.fromEntries(universityIds.map((universityId, index) => [universityId, index === 0 ? "Lead research and field coordination" : "Supporting analysis and evaluation"])),
  status,
  milestones: makeMilestones(id, leadResearcherId, completed),
  feedback: [{ id: `${id}-feedback-1`, authorId: "barangay-01", note: "Demo validation note for discussion with the community.", date: "Dec 2, 2026", type: "Validation note" }],
  outputs: [{ id: `${id}-output-1`, title: expectedDeliverables, description: "Fictional demonstration deliverable for the prototype workflow.", status: completed === 6 ? "Completed" : completed > 3 ? "In Progress" : "Planned" }],
  implementationStatus: completed === 6 ? "Proposed for Community Implementation" : "Planned",
  updatedAt: "Dec 5, 2026",
}));

export const matchingConnections: Record<string, { field: string; detail: string }> = {
  Flooding: { field: "Community flood mapping and early warning", detail: "A demonstration connection for research on drainage, mapping, and local preparedness." },
  "Water Shortages": { field: "Water management and local infrastructure", detail: "A demonstration connection for research on reliable access, conservation, and community water systems." },
  Drought: { field: "Climate-smart agriculture and water conservation", detail: "A demonstration connection for research on crop resilience, soil conditions, and adaptation practices." },
  Agriculture: { field: "Climate-smart agriculture and monitoring", detail: "A demonstration connection for research on crops, heat stress, and local farm adaptation." },
};

export const submissionStatuses = ["All statuses", "Under Review", "Matching", "In Research"] as const;

export { universityById };
