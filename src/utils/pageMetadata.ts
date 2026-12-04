import type { Role } from "../types/domain";

const pageNames: Array<[string, string]> = [
  ["/features/community-submissions", "Community Submissions"],
  ["/features/matching-preview", "Matching Preview"],
  ["/features/research-workspace", "Research Workspace"],
  ["/features/accessibility", "Accessible by Design"],
  ["/communities/share-a-concern", "Share a Concern"],
  ["/communities/participation", "Community Participation"],
  ["/communities/accessibility", "Community Accessibility"],
  ["/universities/collaboration", "Research Collaboration"],
  ["/universities/researcher-matching", "Researcher Matching"],
  ["/universities/project-monitoring", "Project Monitoring"],
  ["/app/submissions", "My Submissions"],
  ["/app/matching", "Matching Preview"],
  ["/app/explore", "Explore Concerns"],
  ["/app/proposals", "My Proposals"],
  ["/app/research", "My Research"],
  ["/app/coordinator/proposals", "Research Proposals"],
  ["/app/coordinator/collaborations", "Collaborations"],
  ["/app/coordinator/researchers", "University Researchers"],
  ["/app/admin/users", "User Management"],
  ["/app/admin/submissions", "Community Submissions"],
  ["/app/admin/projects", "Research Projects"],
];

export function getPageTitle(path: string, role: Role) {
  if (path === "/" || path === "") return "RESILIA | A Space for Shared Climate Action";
  if (path === "/login") return "Choose Your Role | RESILIA";
  if (path === "/app/account" || path === "/app/settings") return "My Account | RESILIA";
  if (path === "/app") return `${role} | RESILIA`;
  return `${pageNames.find(([prefix]) => path.startsWith(prefix))?.[1] ?? role} | RESILIA`;
}
