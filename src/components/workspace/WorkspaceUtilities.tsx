import { useEffect, useState } from "react";
import { Bell, Search } from "lucide-react";
import type { WorkspaceNotification, WorkspaceSearchResult } from "../../types/domain";
import type { WorkspaceUtilitiesProps } from "./types";

export default function WorkspaceUtilities({ role, initials, concerns, proposals, coordinatorResearchers, workflowNotifications = [], notificationsEnabled, readIds, onRead, onMarkAllRead, onNavigate }: WorkspaceUtilitiesProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [query, setQuery] = useState("");
  const searchResults: WorkspaceSearchResult[] = role.startsWith("Barangay")
    ? concerns.map((concern) => ({ type: "Community concern", title: concern.title, meta: `${concern.location} · ${concern.status}`, to: "/app/submissions" }))
    : role.startsWith("Student")
      ? [...concerns.filter((concern) => ["Matching", "In Research"].includes(concern.status)).map((concern) => ({ type: "Research opportunity", title: concern.title, meta: concern.location, to: "/app/explore" })), ...proposals.map((proposal) => ({ type: "My proposal", title: proposal.title, meta: proposal.status, to: "/app/proposals" }))]
      : role.startsWith("University")
        ? [...proposals.map((proposal) => ({ type: "Research proposal", title: proposal.title, meta: proposal.status, to: "/app/coordinator/proposals" })), ...coordinatorResearchers.map((researcher) => ({ type: "Researcher", title: researcher.name, meta: researcher.interests, to: "/app/coordinator/researchers" }))]
        : [...concerns.map((concern) => ({ type: "Community concern", title: concern.title, meta: concern.status, to: "/app/admin/submissions" })), ...proposals.map((proposal) => ({ type: "Research proposal", title: proposal.title, meta: proposal.status, to: "/app/admin/projects" }))];
  const generatedNotifications: WorkspaceNotification[] = role.startsWith("Barangay")
    ? concerns.slice(0, 3).map((concern) => ({ id: `concern-${concern.id}`, text: `${concern.title} is ${concern.status.toLowerCase()}.`, meta: concern.date, to: "/app/submissions" }))
    : role.startsWith("Student")
      ? proposals.slice(0, 3).map((proposal) => ({ id: `proposal-${proposal.title}`, text: `${proposal.title} is ${proposal.status.toLowerCase()}.`, meta: proposal.date, to: "/app/proposals" }))
      : role.startsWith("University")
        ? proposals.filter((proposal) => ["Submitted", "Under Review"].includes(proposal.status)).map((proposal) => ({ id: `review-${proposal.title}`, text: `${proposal.title} needs coordinator review.`, meta: proposal.date, to: "/app/coordinator/proposals" }))
        : concerns.slice(0, 3).map((concern) => ({ id: `admin-${concern.id}`, text: `New platform record: ${concern.title}.`, meta: concern.date, to: "/app/admin/submissions" }));
  const notifications = notificationsEnabled ? [...workflowNotifications, ...generatedNotifications.filter((notification) => !workflowNotifications.some((item) => item.id === notification.id))] : [];
  const unread = notifications.filter((notification) => !readIds.includes(notification.id));
  const visibleResults = query.trim() ? searchResults.filter((result) => `${result.title} ${result.meta} ${result.type}`.toLowerCase().includes(query.toLowerCase())).slice(0, 6) : [];
  const closeMenus = () => { setSearchOpen(false); setNotificationOpen(false); };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && closeMenus();
    const onPointerDown = (event: MouseEvent) => { if (!(event.target as HTMLElement).closest(".workspace-utilities")) closeMenus(); };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => { document.removeEventListener("keydown", onKeyDown); document.removeEventListener("mousedown", onPointerDown); };
  }, []);

  return (
    <div className="header-actions workspace-utilities">
      <button className="icon-btn" type="button" aria-label="Search workspace" aria-expanded={searchOpen} onClick={() => { setSearchOpen(!searchOpen); setNotificationOpen(false); }}><Search size={18} /></button>
      <button className="icon-btn notification" type="button" aria-label={`Notifications${unread.length ? `, ${unread.length} unread` : ""}`} aria-expanded={notificationOpen} onClick={() => { setNotificationOpen(!notificationOpen); setSearchOpen(false); }}><Bell size={18} />{unread.length > 0 && <i>{unread.length}</i>}</button>
      <button className="avatar profile-trigger" type="button" aria-label="Open My Account" onClick={() => onNavigate("/app/account")}>{initials}</button>
      {searchOpen && <div className="workspace-utility-menu workspace-search-menu"><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search workspace records" aria-label="Search workspace records" />{query.trim() && (visibleResults.length ? visibleResults.map((result) => <button className="workspace-search-result" type="button" key={`${result.type}-${result.title}`} onClick={() => { onNavigate(result.to); closeMenus(); }}>{result.title}<small>{result.type} · {result.meta}</small></button>) : <div className="workspace-menu-empty">No matching records found.</div>)}</div>}
      {notificationOpen && <div className="workspace-utility-menu notification-menu"><div className="workspace-menu-heading"><b>Notifications</b>{unread.length > 0 && <button type="button" onClick={() => onMarkAllRead(notifications.map((notification) => notification.id))}>Mark all as read</button>}</div>{notifications.length ? notifications.map((notification) => <button className={`workspace-notification ${readIds.includes(notification.id) ? "read" : ""}`} type="button" key={notification.id} onClick={() => { onRead(notification.id); onNavigate(notification.to); closeMenus(); }}><span>{notification.text}</span><small>{notification.meta}</small></button>) : <div className="workspace-menu-empty">No notifications yet.</div>}</div>}
    </div>
  );
}
