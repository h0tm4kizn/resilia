import {
  ClipboardList, Layers, LayoutDashboard, Link as LinkIcon, Network,
  PanelLeftClose, PanelLeftOpen, Search, Sprout, UserRound, UsersRound, X,
} from "lucide-react";
import { Link } from "react-router-dom";
import Logo from "../ui/Logo";
import ProfileMenu from "./ProfileMenu";
import type { SidebarProps } from "./types";

export default function Sidebar({
  mobileOpen, onMobileClose, collapsed, onToggleCollapsed,
  profileOpen, onToggleProfile, onCloseProfile, pathname, role,
  displayName, initials, onAccount, onLogout,
}: SidebarProps) {
  const items = role.startsWith("Barangay")
    ? [["Overview", "/app", LayoutDashboard], ["My submissions", "/app/submissions", ClipboardList], ["Matching preview", "/app/matching", Network]]
    : role.startsWith("Student")
      ? [["Overview", "/app", LayoutDashboard], ["Explore Concerns", "/app/explore", Search], ["My Proposals", "/app/proposals", ClipboardList], ["My Research", "/app/research", Sprout]]
      : role.startsWith("University")
        ? [["Overview", "/app", LayoutDashboard], ["Research Proposals", "/app/coordinator/proposals", ClipboardList], ["Collaborations", "/app/coordinator/collaborations", Network], ["University Researchers", "/app/coordinator/researchers", UsersRound]]
        : [["Overview", "/app", LayoutDashboard], ["Community submissions", "/app/admin/submissions", ClipboardList], ["Research projects", "/app/admin/projects", Layers], ["User Management", "/app/admin/users", UsersRound]];

  return (
    <>
      <aside className={`sidebar ${mobileOpen ? "show" : ""} ${collapsed ? "collapsed" : ""}`}>
        <div className="side-top">
          <Logo compact={collapsed && !mobileOpen} />
          <button className="sidebar-toggle" type="button" aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} title={collapsed ? "Expand sidebar" : "Collapse sidebar"} onClick={onToggleCollapsed}>
            {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
          </button>
          <button className="sidebar-close" type="button" aria-label="Close navigation" onClick={onMobileClose}><X size={18} /></button>
        </div>
        <nav className="side-nav" aria-label="Workspace navigation">
          {items.map(([label, path, Icon]) => (
            <Link className={pathname === path ? "active" : ""} to={path as string} key={path as string} aria-label={label as string} title={collapsed ? label as string : undefined} onClick={onMobileClose}>
              <Icon size={18} />
              {(!collapsed || mobileOpen) && <span>{label as string}</span>}
            </Link>
          ))}
        </nav>
        <div className="side-bottom">
          <div className="side-profile-anchor">
            <button className="side-user" type="button" aria-label="Open profile menu" aria-expanded={profileOpen} onClick={onToggleProfile}>
              <div className="avatar">{initials}</div>
              {(!collapsed || mobileOpen) && <div><b>{displayName}</b><small>{role}</small></div>}
            </button>
            <ProfileMenu open={profileOpen} onClose={onCloseProfile} placement="up" displayName={displayName} initials={initials} role={role} onAccount={onAccount} onLogout={onLogout} />
          </div>
        </div>
      </aside>
      {mobileOpen && <button className="sidebar-backdrop" type="button" aria-label="Close navigation" onClick={onMobileClose} />}
    </>
  );
}
