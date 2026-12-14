import type { Concern, ConcernStatus } from "../types/domain";

export const concernStatuses: readonly ConcernStatus[] = ["Draft", "Submitted", "Clarification Requested", "Resubmitted", "Under Review", "Matching", "In Research", "Completed", "Rejected"];
export const concernFilterOptions = ["All statuses", ...concernStatuses] as const;
export const proposalStatuses = ["Draft", "Submitted", "Under Review", "Needs Revision", "Accepted", "Declined"] as const;
export const proposalFilterOptions = ["All statuses", ...proposalStatuses] as const;
export const collaborationStatuses = ["Planning", "Active", "On Hold", "Suspended", "Discontinued", "Completed"] as const;
export const collaborationFilterOptions = ["All statuses", ...collaborationStatuses] as const;
export const pendingConcernStatuses: readonly ConcernStatus[] = ["Submitted", "Resubmitted"];

export function matchesConcernFilter(concern: Concern, filter: string) {
  if (filter === "All statuses") return true;
  if (filter === "Clarification Requested") return concern.status === filter || concern.reviewDecision === filter;
  return concern.status === filter;
}
