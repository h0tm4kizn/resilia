import { useState } from "react";
import { useLocation } from "react-router-dom";
import { Check, ChevronRight, Search } from "lucide-react";
import type { Proposal } from "../../types/domain";
import type { StudentPageProps } from "./types";
import { demoUsers } from "../../data/demo";
import { getActiveDemoUser, saveProposals } from "../../services/demoStore";
import { addWorkflowNotification } from "../../services/notificationStore";
import { isResearchEligible } from "../../services/matchingService";

export default function StudentProposals({ dependencies }: StudentPageProps) {
  const { Shell, SubmissionStatusSelect, Modal, Badge, Button, getStored, getStoredProposals } = dependencies;
  const location = useLocation();
  const concerns = getStored().filter(isResearchEligible);
  const activeUser = getActiveDemoUser() ?? demoUsers.find((user) => user.id === "student-01");
  const [proposals, setProposals] = useState(getStoredProposals);
  const [query, setQuery] = useState("");
  const initialStatus = new URLSearchParams(location.search).get("status") === "Under Review" ? "Under Review" : "All statuses";
  const [status, setStatus] = useState(initialStatus);
  const [selected, setSelected] = useState<Proposal | null>(null);
  const [submitError, setSubmitError] = useState("");
  const params = new URLSearchParams(location.search);
  const concernParam = params.get("concern");
  const concernIdParam = params.get("concernId");
  const preselectedConcern = concerns.find((item) => item.id === concernIdParam || item.title === concernParam);
  const [showForm, setShowForm] = useState(Boolean(preselectedConcern));
  const [title, setTitle] = useState("");
  const [concern, setConcern] = useState(preselectedConcern?.title ?? concerns[0]?.title ?? "");
  const [toast, setToast] = useState("");
  const proposalStatuses = ["All statuses", "Draft", "Submitted", "Under Review", "Accepted", "Declined"];
  const visibleProposals = proposals.filter((proposal) => proposal.researcherId === activeUser?.id);
  const filtered = visibleProposals.filter((proposal) =>
    `${proposal.title} ${proposal.concern} ${proposal.focus}`.toLowerCase().includes(query.toLowerCase()) &&
    (status === "All statuses" || proposal.status === status),
  );
  const saveDraft = () => {
    if (!title.trim() || !concern) return;
    if (proposals.some((proposal) => proposal.title.trim().toLowerCase() === title.trim().toLowerCase() && proposal.concern === concern)) return;
    if (!activeUser) return;
    const next = [{ id: `proposal-${Date.now()}`, title: title.trim(), concern, concernId: concerns.find((item) => item.title === concern)?.id, researcher: activeUser.name, researcherId: activeUser.id, universityId: activeUser.universityId, date: "Just now", status: "Draft" as const, focus: "Student-proposed research question" }, ...proposals];
    setProposals(next);
    saveProposals(next);
    addWorkflowNotification({ id: `proposal-draft-${next[0].id}`, recipientId: "coordinator-01", text: `${activeUser.name} created a research proposal draft.`, meta: "Just now", to: "/app/coordinator/proposals" });
    setTitle("");
    setShowForm(false);
    setToast("Proposal saved locally");
    setTimeout(() => setToast(""), 2200);
  };
  const submitProposal = () => {
    if (!selected || selected.status !== "Draft") return;
    const next = proposals.map((proposal) => proposal.id === selected.id ? { ...proposal, status: "Submitted" as const, submittedAt: new Date().toISOString() } : proposal);
    saveProposals(next);
    setProposals(next);
    const updated = next.find((proposal) => proposal.id === selected.id) ?? selected;
    setSelected(updated);
    addWorkflowNotification({ id: `proposal-submitted-${updated.id}`, recipientId: "coordinator-01", text: `${updated.researcher} submitted ${updated.title} for coordinator review.`, meta: "Just now", to: "/app/coordinator/proposals" });
    setSubmitError("");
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
        <section className="panel table-panel student-proposals-table-panel"><div className="table-head"><span>Research proposal</span><span>Related concern</span><span>Submitted</span><span>Status</span></div>{filtered.map((proposal) => <button className="table-row submission-row" type="button" key={`${proposal.title}-${proposal.date}`} onClick={() => setSelected(proposal)}><div><b>{proposal.title}</b><small>{proposal.focus}</small></div><span>{proposal.concern}</span><span>{proposal.date}</span><Badge>{proposal.status}</Badge></button>)}{!filtered.length && <div className="student-empty">No proposals match the current filters.</div>}
          <div className="student-proposal-mobile-list">{filtered.map((proposal) => <button className="student-concern-card student-proposal-mobile-card" type="button" key={`mobile-${proposal.title}-${proposal.date}`} onClick={() => setSelected(proposal)}><span className="section-kicker">Research proposal</span><h2>{proposal.title}</h2><p>{proposal.focus}</p><span className="student-proposal-related">Related concern: {proposal.concern}</span><div><Badge>{proposal.status}</Badge><span className="text-link">View details <ChevronRight size={15} /></span></div></button>)}{!filtered.length && <div className="student-empty">No proposals match the current filters.</div>}</div>
        </section>
      </div>
      {showForm && <Modal title="New research proposal" onClose={() => setShowForm(false)}><span className="section-kicker">Demo proposal</span><h2>Start a research question</h2><label>Research proposal<input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="e.g. Mapping seasonal access routes" autoFocus /></label><label>Related community concern<SubmissionStatusSelect value={concern} onChange={setConcern} options={concerns.map((item) => item.title)} ariaLabel="Select related community concern" /></label><Button onClick={saveDraft}>Save draft</Button></Modal>}
      {selected && <Modal title={`Proposal details: ${selected.title}`} onClose={() => setSelected(null)}><span className="section-kicker">Proposal details</span><h2>{selected.title}</h2><div className="submission-detail-grid"><div><span>Related concern</span><strong>{selected.concern}</strong></div><div><span>Submitted</span><strong>{selected.date}</strong></div><div><span>Status</span><Badge>{selected.status}</Badge></div><div><span>Research focus</span><strong>{selected.focus}</strong></div></div>{selected.status === "Draft" && <div className="modal-action-row"><Button onClick={submitProposal}>Submit for review</Button></div>}{submitError && <p className="account-error">{submitError}</p>}</Modal>}
      {toast && <div className="toast"><Check size={17} />{toast}</div>}
    </Shell>
  );
}
