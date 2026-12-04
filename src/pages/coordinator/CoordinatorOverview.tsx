import { Link } from "react-router-dom";
import { ClipboardCheck, ClipboardClock, ChevronRight, Network, UsersRound } from "lucide-react";
import { coordinatorResearchers, studentResearch } from "../../data/demo";
import { useGreeting } from "../../utils/greeting";
import type { CoordinatorPageProps } from "./types";

export default function CoordinatorOverview({ dependencies }: CoordinatorPageProps) {
  const { Shell, WorkspaceUtilities, Badge, getStoredProposals, getDisplayName } = dependencies;
  const greeting = useGreeting(getDisplayName());
  const proposals = getStoredProposals();
  const pending = proposals.filter((proposal) => ["Submitted", "Under Review"].includes(proposal.status));
  const reviewed = proposals.filter((proposal) => ["Accepted", "Declined"].includes(proposal.status));
  return (
    <Shell>
      <div className="workspace-page coordinator-workspace">
        <div className="page-title"><div><div className="section-kicker">University workspace</div><h1>{greeting}</h1><p>Review research proposals and support meaningful community–university collaboration.</p></div><WorkspaceUtilities /></div>
        <div className="stat-grid coordinator-summary-grid">
          <Link className="stat-card coordinator-summary-card featured" to="/app/coordinator/proposals" aria-label="View proposals awaiting review">
            <div className="coordinator-card-top"><span className="coordinator-summary-icon"><ClipboardClock size={22} strokeWidth={1.8} /></span><ChevronRight size={18} /></div>
            <span>{pending.length}</span>
            <p>Proposals awaiting review</p>
            <small>{pending.length} needing coordinator review</small>
          </Link>
          <Link className="stat-card coordinator-summary-card" to="/app/coordinator/proposals?status=Reviewed" aria-label="View reviewed research proposals">
            <div className="coordinator-card-top"><span className="coordinator-summary-icon"><ClipboardCheck size={22} strokeWidth={1.8} /></span><ChevronRight size={18} /></div>
            <span>{reviewed.length}</span>
            <p>Research proposals reviewed</p>
            <small>{reviewed.length} accepted or declined</small>
          </Link>
          <Link className="stat-card coordinator-summary-card" to="/app/coordinator/collaborations" aria-label="View active collaborations">
            <div className="coordinator-card-top"><span className="coordinator-summary-icon"><Network size={22} strokeWidth={1.8} /></span><ChevronRight size={18} /></div>
            <span>{studentResearch.length}</span>
            <p>Active collaborations</p>
            <small>{studentResearch[0]?.title ?? "No active project"} · {studentResearch[0]?.progress ?? "0%"}</small>
          </Link>
          <Link className="stat-card coordinator-summary-card" to="/app/coordinator/researchers" aria-label="View university researchers">
            <div className="coordinator-card-top"><span className="coordinator-summary-icon"><UsersRound size={22} strokeWidth={1.8} /></span><ChevronRight size={18} /></div>
            <span>{coordinatorResearchers.length}</span>
            <p>University researchers</p>
            <small>{coordinatorResearchers.length} participating researcher</small>
          </Link>
        </div>
        <div className="dashboard-grid coordinator-dashboard-grid">
          <section className="panel concern-panel"><div className="panel-head"><div><span className="section-kicker">Approval queue</span><h2>Pending research proposals</h2></div><Link className="text-link" to="/app/coordinator/proposals">View all <ChevronRight size={16} /></Link></div>{pending.map((proposal) => <div className="concern-row" key={proposal.title}><div className="mini-icon"><ClipboardCheck size={17} /></div><div className="concern-copy"><b>{proposal.title}</b><span>{proposal.concern} · {proposal.researcher}</span></div><Badge>{proposal.status}</Badge></div>)}{!pending.length && <div className="student-empty">No proposals are awaiting review.</div>}</section>
          <section className="panel progress-panel"><div className="panel-head"><div><span className="section-kicker">Active collaborations</span><h2>{studentResearch[0]?.title ?? "No active collaboration"}</h2></div>{studentResearch[0] && <span className="progress-value">{studentResearch[0].progress}</span>}</div>{studentResearch[0] ? <><p>{studentResearch[0].focus}</p><div className="progress-bar"><span style={{ width: studentResearch[0].progress }} /></div><div className="milestones"><span><i className="done" />{studentResearch[0].stage}</span><span><i />Community feedback</span></div></> : <div className="student-empty">Accepted collaborations will appear here.</div>}</section>
        </div>
        <section className="panel coordinator-activity-panel"><div className="panel-head"><div><span className="section-kicker">University research activity</span><h2>Participating researchers and areas</h2></div><Link className="text-link" to="/app/coordinator/researchers">View researchers <ChevronRight size={16} /></Link></div><div className="research-area-list"><span>Community mapping</span><span>Water resilience</span><span>Climate adaptation</span></div></section>
      </div>
    </Shell>
  );
}
