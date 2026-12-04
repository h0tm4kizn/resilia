import type { WorkspaceNotification } from "../types/domain";

type StoredNotification = WorkspaceNotification & { recipientId: string };
const STORAGE_KEY = "resilia-workflow-notifications";

function read(): StoredNotification[] {
  try { const value = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]"); return Array.isArray(value) ? value : []; } catch { return []; }
}

export function addWorkflowNotification(notification: Omit<StoredNotification, "id"> & { id?: string }) {
  const current = read();
  const next = { ...notification, id: notification.id ?? `${notification.recipientId}-${Date.now()}` };
  if (current.some((item) => item.id === next.id)) return current;
  localStorage.setItem(STORAGE_KEY, JSON.stringify([next, ...current]));
  return [next, ...current];
}

export function getWorkflowNotifications(recipientId: string): WorkspaceNotification[] {
  return read().filter((item) => item.recipientId === recipientId).map(({ recipientId: _recipientId, ...notification }) => notification);
}
