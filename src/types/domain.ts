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
};

export type DemoSession = { active: true; role: Role; route: string };

export type Proposal = {
  title: string;
  concernId?: string;
  concern: string;
  researcher: string;
  date: string;
  status: "Draft" | "Submitted" | "Under Review" | "Accepted" | "Declined";
  focus: string;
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
