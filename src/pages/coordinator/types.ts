import type { ComponentType, ReactNode } from "react";
import type { Proposal, ResearchCollaboration } from "../../types/domain";

type ShellComponent = ComponentType<{ children: ReactNode }>;
type WorkspaceUtilitiesComponent = ComponentType;
type BadgeComponent = ComponentType<{ children: ReactNode }>;
type ButtonComponent = ComponentType<{
  children: ReactNode;
  onClick?: () => void;
  light?: boolean;
  href?: string;
}>;
type ModalComponent = ComponentType<{
  children: ReactNode;
  className?: string;
  dirty?: boolean;
  onClose: () => void;
  title: string;
}>;
type SelectComponent = ComponentType<{
  value: string;
  onChange: (value: string) => void;
  options?: readonly string[];
  ariaLabel?: string;
  optionLabels?: Record<string, string>;
  optionDetails?: Record<string, string>;
  optionSearchText?: Record<string, string>;
  searchable?: boolean;
  placeholder?: string;
  matchTriggerWidth?: boolean;
}>;

export type CoordinatorPageDependencies = {
  Shell: ShellComponent;
  WorkspaceUtilities: WorkspaceUtilitiesComponent;
  Badge: BadgeComponent;
  Button: ButtonComponent;
  Modal: ModalComponent;
  SubmissionStatusSelect: SelectComponent;
  getStoredProposals: () => Proposal[];
  getCollaborations: () => ResearchCollaboration[];
  getDisplayName: () => string;
};

export type CoordinatorPageProps = {
  dependencies: CoordinatorPageDependencies;
};
