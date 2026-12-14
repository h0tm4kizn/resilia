import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { ChevronRight, Search } from "lucide-react";
import type { Proposal } from "../../types/domain";
import { getActiveDemoUser, getStored, getStoredProposals, saveConcerns, saveProposals } from "../../services/demoStore";
import { createCollaborationFromProposal } from "../../services/collaborationStore";
import { addWorkflowNotification } from "../../services/notificationStore";
import type { CoordinatorPageProps } from "./types";
import SuccessModal, { type SuccessModalData } from "../../components/ui/SuccessModal";
import { proposalFilterOptions } from "../../utils/statuses";

export default function ResearchProposals({ dependencies }: CoordinatorPageProps) {
  const { Shell, SubmissionStatusSelect, Modal, Badge, Button } = dependencies;
  const [proposals, setProposals] = useState(getStoredProposals);
  const [query, setQuery] = useState("");
  const location = useLocation();
  const requestedStatus = new URLSearchParams(location.search).get("status") ?? "All statuses";
  const initialStatus = proposalFilterOptions.includes(requestedStatus as typeof proposalFilterOptions[number]) ? requestedStatus : "All statuses";
  const [status, setStatus] = useState(initialStatus);
  const [selected, setSelected] = useState<Proposal | null>(null);
  const [reason, setReason] = useState("");
  const [reviewError, setReviewError] = useState("");
  const [success, setSuccess] = useState<SuccessModalData | null>(null);
  const coordinator = getActiveDemoUser();
  const statuses = proposalFilterOptions;
  const scopedProposals = proposals.filter((proposal) => !coordinator?.universityId || !proposal.universityId || proposal.universityId === coordinator.universityId);
  const reviewable = scopedProposals.filter((proposal) => ["Submitted", "Under Review"].includes(proposal.status));
  const filtered = scopedProposals.filter((proposal) => (status === "All statuses" || proposal.status === status) && `${proposal.title} ${proposal.concern} ${proposal.researcher}`.toLowerCase().includes(query.toLowerCase()));
  useEffect(() => setStatus(initialStatus), [initialStatus]);
  const review = (decision: "Accepted" | "Declined" | "Needs Revision") => {
    if (!selected || !reviewable.some((proposal) => proposal.id === selected.id)) return;
    if (decision === "Needs Revision" && !reason.trim()) {
      setReviewError("Provide a reason for requesting revisions.");
      return;
    }
    const concern = getStored().find((item) => item.id === selected.concernId);
    const reviewerId = coordinator?.id ?? "coordinator-01";
    let collaborationId = selected.collaborationId;
    if (decision === "Accepted") {
      if (!concern || !selected.id || !selected.researcherId || !selected.universityId) {
        setReviewError("This proposal cannot be accepted because its concern, researcher, or university relationship is incomplete.");
        return;
      }
      const acceptedProposal = { ...selected, status: "Accepted" as const };
      const collaboration = createCollaborationFromProposal(acceptedProposal, concern, reviewerId);
      if (!collaboration) {
        setReviewError("The collaboration could not be created from this proposal.");
        return;
      }
      collaborationId = collaboration.id;
      saveConcerns(getStored().map((item) => item.id === concern.id ? { ...item, status: "In Research" } : item));
    }
    const reviewedAt = new Date().toISOString().slice(0, 10);
    const next = proposals.map((proposal) => proposal.id === selected.id ? { ...proposal, status: decision, collaborationId, reviewedBy: reviewerId, reviewedAt, reviewReason: reason.trim() } : proposal);
    saveProposals(next);
    setProposals(next);
    const updated = next.find((proposal) => proposal.id === selected.id) ?? selected;
    const feedback = decision === "Accepted"
      ? { title: "Proposal accepted", message: "The proposal was accepted and its linked research collaboration is available.", nextStep: "The research team can begin tracking milestones and community-facing updates.", viewRecord: { label: "View collaboration", to: "/app/coordinator/collaborations" } }
      : decision === "Needs Revision"
        ? { title: "Revision requested", message: "The proposal was returned to the researcher with revision remarks.", nextStep: "The researcher can update the existing proposal and resubmit it for coordinator review.", viewRecord: { label: "View proposals", to: "/app/coordinator/proposals?status=Needs%20Revision" } }
        : { title: "Proposal declined", message: "The proposal was declined and will not create a research collaboration.", nextStep: "The researcher can review the coordinator's recorded explanation.", viewRecord: { label: "View proposals", to: "/app/coordinator/proposals?status=Declined" } };
    setSelected(null);
    setSuccess({ ...feedback, recordTitle: updated.title, status: updated.status });
    setReviewError("");
    if (updated.researcherId) addWorkflowNotification({ id: decision === "Needs Revision" ? `proposal-revision-${updated.id}-${reviewedAt}` : `proposal-review-${updated.id}-${decision}`, recipientId: updated.researcherId, text: decision === "Needs Revision" ? `${updated.title} needs revisions before it can be reviewed again. Reason: ${reason.trim()}` : `${updated.title} was ${decision.toLowerCase()} by the university coordinator.`, meta: updated.reviewedAt ?? "Just now", to: "/app/proposals" });
    if (decision === "Accepted" && concern?.submittedBy) addWorkflowNotification({ id: `collaboration-created-${updated.id}`, recipientId: concern.submittedBy, text: `A research collaboration was created for ${concern.title}.`, meta: "Just now", to: "/app/matching" });
    setReason("");
  };
  return <Shell><div className="workspace-page coordinator-workspace"><div className="page-title"><div><div className="section-kicker">University workspace</div><h1>Research Proposals</h1><p>Review submitted proposals assigned to the coordinator demo university.</p></div></div><div className="toolbar student-filters coordinator-filters"><label className="search-field"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search proposals" aria-label="Search proposals" /></label><SubmissionStatusSelect value={status} onChange={setStatus} options={statuses} ariaLabel="Filter proposals by status" /></div><section className="panel table-panel coordinator-proposals-table-panel"><div className="table-head"><span>Proposal</span><span>Researcher</span><span>Related concern</span><span>Status</span></div>{filtered.map((proposal) => <button className="table-row submission-row" type="button" key={proposal.id ?? proposal.title} onClick={() => setSelected(proposal)}><div><b>{proposal.title}</b><small>{proposal.date}</small></div><span>{proposal.researcher}</span><span>{proposal.concern}</span><Badge>{proposal.status}</Badge></button>)}{!filtered.length && <div className="student-empty">No submitted proposals match the current filters.</div>}<div className="student-proposal-mobile-list">{filtered.map((proposal) => <button className="student-concern-card student-proposal-mobile-card" type="button" key={`mobile-${proposal.id ?? proposal.title}`} onClick={() => setSelected(proposal)}><span className="section-kicker">Research proposal</span><h2>{proposal.title}</h2><p>{proposal.focus}</p><span className="student-proposal-related">Researcher: {proposal.researcher} · Submitted: {proposal.date}</span><span className="student-proposal-related">Related concern: {proposal.concern}</span><div><Badge>{proposal.status}</Badge><span className="text-link">View details <ChevronRight size={15} /></span></div></button>)}</div></section></div>{selected && <Modal title={`Proposal details: ${selected.title}`} onClose={() => setSelected(null)}><span className="section-kicker">Proposal review</span><h2>{selected.title}</h2><div className="submission-detail-grid"><div><span>Researcher</span><strong>{selected.researcher}</strong></div><div><span>Related concern</span><strong>{selected.concern}</strong></div><div><span>Submitted</span><strong>{selected.date}</strong></div><div><span>Status</span><Badge>{selected.status}</Badge></div></div>{["Submitted", "Under Review"].includes(selected.status) && <><label>Decision explanation<textarea value={reason} onChange={(event) => setReason(event.target.value)} placeholder="Explain the coordinator decision or revision request." rows={3} /></label>{reviewError && <p className="account-error" role="alert">{reviewError}</p>}<div className="coordinator-review-actions"><Button onClick={() => review("Accepted")}>Accept and create collaboration</Button><Button light onClick={() => review("Needs Revision")}>Request revisions</Button><button className="btn btn-danger" type="button" onClick={() => review("Declined")}>Decline proposal</button></div></>} {selected.collaborationId && <p className="modal-note">Linked collaboration: {selected.collaborationId}</p>}<p className="modal-note">Coordinator review is a demo university workflow and does not establish community consent or a confirmed partnership.</p></Modal>}{success && <SuccessModal data={success} onDone={() => setSuccess(null)} />}</Shell>;
}
