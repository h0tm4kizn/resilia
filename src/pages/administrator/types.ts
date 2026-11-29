import type { ComponentType, ReactNode } from "react";
import type { Concern, Proposal } from "../../types/domain";

type ShellComponent = ComponentType<{ children: ReactNode }>;
type WorkspaceUtilitiesComponent = ComponentType;
type BadgeComponent = ComponentType<{ children: ReactNode }>;
type ModalComponent = ComponentType<{
  children: ReactNode;
  dirty?: boolean;
  onClose: () => void;
  title: string;
}>;
type SelectComponent = ComponentType<{
  value: string;
  onChange: (value: string) => void;
  options?: readonly string[];
  ariaLabel?: string;
}>;

export type AdministratorPageDependencies = {
  Shell: ShellComponent;
  WorkspaceUtilities: WorkspaceUtilitiesComponent;
  Badge: BadgeComponent;
  Modal: ModalComponent;
  SubmissionStatusSelect: SelectComponent;
  getStored: () => Concern[];
  getStoredProposals: () => Proposal[];
  getDisplayName: () => string;
};

export type AdministratorPageProps = {
  dependencies: AdministratorPageDependencies;
};
