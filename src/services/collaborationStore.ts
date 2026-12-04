import { demoCollaborations } from "../data/demo";
import type { Concern, Proposal, ResearchCollaboration } from "../types/domain";

const STORAGE_KEY = "resilia-collaborations";

export function getCollaborations(): ResearchCollaboration[] {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    return Array.isArray(stored) ? stored : demoCollaborations;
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

export function addUniversityToCollaboration(id: string, universityId: string) {
  return updateCollaboration(id, (collaboration) => collaboration.universityIds.includes(universityId)
    ? collaboration
    : { ...collaboration, universityIds: [...collaboration.universityIds, universityId] });
}

export function assignResearcherToCollaboration(id: string, researcherId: string) {
  return updateCollaboration(id, (collaboration) => collaboration.researcherIds.includes(researcherId)
    ? collaboration
    : { ...collaboration, researcherIds: [...collaboration.researcherIds, researcherId] });
}

export function updateMilestoneStatus(id: string, milestoneId: string) {
  return updateCollaboration(id, (collaboration) => ({
    ...collaboration,
    milestones: collaboration.milestones.map((milestone) => milestone.id === milestoneId
      ? {
        ...milestone,
        status: milestone.status === "Completed" ? "In Progress" : "Completed",
        completionDate: milestone.status === "Completed" ? undefined : new Date().toISOString().slice(0, 10),
      }
      : milestone),
  }));
}

export function createCollaborationFromProposal(proposal: Proposal, concern: Concern, coordinatorId: string) {
  const existing = getCollaborations().find((collaboration) => collaboration.proposalId === proposal.id);
  if (existing) return existing;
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
    proposalId: proposal.id ?? id,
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
  return updateCollaboration(id, (collaboration) => ({ ...collaboration, feedback: [...collaboration.feedback, feedback], updatedAt: new Date().toISOString().slice(0, 10) }));
}
