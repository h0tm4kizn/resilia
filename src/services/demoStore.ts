import { demoAccountsByRole, demoUsers, seedConcerns, studentProposals } from "../data/demo";
import type { Concern, ConcernReview, DemoSession, DemoUser, Proposal, Role } from "../types/domain";
import { isRole } from "../utils/roles";

export const demoUser = {
  displayName: "Ren Lenon",
  initials: "R",
  role: "Platform Administrator" as Role,
};

const VERIFIED_MATCHING_DEMO_MIGRATION = "resilia-verified-matching-demo-v1";
const SEED_WORKFLOW_INTEGRITY_MIGRATION = "resilia-seed-workflow-integrity-v1";
const DEMO_USER_STATUS_STORAGE = "resilia-demo-user-statuses";

export function getStoredUsers(): DemoUser[] {
  try {
    const statuses = JSON.parse(localStorage.getItem(DEMO_USER_STATUS_STORAGE) ?? "null") as Record<string, "Active" | "Inactive"> | null;
    return demoUsers.map((user) => ({ ...user, status: statuses?.[user.id] ?? user.status }));
  } catch {
    return demoUsers;
  }
}

export function updateDemoUserStatus(userId: string, status: "Active" | "Inactive") {
  let statuses: Record<string, "Active" | "Inactive"> = {};
  try {
    statuses = JSON.parse(localStorage.getItem(DEMO_USER_STATUS_STORAGE) ?? "{}") ?? {};
  } catch {
    statuses = {};
  }
  statuses[userId] = status;
  localStorage.setItem(DEMO_USER_STATUS_STORAGE, JSON.stringify(statuses));
  return getStoredUsers();
}

export function readDemoSession(): DemoSession | null {
  const rawSession = localStorage.getItem("resilia-demo-session");
  if (rawSession !== null) {
    try {
      const session = JSON.parse(rawSession) as { active?: boolean; role?: string; userId?: string; route?: string } | null;
      const sessionRole = session?.role ?? null;
      if (session?.active && isRole(sessionRole)) {
        const users = getStoredUsers();
        const userId = session.userId && users.some((user) => user.id === session.userId && user.role === sessionRole && user.status === "Active")
          ? session.userId
          : demoAccountsByRole[sessionRole];
        if (!users.some((user) => user.id === userId && user.status === "Active")) return null;
        return { active: true, role: sessionRole, userId, route: session.route?.startsWith("/app") ? session.route : "/app" };
      }
    } catch {
      // Fall through to the legacy role key below.
    }
    localStorage.removeItem("resilia-demo-session");
    return null;
  }
  const storedRole = localStorage.getItem("resilia-role");
  return isRole(storedRole) && getStoredUsers().some((user) => user.id === demoAccountsByRole[storedRole] && user.status === "Active") ? { active: true, role: storedRole, userId: demoAccountsByRole[storedRole], route: "/app" } : null;
}

export function getActiveDemoRole(): Role | null {
  return readDemoSession()?.role ?? null;
}

export function startDemoSession(role: Role) {
  const userId = demoAccountsByRole[role];
  if (!getStoredUsers().some((user) => user.id === userId && user.status === "Active")) return false;
  localStorage.setItem("resilia-role", role);
  localStorage.setItem("resilia-demo-session", JSON.stringify({ active: true, role, userId, route: "/app" } satisfies DemoSession));
  return true;
}

export function rememberDemoRoute(path: string, role: Role) {
  if (!path.startsWith("/app")) return;
  const userId = readDemoSession()?.userId ?? demoAccountsByRole[role];
  localStorage.setItem("resilia-demo-session", JSON.stringify({ active: true, role, userId, route: path } satisfies DemoSession));
}

export function getActiveDemoUser(): DemoUser | null {
  const session = readDemoSession();
  if (!session) return null;
  return getStoredUsers().find((user) => user.id === session.userId && user.role === session.role) ?? null;
}

export function getStored(): Concern[] {
  try {
    const stored = JSON.parse(localStorage.getItem("resilia-concerns") || "null");
    const concerns = Array.isArray(stored) ? stored : seedConcerns;
    const normalized = concerns.map((concern, index) => ({
      ...concern,
      id: concern.id ?? `concern-${index + 1}-${concern.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    }));
    if (!Array.isArray(stored) || localStorage.getItem(VERIFIED_MATCHING_DEMO_MIGRATION) === "1") return migrateSeedWorkflowConcerns(normalized);
    const target = normalized.find((concern) => concern.id === "concern-001" && concern.submittedBy === "barangay-01");
    const untouchedLegacyRecord = target && !target.reviewDecision && !target.reviewedBy && target.status === "Under Review";
    if (untouchedLegacyRecord) {
      const migrated = normalized.map((concern) => concern.id === target.id ? {
        ...concern,
        status: "Matching",
        reviewedBy: "admin-ren-lenon",
        reviewedAt: "Dec 1, 2026",
        reviewDecision: "Verified" as const,
        reviewReason: "Fictional demo verification: the concern contains enough community context for research exploration.",
      } : concern);
      saveConcerns(migrated);
      localStorage.setItem(VERIFIED_MATCHING_DEMO_MIGRATION, "1");
      return migrateSeedWorkflowConcerns(migrated);
    }
    localStorage.setItem(VERIFIED_MATCHING_DEMO_MIGRATION, "1");
    return migrateSeedWorkflowConcerns(normalized);
  } catch {
    return seedConcerns;
  }
}

function migrateSeedWorkflowConcerns(concerns: Concern[]) {
  if (localStorage.getItem(SEED_WORKFLOW_INTEGRITY_MIGRATION) === "1") return concerns;
  const verifiedSeedIds = new Set(["concern-004", "concern-007", "concern-009", "concern-010"]);
  let changed = false;
  const next = concerns.map((concern) => {
    if (concern.reviewDecision === "Clarification Requested" && concern.status === "Under Review") {
      changed = true;
      return { ...concern, status: "Clarification Requested" as const };
    }
    if (!verifiedSeedIds.has(concern.id) || concern.reviewDecision || concern.reviewHistory?.length) return concern;
    const expectedStatus = concern.id === "concern-009" ? "Submitted" : concern.id === "concern-004" ? "Submitted" : "In Research";
    if (concern.status !== expectedStatus) return concern;
    changed = true;
    return {
      ...concern,
      status: concern.id === "concern-004" || concern.id === "concern-009" ? "Matching" as const : "In Research" as const,
      reviewedBy: "admin-ren-lenon",
      reviewedAt: "Dec 1, 2026",
      reviewDecision: "Verified" as const,
      reviewReason: "Fictional demo verification: this seeded concern is eligible for the associated research workflow.",
      reviewHistory: [{ decision: "Verified" as const, reviewerId: "admin-ren-lenon", date: "Dec 1, 2026", reason: "Fictional demo verification: this seeded concern is eligible for the associated research workflow." }],
    };
  });
  if (changed) saveConcerns(next);
  localStorage.setItem(SEED_WORKFLOW_INTEGRITY_MIGRATION, "1");
  return next;
}

export function saveConcerns(concerns: Concern[]) {
  localStorage.setItem("resilia-concerns", JSON.stringify(concerns));
  return concerns;
}

export function updateConcernReview(id: string, status: "Matching" | "Clarification Requested" | "Rejected", reviewerId: string, reason: string) {
  const reviewer = getStoredUsers().find((user) => user.id === reviewerId);
  if (reviewer?.role !== "Platform Administrator" || reviewer.status !== "Active") throw new Error("Only an active Platform Administrator can review concerns.");
  const current = getStored().find((concern) => concern.id === id);
  if (!current || !["Submitted", "Resubmitted", "Under Review"].includes(current.status) || (current.status === "Under Review" && current.reviewDecision)) throw new Error("Only submitted concerns can be reviewed.");
  if (status !== "Matching" && !reason.trim()) throw new Error("A review explanation is required for this decision.");
  const reviewedAt = new Date().toISOString().slice(0, 10);
  const decision = (status === "Matching" ? "Verified" : status === "Rejected" ? "Rejected" : "Clarification Requested") as NonNullable<Concern["reviewDecision"]>;
  const history: ConcernReview = { decision, reviewerId, date: reviewedAt, ...(reason.trim() ? { reason: reason.trim() } : {}) };
  const next = getStored().map((concern) => concern.id === id ? {
    ...concern,
    status,
    reviewedBy: reviewerId,
    reviewedAt,
    reviewReason: reason.trim(),
    reviewDecision: decision,
    reviewHistory: [...(concern.reviewHistory ?? []), history],
  } : concern);
  return saveConcerns(next);
}

export function respondToConcernClarification(id: string, representativeId: string, response: string, updates: Pick<Concern, "title" | "description" | "location" | "category">) {
  const representative = getStoredUsers().find((user) => user.id === representativeId);
  if (representative?.role !== "Barangay Representative" || representative.status !== "Active") throw new Error("Only an active Barangay Representative can respond to clarification.");
  const current = getStored().find((concern) => concern.id === id);
  if (!current || current.submittedBy !== representativeId || current.status !== "Clarification Requested") throw new Error("Only the submitting representative can resubmit a concern awaiting clarification.");
  if (!response.trim() || !updates.title.trim() || !updates.description?.trim() || !updates.location.trim()) throw new Error("Provide the requested response, title, description, and affected location.");
  const date = new Date().toISOString();
  const history: ConcernReview = { decision: "Resubmitted", reviewerId: representativeId, date, response: response.trim() };
  const next = getStored().map((concern) => concern.id === id ? {
    ...concern,
    ...updates,
    title: updates.title.trim(),
    description: updates.description?.trim(),
    location: updates.location.trim(),
    affectedLocation: updates.location.trim(),
    status: "Resubmitted" as const,
    clarificationResponse: response.trim(),
    reviewHistory: [...(concern.reviewHistory ?? []), history],
    date,
  } : concern);
  return saveConcerns(next);
}

export function getStoredProposals(): Proposal[] {
  try {
    const stored = JSON.parse(localStorage.getItem("resilia-proposals") ?? "null");
    return Array.isArray(stored) ? stored.map((proposal, index) => ({
      ...proposal,
      id: proposal.id ?? `proposal-legacy-${index + 1}-${String(proposal.title ?? "proposal").toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    })) : studentProposals;
  } catch {
    return studentProposals;
  }
}

export function saveProposals(proposals: Proposal[]) {
  localStorage.setItem("resilia-proposals", JSON.stringify(proposals));
  return proposals;
}

export function getDisplayName() {
  const user = getActiveDemoUser() ?? demoUsers.find((candidate) => candidate.id === demoAccountsByRole[demoUser.role]);
  if (!user) return demoUser.displayName;
  const scopedUserId = localStorage.getItem("resilia-display-name-user-id");
  return scopedUserId === user.id ? localStorage.getItem("resilia-display-name") || user.name : user.name;
}

export function getDisplayInitials() {
  const name = getDisplayName();
  return name.trim().split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase() || demoUser.initials;
}

export function logoutDemo(nav: (to: string, options?: { replace?: boolean }) => void) {
  localStorage.removeItem("resilia-role");
  localStorage.removeItem("resilia-demo-session");
  nav("/", { replace: true });
}
