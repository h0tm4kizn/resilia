import { demoCollaborations, demoUniversities, demoUsers } from "../data/demo";
import type { Concern, Proposal, ResearchCollaboration, CollaborationStatus, MilestoneStatus } from "../types/domain";
import { canTransitionCollaboration, getAllowedCollaborationStatuses as getAllowedStatuses, nextMilestoneStatus } from "./workflowRules";

const STORAGE_KEY = "resilia-collaborations";
const SEED_INTEGRITY_MIGRATION = "resilia-collaboration-seed-integrity-v1";

function assertActiveRole(userId: string, role: "University Coordinator" | "Barangay Representative") {
  const user = demoUsers.find((candidate) => candidate.id === userId);
  if (user?.role !== role || user.status !== "Active") throw new Error(`Only an active ${role} can perform this action.`);
}

export function getCollaborations(): ResearchCollaboration[] {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    if (!Array.isArray(stored)) return demoCollaborations;
    if (localStorage.getItem(SEED_INTEGRITY_MIGRATION) !== "1") {
      const invalidSeedRelationships: Record<string, { proposalId: string; title: string }> = {
        "collab-002": { proposalId: "proposal-001", title: "Water conservation in San Jose" },
        "collab-003": { proposalId: "proposal-003", title: "Agricultural drought resilience in Tuguegarao" },
        "collab-005": { proposalId: "proposal-005", title: "Urban heat monitoring in Quezon City" },
        "collab-006": { proposalId: "proposal-006", title: "Rainwater harvesting in Cebu City" },
        "collab-009": { proposalId: "proposal-008", title: "Climate-resilient agriculture in Iloilo" },
      };
      const next = stored.filter((collaboration) => {
        const expected = invalidSeedRelationships[collaboration.id];
        return !expected || expected.proposalId !== collaboration.proposalId || expected.title !== collaboration.title;
      });
      if (next.length !== stored.length) localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      localStorage.setItem(SEED_INTEGRITY_MIGRATION, "1");
      return next;
    }
    return stored;
  } catch {
    return demoCollaborations;
  }
}

export function saveCollaborations(collaborations: ResearchCollaboration[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(collaborations));
  return collaborations;
}

export function getCollaborationProgress(collaboration: ResearchCollaboration) {
  if (!collaboration.milestones.length) return 0;
  const completed = collaboration.milestones.filter((milestone) => milestone.status === "Completed").length;
  return Math.round((completed / collaboration.milestones.length) * 100);
}

export function updateCollaboration(id: string, update: (collaboration: ResearchCollaboration) => ResearchCollaboration) {
  const next = getCollaborations().map((collaboration) => collaboration.id === id ? update(collaboration) : collaboration);
  saveCollaborations(next);
  return next;
}

export function addUniversityToCollaboration(id: string, universityId: string, coordinatorId: string) {
  assertActiveRole(coordinatorId, "University Coordinator");
  if (!demoUniversities.some((university) => university.id === universityId)) throw new Error("The selected university is not available.");
  return updateCollaboration(id, (collaboration) => collaboration.universityIds.includes(universityId)
    ? collaboration
    : { ...collaboration, universityIds: [...collaboration.universityIds, universityId] });
}

export function assignResearcherToCollaboration(id: string, researcherId: string, coordinatorId: string) {
  assertActiveRole(coordinatorId, "University Coordinator");
  if (!demoUsers.some((user) => user.id === researcherId && user.role === "Student / Researcher")) throw new Error("The selected researcher is not available.");
  return updateCollaboration(id, (collaboration) => collaboration.researcherIds.includes(researcherId)
    ? collaboration
    : { ...collaboration, researcherIds: [...collaboration.researcherIds, researcherId] });
}

export function updateMilestoneStatus(id: string, milestoneId: string, coordinatorId: string) {
  assertActiveRole(coordinatorId, "University Coordinator");
  return updateCollaboration(id, (collaboration) => ({
    ...collaboration,
    milestones: collaboration.milestones.map((milestone) => milestone.id === milestoneId
      ? {
        ...milestone,
        status: nextMilestoneStatus(milestone.status) as MilestoneStatus,
        completionDate: milestone.status === "In Progress" ? new Date().toISOString().slice(0, 10) : undefined,
      }
      : milestone),
  }));
}

export function getAllowedCollaborationStatuses(status: CollaborationStatus) {
  return getAllowedStatuses(status) as readonly CollaborationStatus[];
}

export function updateCollaborationStatus(id: string, status: CollaborationStatus, coordinatorId: string) {
  assertActiveRole(coordinatorId, "University Coordinator");
  const current = getCollaborations().find((collaboration) => collaboration.id === id);
  if (!current || !canTransitionCollaboration(current.status, status)) throw new Error(`Cannot change a ${current?.status ?? "missing"} collaboration to ${status}.`);
  return updateCollaboration(id, (collaboration) => ({ ...collaboration, status, updatedAt: new Date().toISOString().slice(0, 10) }));
}

export function createCollaborationFromProposal(proposal: Proposal, concern: Concern, coordinatorId: string) {
  assertActiveRole(coordinatorId, "University Coordinator");
  const existing = getCollaborations().find((collaboration) => collaboration.proposalId === proposal.id);
  if (existing) return existing;
  if (proposal.status !== "Accepted" || !proposal.id || !proposal.researcherId || !proposal.universityId || !concern.id || concern.reviewDecision !== "Verified" || !["Matching", "In Research"].includes(concern.status)) return null;
  if (!demoUsers.some((user) => user.id === proposal.researcherId && user.role === "Student / Researcher") || !demoUniversities.some((university) => university.id === proposal.universityId)) return null;
  const id = `collab-${proposal.id ?? Date.now()}`;
  const milestones = ["Community Problem Validation", "Research Planning", "Data Collection", "Research and Development", "Testing and Evaluation", "Community Presentation"].map((title, index) => ({
    id: `${id}-milestone-${index + 1}`,
    title,
    description: index === 0 ? "Confirm the concern, local context, and community needs." : "Complete the next phase of the demonstration research workflow.",
    status: index === 0 ? "In Progress" as const : "Not Started" as const,
    assignedParticipantId: proposal.researcherId ?? "",
    targetDate: `2027-${String(index + 1).padStart(2, "0")}-15`,
  }));
  const collaboration: ResearchCollaboration = {
    id,
    title: proposal.title,
    concernId: concern.id,
    proposalId: proposal.id,
    category: concern.category,
    location: concern.location,
    communityNeeds: concern.description ?? concern.title,
    expectedDeliverables: proposal.focus,
    leadResearcherId: proposal.researcherId ?? "",
    leadCoordinatorId: coordinatorId,
    universityIds: proposal.universityId ? [proposal.universityId] : [],
    researcherIds: proposal.researcherId ? [proposal.researcherId] : [],
    responsibilities: proposal.universityId ? { [proposal.universityId]: "Lead research and field coordination" } : {},
    status: "Active",
    milestones,
    feedback: [],
    outputs: [{ id: `${id}-output-1`, title: proposal.focus, description: "Fictional demonstration deliverable.", status: "Planned" }],
    implementationStatus: "Planned",
    updatedAt: new Date().toISOString().slice(0, 10),
  };
  saveCollaborations([...getCollaborations(), collaboration]);
  return collaboration;
}

export function addCollaborationFeedback(id: string, feedback: ResearchCollaboration["feedback"][number]) {
  assertActiveRole(feedback.authorId, "Barangay Representative");
  return updateCollaboration(id, (collaboration) => ({ ...collaboration, feedback: [...collaboration.feedback, feedback], updatedAt: new Date().toISOString().slice(0, 10) }));
}
