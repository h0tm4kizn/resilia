import { useState } from "react";
import { ChevronRight, MapPin, Search } from "lucide-react";
import type { Concern } from "../../types/domain";
import { getActiveDemoUser, getStored, updateConcernReview } from "../../services/demoStore";
import { addWorkflowNotification } from "../../services/notificationStore";
import type { AdministratorPageProps } from "./types";

function ConcernDetails({ concern, dependencies: { Modal, Badge, Button }, onClose, onDecision }: { concern: Concern; dependencies: AdministratorPageProps["dependencies"]; onClose: () => void; onDecision: (status: "Matching" | "Under Review" | "Rejected", reason: string) => void }) {
  const [reason, setReason] = useState(concern.reviewReason ?? "");
  return <Modal className="review-detail-modal" title={`Concern details: ${concern.title}`} onClose={onClose}><div className="modal-scroll-content"><span className="section-kicker">Community concern</span><h2>{concern.title}</h2><p className="modal-note">{concern.description || "No additional description was provided."}</p><div className="submission-detail-grid"><div><span>Category</span><strong>{concern.category}</strong></div><div><span>Location</span><strong>{concern.location}</strong></div><div><span>Submitted</span><strong>{concern.date}</strong></div><div><span>Status</span><Badge>{concern.status}</Badge></div><div><span>Consent</span><strong>{concern.consentGiven ? "Confirmed" : "Legacy record"}</strong></div><div><span>Review decision</span><strong>{concern.reviewDecision ?? "Pending"}</strong></div></div><label>Review explanation<textarea value={reason} onChange={(event) => setReason(event.target.value)} placeholder="Record the reason for this decision." rows={3} /></label><div className="coordinator-review-actions"><Button onClick={() => onDecision("Matching", reason)}>Verify concern</Button><Button light onClick={() => onDecision("Under Review", reason)}>Request clarification</Button><button className="btn btn-danger" type="button" onClick={() => onDecision("Rejected", reason)}>Reject</button></div></div></Modal>;
}

export default function SubmissionManagement({ dependencies }: AdministratorPageProps) {
  const { Shell, SubmissionStatusSelect, Badge } = dependencies;
  const [concerns, setConcerns] = useState(getStored);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All statuses");
  const [selected, setSelected] = useState<Concern | null>(null);
  const statuses = ["All statuses", ...Array.from(new Set(concerns.map((concern) => concern.status)))];
  const filtered = concerns.filter((concern) => `${concern.title} ${concern.location} ${concern.category}`.toLowerCase().includes(query.toLowerCase()) && (status === "All statuses" || concern.status === status));
  const review = (statusValue: "Matching" | "Under Review" | "Rejected", reason: string) => {
    if (!selected) return;
    const reviewer = getActiveDemoUser();
    const next = updateConcernReview(selected.id, statusValue, reviewer?.id ?? "admin-ren-lenon", reason);
    const updated = next.find((concern) => concern.id === selected.id) ?? selected;
    setConcerns(next);
    if (updated.submittedBy) addWorkflowNotification({ id: `concern-review-${updated.id}-${statusValue}`, recipientId: updated.submittedBy, text: `${updated.title} was ${statusValue === "Matching" ? "verified" : statusValue === "Rejected" ? "rejected" : "returned for clarification"}.`, meta: updated.reviewedAt ?? "Just now", to: "/app/submissions" });
    setSelected(updated);
  };
  return <Shell><div className="workspace-page admin-workspace"><div className="page-title"><div><div className="section-kicker">Platform administration</div><h1>Community Submissions</h1><p>Review the community concerns recorded in this demo workspace.</p></div></div><div className="toolbar admin-filters student-filters"><label className="search-field"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search submissions" aria-label="Search submissions" /></label><SubmissionStatusSelect value={status} onChange={setStatus} options={statuses} ariaLabel="Filter submissions by status" /></div><section className="panel table-panel submissions-table-panel"><div className="table-head"><span>Concern</span><span>Location</span><span>Submitted</span><span>Status</span></div>{filtered.map((concern) => <button className="table-row submission-row" type="button" key={concern.id} onClick={() => setSelected(concern)}><div><b>{concern.title}</b><small>{concern.category}</small></div><span>{concern.location}</span><span>{concern.date}</span><Badge>{concern.status}</Badge></button>)}{!filtered.length && <div className="submission-empty"><strong>No submissions found</strong><span>Try another search or status filter.</span></div>}<div className="submission-mobile-list" aria-label="Community submissions">{filtered.map((concern) => <button className="submission-mobile-card" type="button" key={`mobile-${concern.id}`} onClick={() => setSelected(concern)} aria-label={`View details for ${concern.title}`}><div className="submission-mobile-card-top"><strong>{concern.title}</strong><Badge>{concern.status}</Badge></div><span className="submission-mobile-category">{concern.category}</span><span className="submission-mobile-location"><MapPin size={17} aria-hidden="true" />{concern.location}</span><ChevronRight className="submission-mobile-chevron" size={22} aria-hidden="true" /></button>)}</div><div className="submission-mobile-count">Showing {filtered.length} of {concerns.length} submissions</div></section></div>{selected && <ConcernDetails concern={selected} dependencies={dependencies} onDecision={review} onClose={() => setSelected(null)} />}</Shell>;
}
