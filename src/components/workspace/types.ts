import type { Concern, Proposal, Role, WorkspaceNotification, WorkspaceSearchResult } from "../../types/domain";

export type ProfileMenuProps = {
  open: boolean;
  onClose: () => void;
  placement?: "up" | "down";
  displayName: string;
  initials: string;
  role: Role;
  onAccount: () => void;
  onLogout: () => void;
};

export type SidebarProps = {
  mobileOpen: boolean;
  onMobileClose: () => void;
  collapsed: boolean;
  onToggleCollapsed: () => void;
  profileOpen: boolean;
  onToggleProfile: () => void;
  onCloseProfile: () => void;
  pathname: string;
  role: Role;
  displayName: string;
  initials: string;
  onAccount: () => void;
  onLogout: () => void;
};

export type CoordinatorResearcher = { name: string; interests: string };

export type WorkspaceUtilitiesProps = {
  role: Role;
  initials: string;
  concerns: Concern[];
  proposals: Proposal[];
  coordinatorResearchers: CoordinatorResearcher[];
  notificationsEnabled: boolean;
  readIds: string[];
  onRead: (id: string) => void;
  onMarkAllRead: (ids: string[]) => void;
  onNavigate: (to: string) => void;
};

export type WorkspaceData = {
  searchResults: WorkspaceSearchResult[];
  notifications: WorkspaceNotification[];
};

export type SidebarContainerProps = {
  mobileOpen: boolean;
  onMobileClose: () => void;
  pathname: string;
  role: Role;
  displayName: string;
  initials: string;
  onAccount: () => void;
  onLogout: () => void;
};

export type WorkspaceUtilitiesContainerProps = {
  role: Role;
  initials: string;
  concerns: Concern[];
  proposals: Proposal[];
  coordinatorResearchers: CoordinatorResearcher[];
  onNavigate: (to: string) => void;
};
