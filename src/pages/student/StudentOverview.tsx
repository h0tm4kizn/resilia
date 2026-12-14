import { useState } from "react";
import { Link } from "react-router-dom";
import { ClipboardCheck, ChevronRight, CloudRain, FileText, Handshake, Search } from "lucide-react";
import { getActiveDemoUser } from "../../services/demoStore";
import { getCollaborationProgress } from "../../services/collaborationStore";
import type { Concern } from "../../types/domain";
import { useGreeting } from "../../utils/greeting";
import { isResearchEligible } from "../../services/matchingService";
import ConcernDetails from "./ConcernDetails";
import type { StudentPageProps } from "./types";

export default function StudentOverview({ dependencies }: StudentPageProps) {
  const { Shell, WorkspaceUtilities, getStored, getStoredProposals, getCollaborations, getDisplayName } = dependencies;
  const greeting = useGreeting(getDisplayName());
  const concerns = getStored();
  const proposals = getStoredProposals();
  const activeUser = getActiveDemoUser();
  const collaborations = getCollaborations().filter((collaboration) => collaboration.researcherIds.includes(activeUser?.id ?? ""));
  const studentResearch = collaborations.map((collaboration) => ({ title: collaboration.title, progress: `${getCollaborationProgress(collaboration)}%`, focus: collaboration.expectedDeliverables, stage: collaboration.milestones.find((milestone) => milestone.status !== "Completed")?.title ?? "All milestones completed" }));
  const underReview = proposals.filter((proposal) => proposal.status === "Under Review");
  const opportunities = concerns.filter(isResearchEligible);
  const [selected, setSelected] = useState<Concern | null>(null);
  return (
    <Shell>
      <div className="workspace-page student-workspace">
        <div className="page-title">
          <div>
            <div className="section-kicker">Research workspace</div>
            <h1>{greeting}</h1>
            <p>Explore community challenges and turn research into meaningful collaboration.</p>
          </div>
          <WorkspaceUtilities />
        </div>
        <div className="stat-grid student-summary-grid">
          <Link className="stat-card coordinator-summary-card student-summary-card featured" to="/app/explore" aria-label="View research opportunities">
            <div className="coordinator-card-top"><span className="coordinator-summary-icon"><Search size={22} strokeWidth={1.8} /></span><ChevronRight size={18} /></div>
            <span>{opportunities.length}</span>
            <p>Available research opportunities</p>
            <small>{opportunities.length} reviewed concerns available</small>
          </Link>
          <Link className="stat-card coordinator-summary-card student-summary-card" to="/app/proposals" aria-label="View submitted proposals">
            <div className="coordinator-card-top"><span className="coordinator-summary-icon"><FileText size={22} strokeWidth={1.8} /></span><ChevronRight size={18} /></div>
            <span>{proposals.length}</span>
            <p>My submitted proposals</p>
            <small>{proposals.length} proposal record{proposals.length === 1 ? "" : "s"}</small>
          </Link>
          <Link className="stat-card coordinator-summary-card student-summary-card" to="/app/proposals?status=Under%20Review" aria-label="View proposals under review">
            <div className="coordinator-card-top"><span className="coordinator-summary-icon"><ClipboardCheck size={22} strokeWidth={1.8} /></span><ChevronRight size={18} /></div>
            <span>{underReview.length}</span>
            <p>Proposals under review</p>
            <small>{underReview.length} proposal{underReview.length === 1 ? "" : "s"} in review</small>
          </Link>
          <Link className="stat-card coordinator-summary-card student-summary-card" to="/app/research" aria-label="View active research collaborations">
            <div className="coordinator-card-top"><span className="coordinator-summary-icon"><Handshake size={22} strokeWidth={1.8} /></span><ChevronRight size={18} /></div>
            <span>{studentResearch.length}</span>
            <p>Active research collaborations</p>
            <small>{studentResearch[0]?.title ?? "No active project"}</small>
          </Link>
        </div>
        <div className="dashboard-grid student-dashboard-grid">
          <section className="panel concern-panel">
            <div className="panel-head">
              <div>
                <span className="section-kicker">Verified for exploration</span>
                <h2>Community research opportunities</h2>
              </div>
              <Link className="text-link" to="/app/explore">Explore all <ChevronRight size={16} /></Link>
            </div>
            {opportunities.map((concern) => (
              <div className="concern-row" key={concern.title}>
                <div className="mini-icon"><CloudRain size={17} /></div>
                <div className="concern-copy">
                  <b>{concern.title}</b>
                  <span>{concern.location} · {concern.category}</span>
                </div>
                <button className="text-link" type="button" onClick={() => setSelected(concern)}>View details <ChevronRight size={15} /></button>
              </div>
            ))}
            {!opportunities.length && <div className="student-empty">No reviewed concerns are available yet.</div>}
          </section>
          <section className="panel progress-panel">
            <div className="panel-head">
              <div>
                <span className="section-kicker">My research activity</span>
                <h2>{studentResearch[0]?.title ?? "No active collaboration"}</h2>
              </div>
              {studentResearch[0] && <span className="progress-value">{studentResearch[0].progress}</span>}
            </div>
            {studentResearch[0] ? (
              <>
                <p>{studentResearch[0].focus}</p>
                <div className="progress-bar"><span style={{ width: studentResearch[0].progress }} /></div>
                <div className="milestones"><span><i className="done" />{studentResearch[0].stage}</span><span><i />Community feedback</span></div>
              </>
            ) : <div className="student-empty">Accepted or active projects will appear here.</div>}
          </section>
        </div>
        <section className="panel student-research-areas">
          <div className="panel-head"><div><span className="section-kicker">Research areas</span><h2>Questions worth exploring</h2></div></div>
          <div className="research-area-list"><span>Flood resilience</span><span>Water management</span><span>Climate-smart agriculture</span><span>Community adaptation</span></div>
        </section>
      </div>
      {selected && <ConcernDetails concern={selected} onClose={() => setSelected(null)} dependencies={dependencies} />}
    </Shell>
  );
}
