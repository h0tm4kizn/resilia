import { LogOut, UserRound } from "lucide-react";
import type { ProfileMenuProps } from "./types";

export default function ProfileMenu({
  open,
  onClose,
  placement = "down",
  displayName,
  initials,
  role,
  onAccount,
  onLogout,
}: ProfileMenuProps) {
  if (!open) return null;
  return (
    <div className={`profile-menu-surface ${placement}`} role="menu">
      <div className="profile-menu-user">
        <span className="avatar">{initials}</span>
        <div><b>{displayName}</b><small>{role}</small></div>
      </div>
      <button type="button" role="menuitem" onClick={() => { onAccount(); onClose(); }}>
        <UserRound size={16} /> My Account
      </button>
      <button type="button" role="menuitem" onClick={() => { onLogout(); onClose(); }}>
        <LogOut size={16} /> Logout
      </button>
    </div>
  );
}
