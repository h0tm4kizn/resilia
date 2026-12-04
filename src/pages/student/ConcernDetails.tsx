import { Link } from "react-router-dom";
import { MatchingRecommendations } from "../../components/matching/MatchingExperience";
import { getResearcherMatches, isResearchEligible } from "../../services/matchingService";
import type { ConcernDetailsProps } from "./types";

export default function ConcernDetails({ concern, onClose, dependencies: { Modal, Badge } }: ConcernDetailsProps) {
  const eligible = isResearchEligible(concern);
  const matches = getResearcherMatches(concern).slice(0, 5);
  return <Modal className="concern-detail-modal" title={`Concern details: ${concern.title}`} onClose={onClose}>
    <div className="modal-scroll-content">
      <div className="modal-section-heading"><span className="section-kicker">Community concern</span><h2>{concern.title}</h2><p className="modal-note">{concern.description || "This community concern is available for research exploration."}</p></div>
      <section className="modal-section"><span className="section-kicker">Concern information</span><div className="submission-detail-grid"><div><span>Category</span><strong>{concern.category}</strong></div><div><span>Location</span><strong>{concern.location}</strong></div><div><span>Review status</span><Badge>{concern.status}</Badge></div><div><span>Research availability</span><strong>{eligible ? "Available for research" : "Pending review"}</strong></div></div></section>
      {eligible && <section className="modal-section"><div className="matching-section-heading"><div><span className="section-kicker">Simulated AI-assisted matching</span><h2>Recommended researchers</h2><p>Explainable recommendations requiring human review.</p></div><Badge>{matches.length} matches</Badge></div><MatchingRecommendations matches={matches} /></section>}
      {eligible && <div className="modal-action-row"><Link className="btn" to={`/app/proposals?concernId=${encodeURIComponent(concern.id)}&concern=${encodeURIComponent(concern.title)}`}>Propose research</Link></div>}
    </div>
  </Modal>;
}
