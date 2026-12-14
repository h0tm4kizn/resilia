import type { ComponentType, ReactNode } from "react";
import type { Concern, Proposal, ResearchCollaboration } from "../../types/domain";

type ShellComponent = ComponentType<{ children: ReactNode }>;
type WorkspaceUtilitiesComponent = ComponentType;
type ButtonComponent = ComponentType<{ children: ReactNode; onClick?: () => void; light?: boolean; href?: string }>;
type BadgeComponent = ComponentType<{ children: ReactNode }>;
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
  matchTriggerWidth?: boolean;
  className?: string;
}>;

export type AdministratorPageDependencies = {
  Shell: ShellComponent;
  WorkspaceUtilities: WorkspaceUtilitiesComponent;
  Button: ButtonComponent;
  Badge: BadgeComponent;
  Modal: ModalComponent;
  SubmissionStatusSelect: SelectComponent;
  getStored: () => Concern[];
  getStoredProposals: () => Proposal[];
  getDisplayName: () => string;
  getCollaborations: () => ResearchCollaboration[];
};

export type AdministratorPageProps = {
  dependencies: AdministratorPageDependencies;
};
