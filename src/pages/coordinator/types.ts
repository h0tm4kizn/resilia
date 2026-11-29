import type { ComponentType, ReactNode } from "react";
import type { Proposal } from "../../types/domain";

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

export type CoordinatorPageDependencies = {
  Shell: ShellComponent;
  WorkspaceUtilities: WorkspaceUtilitiesComponent;
  Badge: BadgeComponent;
  Button: ButtonComponent;
  Modal: ModalComponent;
  SubmissionStatusSelect: SelectComponent;
  getStoredProposals: () => Proposal[];
  getDisplayName: () => string;
};

export type CoordinatorPageProps = {
  dependencies: CoordinatorPageDependencies;
};
