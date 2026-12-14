import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Check, ChevronRight, Search } from "lucide-react";
import type { Proposal } from "../../types/domain";
import type { StudentPageProps } from "./types";
import { demoUsers } from "../../data/demo";
import { getActiveDemoUser, saveProposals } from "../../services/demoStore";
import { addWorkflowNotification } from "../../services/notificationStore";
import { isResearchEligible } from "../../services/matchingService";
import SuccessModal, { type SuccessModalData } from "../../components/ui/SuccessModal";
import { proposalFilterOptions } from "../../utils/statuses";

export default function StudentProposals({ dependencies }: StudentPageProps) {
  const { Shell, SubmissionStatusSelect, Modal, Badge, Button, getStored, getStoredProposals } = dependencies;
  const location = useLocation();
  const concerns = getStored().filter(isResearchEligible);
  const activeUser = getActiveDemoUser() ?? demoUsers.find((user) => user.id === "student-01");
  const [proposals, setProposals] = useState(getStoredProposals);
  const [query, setQuery] = useState("");
  const requestedStatus = new URLSearchParams(location.search).get("status") ?? "All statuses";
  const initialStatus = proposalFilterOptions.includes(requestedStatus as typeof proposalFilterOptions[number]) ? requestedStatus : "All statuses";
  const [status, setStatus] = useState(initialStatus);
  const [selected, setSelected] = useState<Proposal | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editFocus, setEditFocus] = useState("");
  const [formError, setFormError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [success, setSuccess] = useState<SuccessModalData | null>(null);
  const params = new URLSearchParams(location.search);
  const concernParam = params.get("concern");
  const concernIdParam = params.get("concernId");
  const preselectedConcern = concerns.find((item) => item.id === concernIdParam || item.title === concernParam);
  const [showForm, setShowForm] = useState(Boolean(preselectedConcern));
  const [title, setTitle] = useState("");
  const [concern, setConcern] = useState(preselectedConcern?.title ?? concerns[0]?.title ?? "");
  const [toast, setToast] = useState("");
  const proposalStatuses = proposalFilterOptions;
  useEffect(() => setStatus(initialStatus), [initialStatus]);
  const visibleProposals = proposals.filter((proposal) => proposal.researcherId === activeUser?.id);
  const filtered = visibleProposals.filter((proposal) =>
    `${proposal.title} ${proposal.concern} ${proposal.focus}`.toLowerCase().includes(query.toLowerCase()) &&
    (status === "All statuses" || proposal.status === status),
  );
  const saveDraft = () => {
    const relatedConcern = concerns.find((item) => item.title === concern);
    const errors = [
      !title.trim() ? "Enter a research proposal title." : "",
      !concern ? "Select a verified community concern." : "",
      !relatedConcern ? "Select a valid verified community concern." : "",
      !activeUser ? "An active Student / Researcher account is required." : "",
    ].filter(Boolean);
    if (errors.length) {
      setFormError(errors.join(" "));
      return;
    }
    if (!activeUser || !relatedConcern) return;
    if (proposals.some((proposal) => proposal.title.trim().toLowerCase() === title.trim().toLowerCase() && proposal.concernId === relatedConcern?.id && proposal.researcherId === activeUser?.id)) {
      setFormError("You already have a proposal with this title for the selected concern.");
      return;
    }
    const next = [{ id: `proposal-${Date.now()}`, title: title.trim(), concern, concernId: relatedConcern?.id, researcher: activeUser.name, researcherId: activeUser.id, universityId: activeUser.universityId, date: "Just now", status: "Draft" as const, focus: "Student-proposed research question" }, ...proposals];
    try {
      saveProposals(next);
    } catch {
      setFormError("The proposal could not be saved. Please try again.");
      return;
    }
    setProposals(next);
    addWorkflowNotification({ id: `proposal-draft-${next[0].id}`, recipientId: "coordinator-01", text: `${activeUser.name} created a research proposal draft.`, meta: "Just now", to: "/app/coordinator/proposals" });
    setTitle("");
    setFormError("");
    setSubmitError("");
    setShowForm(false);
    setToast("Proposal saved locally");
    setTimeout(() => setToast(""), 2200);
  };
  const submitProposal = () => {
    if (!selected || selected.status !== "Draft") {
      setSubmitError("Only a saved draft can be submitted for review.");
      return;
    }
    const relatedConcern = selected.concernId ? concerns.find((item) => item.id === selected.concernId) : undefined;
    if (!relatedConcern || !selected.researcherId || selected.researcherId !== activeUser?.id || !selected.universityId) {
      setSubmitError("This draft is missing a valid concern, researcher, or university relationship.");
      return;
    }
    const next = proposals.map((proposal) => proposal.id === selected.id ? { ...proposal, status: "Submitted" as const, submittedAt: new Date().toISOString() } : proposal);
    try {
      saveProposals(next);
    } catch {
      setSubmitError("The proposal could not be submitted. Please try again.");
      return;
    }
    setProposals(next);
    const updated = next.find((proposal) => proposal.id === selected.id) ?? selected;
    setSelected(updated);
    addWorkflowNotification({ id: `proposal-submitted-${updated.id}`, recipientId: "coordinator-01", text: `${updated.researcher} submitted ${updated.title} for coordinator review.`, meta: "Just now", to: "/app/coordinator/proposals" });
    setSubmitError("");
    setSelected(null);
    setSuccess({ title: "Proposal submitted", message: "Your research proposal was submitted for coordinator review.", recordTitle: updated.title, status: updated.status, nextStep: "The University Coordinator will review the proposal and record a decision.", viewRecord: { label: "View proposals", to: "/app/proposals" } });
  };
  const selectProposal = (proposal: Proposal) => {
    setSelected(proposal);
    setEditTitle(proposal.title);
    setEditFocus(proposal.focus);
    setSubmitError("");
  };
  const resubmitProposal = () => {
    if (!selected || selected.status !== "Needs Revision") {
      setSubmitError("Only a proposal marked Needs Revision can be resubmitted.");
      return;
    }
    if (!activeUser || selected.researcherId !== activeUser.id || !editTitle.trim() || !editFocus.trim()) {
      setSubmitError("Update the proposal title and research focus before resubmitting.");
      return;
    }
    const submittedAt = new Date().toISOString();
    const next = proposals.map((proposal) => proposal.id === selected.id ? { ...proposal, title: editTitle.trim(), focus: editFocus.trim(), status: "Submitted" as const, submittedAt } : proposal);
    try {
      saveProposals(next);
    } catch {
      setSubmitError("The revised proposal could not be submitted. Please try again.");
      return;
    }
    setProposals(next);
    const updated = next.find((proposal) => proposal.id === selected.id) ?? selected;
    setSelected(updated);
    setSubmitError("");
    addWorkflowNotification({ id: `proposal-resubmitted-${updated.id}-${submittedAt}`, recipientId: "coordinator-01", text: `${updated.researcher} resubmitted ${updated.title} for coordinator review.`, meta: "Just now", to: "/app/coordinator/proposals" });
    setSelected(null);
    setSuccess({ title: "Proposal resubmitted", message: "Your revised proposal was sent back for coordinator review.", recordTitle: updated.title, status: updated.status, nextStep: "The coordinator can review the updated proposal and record the next decision.", viewRecord: { label: "View proposals", to: "/app/proposals" } });
  };
  return (
    <Shell>
      <div className="workspace-page student-workspace student-proposals-page">
        <div className="page-title"><div><div className="section-kicker">Research workspace</div><h1>My Proposals</h1><p>Track your own research proposals and demo workflow status.</p></div></div>
        <div className="toolbar student-filters student-proposals-filters">
          <label className="search-field"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search proposals" aria-label="Search proposals" /></label>
          <SubmissionStatusSelect value={status} onChange={setStatus} options={proposalStatuses} ariaLabel="Filter proposals by status" />
          <div className="student-proposals-new"><Button onClick={() => setShowForm(true)}>New proposal</Button></div>
        </div>
        <section className="panel table-panel student-proposals-table-panel"><div className="table-head"><span>Research proposal</span><span>Related concern</span><span>Submitted</span><span>Status</span></div>{filtered.map((proposal) => <button className="table-row submission-row" type="button" key={`${proposal.title}-${proposal.date}`} onClick={() => selectProposal(proposal)}><div><b>{proposal.title}</b><small>{proposal.focus}</small></div><span>{proposal.concern}</span><span>{proposal.date}</span><Badge>{proposal.status}</Badge></button>)}{!filtered.length && <div className="student-empty">No proposals match the current filters.</div>}
          <div className="student-proposal-mobile-list">{filtered.map((proposal) => <button className="student-concern-card student-proposal-mobile-card" type="button" key={`mobile-${proposal.title}-${proposal.date}`} onClick={() => selectProposal(proposal)}><span className="section-kicker">Research proposal</span><h2>{proposal.title}</h2><p>{proposal.focus}</p><span className="student-proposal-related">Related concern: {proposal.concern}</span><div><Badge>{proposal.status}</Badge><span className="text-link">View details <ChevronRight size={15} /></span></div></button>)}{!filtered.length && <div className="student-empty">No proposals match the current filters.</div>}</div>
        </section>
      </div>
      {showForm && <Modal className="new-proposal-modal" title="New research proposal" onClose={() => { setShowForm(false); setFormError(""); }}><span className="section-kicker">Demo proposal</span><h2>Start a research question</h2><label>Research proposal<input value={title} onChange={(event) => { setTitle(event.target.value); setFormError(""); }} placeholder="e.g. Mapping seasonal access routes" autoFocus /></label><label>Related community concern<SubmissionStatusSelect value={concern} onChange={(value) => { setConcern(value); setFormError(""); }} options={concerns.map((item) => item.title)} ariaLabel="Select related community concern" /></label>{formError && <p className="account-error" role="alert">{formError}</p>}<Button onClick={saveDraft}>Save draft</Button></Modal>}
      {selected && <Modal title={`Proposal details: ${selected.title}`} onClose={() => setSelected(null)}><span className="section-kicker">Proposal details</span><h2>{selected.title}</h2><div className="submission-detail-grid"><div><span>Related concern</span><strong>{selected.concern}</strong></div><div><span>Submitted</span><strong>{selected.date}</strong></div><div><span>Status</span><Badge>{selected.status}</Badge></div><div><span>Research focus</span><strong>{selected.focus}</strong></div></div>{selected.status === "Needs Revision" && <div className="modal-action-row"><p className="modal-note"><strong>Revision requested:</strong> {selected.reviewReason ?? "Please update the proposal before resubmitting."}</p><label>Research proposal<input value={editTitle} onChange={(event) => { setEditTitle(event.target.value); setSubmitError(""); }} /></label><label>Research focus<textarea value={editFocus} onChange={(event) => { setEditFocus(event.target.value); setSubmitError(""); }} rows={3} /></label><Button onClick={resubmitProposal}>Resubmit for review</Button></div>}{selected.status === "Draft" && <div className="modal-action-row"><Button onClick={submitProposal}>Submit for review</Button></div>}{submitError && <p className="account-error" role="alert">{submitError}</p>}</Modal>}
      {toast && <div className="toast"><Check size={17} />{toast}</div>}
    </Shell>
  );
}
