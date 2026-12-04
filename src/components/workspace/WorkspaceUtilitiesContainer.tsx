import { useState } from "react";
import WorkspaceUtilities from "./WorkspaceUtilities";
import { getActiveDemoUser } from "../../services/demoStore";
import { getWorkflowNotifications } from "../../services/notificationStore";
import type { WorkspaceUtilitiesContainerProps } from "./types";

export default function WorkspaceUtilitiesContainer({ role, initials, concerns, proposals, coordinatorResearchers, onNavigate }: WorkspaceUtilitiesContainerProps) {
  const [readIds, setReadIds] = useState<string[]>(() => JSON.parse(localStorage.getItem("resilia-read-notifications") ?? "[]"));
  const markRead = (id: string) => {
    const next = Array.from(new Set([...readIds, id]));
    setReadIds(next);
    localStorage.setItem("resilia-read-notifications", JSON.stringify(next));
  };
  const workflowNotifications = getWorkflowNotifications(getActiveDemoUser()?.id ?? "");
  return <WorkspaceUtilities role={role} initials={initials} concerns={concerns} proposals={proposals} coordinatorResearchers={coordinatorResearchers} workflowNotifications={workflowNotifications} notificationsEnabled={localStorage.getItem("resilia-notifications-enabled") !== "false"} readIds={readIds} onRead={markRead} onMarkAllRead={(ids) => { setReadIds(ids); localStorage.setItem("resilia-read-notifications", JSON.stringify(ids)); }} onNavigate={onNavigate} />;
}
