import { useState } from "react";
import { useLocation } from "react-router-dom";
import { ChevronRight, Search } from "lucide-react";
import type { Proposal } from "../../types/domain";
import { getActiveDemoUser, getStored, getStoredProposals, saveConcerns, saveProposals } from "../../services/demoStore";
import { createCollaborationFromProposal } from "../../services/collaborationStore";
import { addWorkflowNotification } from "../../services/notificationStore";
import type { CoordinatorPageProps } from "./types";

export default function ResearchProposals({ dependencies }: CoordinatorPageProps) {
  const { Shell, SubmissionStatusSelect, Modal, Badge, Button } = dependencies;
  const [proposals, setProposals] = useState(getStoredProposals);
  const [query, setQuery] = useState("");
  const location = useLocation();
  const initialStatus = new URLSearchParams(location.search).get("status") === "Reviewed" ? "Reviewed" : "All statuses";
  const [status, setStatus] = useState(initialStatus);
  const [selected, setSelected] = useState<Proposal | null>(null);
  const [reason, setReason] = useState("");
  const coordinator = getActiveDemoUser();
  const statuses = ["All statuses", "Submitted", "Under Review", "Accepted", "Declined", "Reviewed"];
  const reviewable = proposals.filter((proposal) => ["Submitted", "Under Review"].includes(proposal.status) && (!coordinator?.universityId || !proposal.universityId || proposal.universityId === coordinator.universityId));
  const filtered = (status === "Reviewed" ? proposals.filter((proposal) => ["Accepted", "Declined"].includes(proposal.status)) : status === "All statuses" ? reviewable : reviewable.filter((proposal) => proposal.status === status)).filter((proposal) => `${proposal.title} ${proposal.concern} ${proposal.researcher}`.toLowerCase().includes(query.toLowerCase()));
  const review = (decision: "Accepted" | "Declined") => {
    if (!selected || !reviewable.some((proposal) => proposal.id === selected.id)) return;
    const concern = getStored().find((item) => item.id === selected.concernId);
    const reviewerId = coordinator?.id ?? "coordinator-01";
    let collaborationId = selected.collaborationId;
    if (decision === "Accepted" && concern) {
      collaborationId = createCollaborationFromProposal(selected, concern, reviewerId).id;
      saveConcerns(getStored().map((item) => item.id === concern.id ? { ...item, status: "In Research" } : item));
    }
    const next = proposals.map((proposal) => proposal.id === selected.id ? { ...proposal, status: decision, collaborationId, reviewedBy: reviewerId, reviewedAt: new Date().toISOString().slice(0, 10), reviewReason: reason } : proposal);
    saveProposals(next);
    setProposals(next);
    const updated = next.find((proposal) => proposal.id === selected.id) ?? selected;
    setSelected(updated);
    if (updated.researcherId) addWorkflowNotification({ id: `proposal-review-${updated.id}-${decision}`, recipientId: updated.researcherId, text: `${updated.title} was ${decision.toLowerCase()} by the university coordinator.`, meta: updated.reviewedAt ?? "Just now", to: "/app/proposals" });
    if (decision === "Accepted" && concern?.submittedBy) addWorkflowNotification({ id: `collaboration-created-${updated.id}`, recipientId: concern.submittedBy, text: `A research collaboration was created for ${concern.title}.`, meta: "Just now", to: "/app/matching" });
    setReason("");
  };
  return <Shell><div className="workspace-page coordinator-workspace"><div className="page-title"><div><div className="section-kicker">University workspace</div><h1>Research Proposals</h1><p>Review submitted proposals assigned to the coordinator demo university.</p></div></div><div className="toolbar student-filters coordinator-filters"><label className="search-field"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search proposals" aria-label="Search proposals" /></label><SubmissionStatusSelect value={status} onChange={setStatus} options={statuses} ariaLabel="Filter proposals by status" /></div><section className="panel table-panel coordinator-proposals-table-panel"><div className="table-head"><span>Proposal</span><span>Researcher</span><span>Related concern</span><span>Status</span></div>{filtered.map((proposal) => <button className="table-row submission-row" type="button" key={proposal.id ?? proposal.title} onClick={() => setSelected(proposal)}><div><b>{proposal.title}</b><small>{proposal.date}</small></div><span>{proposal.researcher}</span><span>{proposal.concern}</span><Badge>{proposal.status}</Badge></button>)}{!filtered.length && <div className="student-empty">No submitted proposals match the current filters.</div>}<div className="student-proposal-mobile-list">{filtered.map((proposal) => <button className="student-concern-card student-proposal-mobile-card" type="button" key={`mobile-${proposal.id ?? proposal.title}`} onClick={() => setSelected(proposal)}><span className="section-kicker">Research proposal</span><h2>{proposal.title}</h2><p>{proposal.focus}</p><span className="student-proposal-related">Researcher: {proposal.researcher} · Submitted: {proposal.date}</span><span className="student-proposal-related">Related concern: {proposal.concern}</span><div><Badge>{proposal.status}</Badge><span className="text-link">View details <ChevronRight size={15} /></span></div></button>)}</div></section></div>{selected && <Modal title={`Proposal details: ${selected.title}`} onClose={() => setSelected(null)}><span className="section-kicker">Proposal review</span><h2>{selected.title}</h2><div className="submission-detail-grid"><div><span>Researcher</span><strong>{selected.researcher}</strong></div><div><span>Related concern</span><strong>{selected.concern}</strong></div><div><span>Submitted</span><strong>{selected.date}</strong></div><div><span>Status</span><Badge>{selected.status}</Badge></div></div>{["Submitted", "Under Review"].includes(selected.status) && <><label>Decision explanation<textarea value={reason} onChange={(event) => setReason(event.target.value)} placeholder="Explain the coordinator decision." rows={3} /></label><div className="coordinator-review-actions"><Button onClick={() => review("Accepted")}>Accept and create collaboration</Button><button className="btn btn-danger" type="button" onClick={() => review("Declined")}>Decline proposal</button></div></>} {selected.collaborationId && <p className="modal-note">Linked collaboration: {selected.collaborationId}</p>}<p className="modal-note">Coordinator review is a demo university workflow and does not establish community consent or a confirmed partnership.</p></Modal>}</Shell>;
}
