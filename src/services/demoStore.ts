import { demoAccountsByRole, demoUsers, seedConcerns, studentProposals } from "../data/demo";
import type { Concern, DemoSession, DemoUser, Proposal, Role } from "../types/domain";
import { isRole } from "../utils/roles";

export const demoUser = {
  displayName: "Ren Lenon",
  initials: "R",
  role: "Platform Administrator" as Role,
};

const VERIFIED_MATCHING_DEMO_MIGRATION = "resilia-verified-matching-demo-v1";

export function readDemoSession(): DemoSession | null {
  const rawSession = localStorage.getItem("resilia-demo-session");
  if (rawSession !== null) {
    try {
      const session = JSON.parse(rawSession) as { active?: boolean; role?: string; userId?: string; route?: string } | null;
      const sessionRole = session?.role ?? null;
      if (session?.active && isRole(sessionRole)) {
        const userId = session.userId && demoUsers.some((user) => user.id === session.userId && user.role === sessionRole)
          ? session.userId
          : demoAccountsByRole[sessionRole];
        return { active: true, role: sessionRole, userId, route: session.route?.startsWith("/app") ? session.route : "/app" };
      }
    } catch {
      // Fall through to the legacy role key below.
    }
    localStorage.removeItem("resilia-demo-session");
    return null;
  }
  const storedRole = localStorage.getItem("resilia-role");
  return isRole(storedRole) ? { active: true, role: storedRole, userId: demoAccountsByRole[storedRole], route: "/app" } : null;
}

export function getActiveDemoRole(): Role | null {
  return readDemoSession()?.role ?? null;
}

export function startDemoSession(role: Role) {
  localStorage.setItem("resilia-role", role);
  localStorage.setItem("resilia-demo-session", JSON.stringify({ active: true, role, userId: demoAccountsByRole[role], route: "/app" } satisfies DemoSession));
}

export function rememberDemoRoute(path: string, role: Role) {
  if (!path.startsWith("/app")) return;
  const userId = readDemoSession()?.userId ?? demoAccountsByRole[role];
  localStorage.setItem("resilia-demo-session", JSON.stringify({ active: true, role, userId, route: path } satisfies DemoSession));
}

export function getActiveDemoUser(): DemoUser | null {
  const session = readDemoSession();
  if (!session) return null;
  return demoUsers.find((user) => user.id === session.userId && user.role === session.role) ?? null;
}

export function getStored(): Concern[] {
  try {
    const stored = JSON.parse(localStorage.getItem("resilia-concerns") || "null");
    const concerns = Array.isArray(stored) ? stored : seedConcerns;
    const normalized = concerns.map((concern, index) => ({
      ...concern,
      id: concern.id ?? `concern-${index + 1}-${concern.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    }));
    if (!Array.isArray(stored) || localStorage.getItem(VERIFIED_MATCHING_DEMO_MIGRATION) === "1") return normalized;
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
      return migrated;
    }
    localStorage.setItem(VERIFIED_MATCHING_DEMO_MIGRATION, "1");
    return normalized;
  } catch {
    return seedConcerns;
  }
}

export function saveConcerns(concerns: Concern[]) {
  localStorage.setItem("resilia-concerns", JSON.stringify(concerns));
  return concerns;
}

export function updateConcernReview(id: string, status: Concern["status"], reviewerId: string, reason: string) {
  const next = getStored().map((concern) => concern.id === id ? {
    ...concern,
    status,
    reviewedBy: reviewerId,
    reviewedAt: new Date().toISOString().slice(0, 10),
    reviewReason: reason,
    reviewDecision: status === "Matching" ? "Verified" as const : status === "Rejected" ? "Rejected" as const : "Clarification Requested" as const,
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
