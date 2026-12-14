const collaborationTransitions: Record<string, readonly string[]> = {
  Planning: ["Active", "On Hold", "Suspended", "Discontinued"],
  Active: ["On Hold", "Suspended", "Discontinued", "Completed"],
  "On Hold": ["Active", "Suspended", "Discontinued"],
  Suspended: ["Active", "Discontinued"],
  Discontinued: [],
  Completed: [],
};

export function getAllowedCollaborationStatuses(status: string) {
  return collaborationTransitions[status] ?? [];
}

export function canTransitionCollaboration(status: string, nextStatus: string) {
  return status === nextStatus || getAllowedCollaborationStatuses(status).includes(nextStatus);
}

export function nextMilestoneStatus(status: string) {
  return ({ "Not Started": "In Progress", "In Progress": "Completed", Completed: "In Progress" } as Record<string, string>)[status] ?? "Not Started";
}

export function isConcernReviewable(status: string) {
  return status === "Submitted" || status === "Resubmitted" || status === "Under Review";
}
