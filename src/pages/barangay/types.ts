import type { ComponentType, ReactNode } from "react";
import type { Concern, ResearchCollaboration } from "../../types/domain";

type ShellComponent = ComponentType<{ children: ReactNode }>;
type WorkspaceUtilitiesComponent = ComponentType;
type ButtonComponent = ComponentType<{
  children: ReactNode;
  onClick?: () => void;
  light?: boolean;
  href?: string;
}>;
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
type DashboardFilterComponent = ComponentType<{ label: string; value?: string; options?: readonly string[]; onChange?: (value: string) => void }>;

export type BarangayPageDependencies = {
  Shell: ShellComponent;
  WorkspaceUtilities: WorkspaceUtilitiesComponent;
  Button: ButtonComponent;
  Badge: BadgeComponent;
  Modal: ModalComponent;
  SubmissionStatusSelect: SelectComponent;
  DashboardFilter: DashboardFilterComponent;
  getStored: () => Concern[];
  getDisplayName: () => string;
  getCollaborations: () => ResearchCollaboration[];
};

export type BarangayPageProps = {
  dependencies: BarangayPageDependencies;
};
