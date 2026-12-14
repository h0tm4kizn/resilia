import type { ComponentType, ReactNode } from "react";
import type { Concern, Proposal, ResearchCollaboration } from "../../types/domain";

export type ShellComponent = ComponentType<{ children: ReactNode }>;
export type WorkspaceUtilitiesComponent = ComponentType;
export type BadgeComponent = ComponentType<{ children: ReactNode }>;
export type ButtonComponent = ComponentType<{
  children: ReactNode;
  onClick?: () => void;
  light?: boolean;
  href?: string;
}>;
export type ModalComponent = ComponentType<{
  children: ReactNode;
  className?: string;
  dirty?: boolean;
  onClose: () => void;
  title: string;
}>;
export type SelectComponent = ComponentType<{
  value: string;
  onChange: (value: string) => void;
  options?: readonly string[];
  ariaLabel?: string;
}>;

export type StudentPageDependencies = {
  Shell: ShellComponent;
  WorkspaceUtilities: WorkspaceUtilitiesComponent;
  Badge: BadgeComponent;
  Button: ButtonComponent;
  Modal: ModalComponent;
  SubmissionStatusSelect: SelectComponent;
  getStored: () => Concern[];
  getStoredProposals: () => Proposal[];
  getCollaborations: () => ResearchCollaboration[];
  getDisplayName: () => string;
};

export type ConcernDetailsProps = {
  concern: Concern;
  onClose: () => void;
  dependencies: StudentPageDependencies;
};

export type StudentPageProps = {
  dependencies: StudentPageDependencies;
};
