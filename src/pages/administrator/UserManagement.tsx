import { useState } from "react";
import { ChevronRight, Search } from "lucide-react";
import { roles } from "../../data/demo";
import type { AdminUser } from "../../types/domain";
import type { AdministratorPageProps } from "./types";

function getAdminUsers(getDisplayName: () => string): AdminUser[] {
  return [
    { id: "barangay-demo", name: getDisplayName(), role: "Barangay Representative", status: "Active", detail: "Demo community workspace account." },
    { id: "student-demo", name: "Demo Student", role: "Student / Researcher", status: "Active", detail: "Demo research workspace account." },
    { id: "coordinator-demo", name: "Demo Coordinator", role: "University Coordinator", status: "Active", detail: "Demo university coordination account." },
    { id: "administrator-demo", name: "Demo Administrator", role: "Platform Administrator", status: "Active", detail: "Demo platform oversight account." },
  ];
}

function UserDetails({ user, dependencies: { Modal, Badge }, onClose }: { user: AdminUser; dependencies: AdministratorPageProps["dependencies"]; onClose: () => void }) {
  return <Modal title={`User details: ${user.name}`} onClose={onClose}><span className="section-kicker">Demo account</span><h2>{user.name}</h2><div className="submission-detail-grid"><div><span>Role</span><strong>{user.role}</strong></div><div><span>Account status</span><Badge>{user.status}</Badge></div></div><p className="modal-note">{user.detail} This record is part of the frontend-only RESILIA demonstration.</p></Modal>;
}

export default function UserManagement({ dependencies }: AdministratorPageProps) {
  const { Shell, SubmissionStatusSelect, Badge, Modal, getDisplayName } = dependencies;
  const users = getAdminUsers(getDisplayName);
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("All roles");
  const [selected, setSelected] = useState<AdminUser | null>(null);
  const filtered = users.filter((user) => `${user.name} ${user.role}`.toLowerCase().includes(query.toLowerCase()) && (role === "All roles" || user.role === role));
  return <Shell><div className="workspace-page admin-workspace"><div className="page-title"><div><div className="section-kicker">Platform administration</div><h1>User Management</h1><p>View and manage registered users and their platform roles.</p></div></div><div className="stat-grid admin-user-summary"><div className="stat-card coordinator-summary-card featured"><span>{users.length}</span><p>Total users</p><small>Demo accounts</small></div>{roles.map((userRole) => <div className="stat-card coordinator-summary-card" key={userRole}><span>{users.filter((user) => user.role === userRole).length}</span><p>{userRole}</p><small>Demo account</small></div>)}</div><div className="toolbar admin-filters student-filters"><label className="search-field"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search users or roles" aria-label="Search users or roles" /></label><SubmissionStatusSelect value={role} onChange={setRole} options={["All roles", ...roles]} ariaLabel="Filter users by role" /></div><section className="panel table-panel admin-users-table-panel"><div className="table-head admin-users-table-head"><span>Name</span><span>Role</span><span>Account status</span><span>Actions</span></div>{filtered.map((user) => <div className="table-row admin-user-row" key={user.id}><div><b>{user.name}</b><small>Demo account</small></div><span>{user.role}</span><Badge>{user.status}</Badge><button className="text-link admin-user-action" type="button" onClick={() => setSelected(user)}>View details <ChevronRight size={16} /></button></div>)}{!filtered.length && <div className="student-empty">No users match the current search or role filter.</div>}<div className="admin-user-mobile-list" aria-label="Registered users">{filtered.map((user) => <button className="submission-mobile-card admin-user-mobile-card" type="button" key={`mobile-${user.id}`} onClick={() => setSelected(user)} aria-label={`View details for ${user.name}`}><div className="submission-mobile-card-top"><div className="admin-user-mobile-identity"><span className="avatar">{user.name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase()}</span><strong>{user.name}</strong></div><Badge>{user.status}</Badge></div><span className="submission-mobile-category">Demo account · {user.role}</span><span className="text-link admin-user-mobile-action">View details <ChevronRight size={15} /></span></button>)}{!filtered.length && <div className="submission-empty submission-mobile-empty"><strong>No users found</strong><span>Try another search or role filter.</span></div>}</div></section></div>{selected && <UserDetails user={selected} dependencies={dependencies} onClose={() => setSelected(null)} />}</Shell>;
}
