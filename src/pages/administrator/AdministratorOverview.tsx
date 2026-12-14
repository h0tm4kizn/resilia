import { Link, useLocation } from "react-router-dom";
import { ClipboardList, ChevronRight, GraduationCap, Network, UsersRound } from "lucide-react";
import { demoUniversities, demoUsers, roles } from "../../data/demo";
import { getCollaborationProgress } from "../../services/collaborationStore";
import { useGreeting } from "../../utils/greeting";
import type { AdministratorPageProps } from "./types";
import { concernStatuses } from "../../utils/statuses";
import { formatConcernDateTime } from "../../utils/concernDate";

export default function AdministratorOverview({ dependencies }: AdministratorPageProps) {
  const { Shell, WorkspaceUtilities, getStored, getStoredProposals, getCollaborations, getDisplayName } = dependencies;
  const greeting = useGreeting(getDisplayName());
  const location = useLocation();
  const concerns = getStored();
  const proposals = getStoredProposals();
  const collaborations = getCollaborations();
  const studentResearch = collaborations.map((collaboration) => ({ title: collaboration.title, progress: `${getCollaborationProgress(collaboration)}%`, date: collaboration.updatedAt }));
  const statuses = concernStatuses;
  const statusCounts = statuses.map((status) => [status, concerns.filter((concern) => concern.status === status).length] as const);
  const activities = [
    ...concerns.slice(0, 3).map((concern) => ({ label: "Community concern", title: concern.title, date: concern.date })),
    ...proposals.slice(0, 2).map((proposal) => ({ label: "Proposal update", title: proposal.title, date: proposal.date })),
    ...studentResearch.slice(0, 1).map((project) => ({ label: "Collaboration", title: project.title, date: "Active" })),
  ].sort((a, b) => {
    const time = (date: string) => date === "Just now" ? Number.MAX_SAFE_INTEGER : Date.parse(date) || 0;
    return time(b.date) - time(a.date);
  }).slice(0, 5);
  const isOverview = location.pathname === "/app";
  return (
    <Shell>
      <div className="workspace-page admin-workspace">
        <div className="page-title">
          <div>
            <div className="section-kicker">Platform administration</div>
            <h1>{greeting}</h1>
            <p>Monitor platform activity, manage users, and oversee community&ndash;university collaboration.</p>
          </div>
          {isOverview && <WorkspaceUtilities />}
        </div>
        <div className="stat-grid coordinator-summary-grid admin-summary-grid">
          <Link className="stat-card coordinator-summary-card featured" to="/app/admin/users" aria-label="View registered users">
            <div className="coordinator-card-top"><span className="coordinator-summary-icon"><UsersRound size={22} strokeWidth={1.8} /></span><ChevronRight size={18} /></div>
            <span>{demoUsers.length}</span>
            <p>Registered users</p>
            <small>{demoUsers.length} demo role account{demoUsers.length === 1 ? "" : "s"}</small>
          </Link>
          <Link className="stat-card coordinator-summary-card" to="/app/admin/submissions" aria-label="View community concerns">
            <div className="coordinator-card-top"><span className="coordinator-summary-icon"><ClipboardList size={22} strokeWidth={1.8} /></span><ChevronRight size={18} /></div>
            <span>{concerns.length}</span>
            <p>Community concerns</p>
            <small>{concerns.length} recorded concern{concerns.length === 1 ? "" : "s"}</small>
          </Link>
          <Link className="stat-card coordinator-summary-card" to="/app/admin/projects" aria-label="View research collaborations">
            <div className="coordinator-card-top"><span className="coordinator-summary-icon"><Network size={22} strokeWidth={1.8} /></span><ChevronRight size={18} /></div>
            <span>{studentResearch.length}</span>
            <p>Research collaborations</p>
            <small>{studentResearch.length} active collaboration{studentResearch.length === 1 ? "" : "s"}</small>
          </Link>
          <Link className="stat-card coordinator-summary-card" to="/app/admin/projects" aria-label="View participating universities">
            <div className="coordinator-card-top"><span className="coordinator-summary-icon"><GraduationCap size={22} strokeWidth={1.8} /></span><ChevronRight size={18} /></div>
            <span>{demoUniversities.length}</span>
            <p>Participating universities</p>
            <small>{demoUniversities.length} demo university records</small>
          </Link>
        </div>
        <div className="dashboard-grid coordinator-dashboard-grid admin-dashboard-grid">
          <section className="panel concern-panel">
            <div className="panel-head"><div><span className="section-kicker">Recent platform activity</span><h2>Latest records</h2></div><Link className="text-link" to="/app/admin/submissions">View all <ChevronRight size={16} /></Link></div>
            <div className="admin-activity-list">{activities.map((activity) => { const formattedDate = formatConcernDateTime(activity.date); return <div className="admin-activity-row" key={`${activity.label}-${activity.title}`}><div><b>{activity.title}</b><span>{activity.label}</span></div><small className="admin-activity-date"><span>{formattedDate.date}</span>{formattedDate.time && <time>{formattedDate.time}</time>}</small></div>; })}</div>
            {!activities.length && <div className="student-empty">No platform activity recorded yet.</div>}
          </section>
          <section className="panel admin-status-panel">
            <div className="panel-head"><div><span className="section-kicker">Community concerns</span><h2>By status</h2></div></div>
            <div className="admin-status-list">{statusCounts.map(([status, count]) => <Link className="admin-status-row" to={`/app/admin/submissions?status=${encodeURIComponent(status)}`} key={status} aria-label={`View ${count} ${status} community concerns`}><span>{status}</span><strong>{count}</strong></Link>)}</div>
          </section>
        </div>
        <div className="dashboard-grid coordinator-dashboard-grid admin-dashboard-grid">
          <section className="panel admin-role-panel" id="user-distribution"><div className="panel-head"><div><span className="section-kicker">User distribution</span><h2>Demo accounts by role</h2></div></div><div className="admin-role-list">{roles.map((role) => <div className="admin-role-row" key={role}><span>{role}</span><strong>{demoUsers.filter((user) => user.role === role).length}</strong></div>)}</div></section>
          <section className="panel admin-overview-panel"><div className="panel-head"><div><span className="section-kicker">Platform overview</span><h2>Collaboration records</h2></div><Link className="text-link" to="/app/admin/projects">View projects <ChevronRight size={16} /></Link></div><p>{studentResearch.length ? `${studentResearch[0].title} is currently at ${studentResearch[0].progress}.` : "No active collaborations are recorded."}</p><div className="research-area-list"><span>Universities: {demoUniversities.length}</span><span>Active collaborations: {studentResearch.length}</span></div></section>
        </div>
      </div>
    </Shell>
  );
}
