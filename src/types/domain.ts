export type Role =
  | "Barangay Representative"
  | "Student / Researcher"
  | "University Coordinator"
  | "Platform Administrator";

export type Concern = {
  id: string;
  title: string;
  category: string;
  location: string;
  status: string;
  date: string;
  submittedBy?: string;
  description?: string;
  consentGiven?: boolean;
  reviewedBy?: string;
  reviewedAt?: string;
  reviewReason?: string;
  reviewDecision?: "Verified" | "Clarification Requested" | "Rejected";
};

export type DemoSession = { active: true; role: Role; userId: string; route: string };

export type Proposal = {
  id?: string;
  title: string;
  concernId?: string;
  concern: string;
  researcher: string;
  researcherId?: string;
  universityId?: string;
  date: string;
  status: "Draft" | "Submitted" | "Under Review" | "Accepted" | "Declined";
  focus: string;
  submittedAt?: string;
  reviewedBy?: string;
  reviewedAt?: string;
  reviewReason?: string;
  collaborationId?: string;
};

export type DemoUniversity = {
  id: string;
  name: string;
  location: string;
};

export type DemoUser = AdminUser & {
  location: string;
  universityId?: string;
  universityName?: string;
  barangay?: string;
  concernCategories?: string[];
  researchInterests?: string;
  expertiseTags?: string[];
  specialization?: string;
  profileStatus?: "Active" | "Available";
};

export type ResearchProject = {
  id: string;
  title: string;
  community: string;
  focus: string;
  stage: string;
  progress: string;
  proposalId?: string;
  concernId?: string;
  researcherId?: string;
  universityId?: string;
};

export type CollaborationStatus = "Planning" | "Active" | "Completed" | "On Hold";
export type MilestoneStatus = "Not Started" | "In Progress" | "Completed";
export type ImplementationStatus = "Planned" | "In Progress" | "Proposed for Community Implementation" | "Pilot Implementation" | "Implemented";

export type CollaborationMilestone = {
  id: string;
  title: string;
  description: string;
  status: MilestoneStatus;
  assignedParticipantId: string;
  targetDate: string;
  completionDate?: string;
};

export type CollaborationFeedback = {
  id: string;
  authorId: string;
  note: string;
  date: string;
  type: "Validation note" | "Community feedback" | "Consultation record";
};

export type ResearchOutput = {
  id: string;
  title: string;
  description: string;
  status: "Planned" | "In Progress" | "Completed";
};

export type ResearchCollaboration = {
  id: string;
  title: string;
  concernId: string;
  proposalId: string;
  category: string;
  location: string;
  communityNeeds: string;
  expectedDeliverables: string;
  leadResearcherId: string;
  leadCoordinatorId: string;
  universityIds: string[];
  researcherIds: string[];
  responsibilities: Record<string, string>;
  status: CollaborationStatus;
  milestones: CollaborationMilestone[];
  feedback: CollaborationFeedback[];
  outputs: ResearchOutput[];
  implementationStatus: ImplementationStatus;
  updatedAt: string;
};

export type WorkspaceSearchResult = {
  type: string;
  title: string;
  meta: string;
  to: string;
};

export type WorkspaceNotification = {
  id: string;
  text: string;
  meta: string;
  to: string;
};

export type AdminUser = {
  id: string;
  name: string;
  role: Role;
  status: "Active";
  detail: string;
};

export type SubmissionStatus =
  | "All statuses"
  | "Under Review"
  | "Matching"
  | "In Research";
