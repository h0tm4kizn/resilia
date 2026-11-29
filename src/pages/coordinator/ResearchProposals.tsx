import { useState } from "react";
import { useLocation } from "react-router-dom";
import { ChevronRight, Search } from "lucide-react";
import type { Proposal } from "../../types/domain";
import type { CoordinatorPageProps } from "./types";

export default function ResearchProposals({ dependencies }: CoordinatorPageProps) {
  const { Shell, SubmissionStatusSelect, Modal, Badge, Button, getStoredProposals } = dependencies;
  const [proposals, setProposals] = useState(getStoredProposals);
  const [query, setQuery] = useState("");
  const location = useLocation();
  const initialStatus = new URLSearchParams(location.search).get("status") === "Reviewed" ? "Reviewed" : "All statuses";
  const [status, setStatus] = useState(initialStatus);
  const [selected, setSelected] = useState<Proposal | null>(null);
  const statuses = ["All statuses", "Draft", "Submitted", "Under Review", "Accepted", "Declined", "Reviewed"];
  const filtered = proposals.filter((proposal) => `${proposal.title} ${proposal.concern} ${proposal.researcher}`.toLowerCase().includes(query.toLowerCase()) && (status === "All statuses" || (status === "Reviewed" ? ["Accepted", "Declined"].includes(proposal.status) : proposal.status === status)));
  const review = (decision: "Accepted" | "Declined") => {
    if (!selected || !["Submitted", "Under Review"].includes(selected.status)) return;
    const next = proposals.map((proposal) => proposal.title === selected.title ? { ...proposal, status: decision } : proposal);
    setProposals(next);
    localStorage.setItem("resilia-proposals", JSON.stringify(next));
    setSelected({ ...selected, status: decision });
  };
  return (
    <Shell>
      <div className="workspace-page coordinator-workspace"><div className="page-title"><div><div className="section-kicker">University workspace</div><h1>Research Proposals</h1><p>Review proposals assigned to the coordinator demo workspace.</p></div></div><div className="toolbar student-filters coordinator-filters"><label className="search-field"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search proposals" aria-label="Search proposals" /></label><SubmissionStatusSelect value={status} onChange={setStatus} options={statuses} ariaLabel="Filter proposals by status" /></div><section className="panel table-panel coordinator-proposals-table-panel"><div className="table-head"><span>Proposal</span><span>Researcher</span><span>Related concern</span><span>Status</span></div>{filtered.map((proposal) => <button className="table-row submission-row" type="button" key={proposal.title} onClick={() => setSelected(proposal)}><div><b>{proposal.title}</b><small>{proposal.date}</small></div><span>{proposal.researcher}</span><span>{proposal.concern}</span><Badge>{proposal.status}</Badge></button>)}{!filtered.length && <div className="student-empty">No proposals match the current filters.</div>}<div className="student-proposal-mobile-list">{filtered.map((proposal) => <button className="student-concern-card student-proposal-mobile-card" type="button" key={`mobile-${proposal.title}`} onClick={() => setSelected(proposal)}><span className="section-kicker">Research proposal</span><h2>{proposal.title}</h2><p>{proposal.focus}</p><span className="student-proposal-related">Researcher: {proposal.researcher} · Submitted: {proposal.date}</span><span className="student-proposal-related">Related concern: {proposal.concern}</span><div><Badge>{proposal.status}</Badge><span className="text-link">View details <ChevronRight size={15} /></span></div></button>)}{!filtered.length && <div className="student-empty">No proposals match the current filters.</div>}</div></section></div>
      {selected && <Modal title={`Proposal details: ${selected.title}`} onClose={() => setSelected(null)}><span className="section-kicker">Proposal review</span><h2>{selected.title}</h2><div className="submission-detail-grid"><div><span>Researcher</span><strong>{selected.researcher}</strong></div><div><span>Related concern</span><strong>{selected.concern}</strong></div><div><span>Submitted</span><strong>{selected.date}</strong></div><div><span>Status</span><Badge>{selected.status}</Badge></div></div>{["Submitted", "Under Review"].includes(selected.status) && <div className="coordinator-review-actions"><Button onClick={() => review("Accepted")}>Accept for university review</Button><button className="btn btn-danger" type="button" onClick={() => review("Declined")}>Decline proposal</button></div>}<p className="modal-note">Coordinator review is a demo university workflow and does not establish community consent or a confirmed partnership.</p></Modal>}
    </Shell>
  );
}
