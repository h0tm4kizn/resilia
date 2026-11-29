import { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import type { SidebarContainerProps } from "./types";

export default function WorkspaceSidebar({ mobileOpen, onMobileClose, pathname, role, displayName, initials, onAccount, onLogout }: SidebarContainerProps) {
  const [profileOpen, setProfileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(() => {
    const stored = localStorage.getItem("resilia-sidebar-collapsed-v2");
    return stored === "true" || (stored === null && window.innerWidth <= 1100);
  });

  useEffect(() => {
    localStorage.setItem("resilia-sidebar-collapsed-v2", String(collapsed));
  }, [collapsed]);

  useEffect(() => {
    if (!mobileOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") onMobileClose(); };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [mobileOpen, onMobileClose]);

  return <Sidebar mobileOpen={mobileOpen} onMobileClose={onMobileClose} collapsed={collapsed} onToggleCollapsed={() => setCollapsed((value) => !value)} profileOpen={profileOpen} onToggleProfile={() => setProfileOpen((value) => !value)} onCloseProfile={() => setProfileOpen(false)} pathname={pathname} role={role} displayName={displayName} initials={initials} onAccount={onAccount} onLogout={onLogout} />;
}
