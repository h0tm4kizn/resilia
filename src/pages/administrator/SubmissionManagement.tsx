import { useEffect, useState } from "react";
import { ChevronRight, MapPin, Search } from "lucide-react";
import { useLocation } from "react-router-dom";
import type { Concern } from "../../types/domain";
import { getActiveDemoUser, getStored, updateConcernReview } from "../../services/demoStore";
import { addWorkflowNotification } from "../../services/notificationStore";
import type { AdministratorPageProps } from "./types";
import SuccessModal, { type SuccessModalData } from "../../components/ui/SuccessModal";
import { concernFilterOptions, matchesConcernFilter } from "../../utils/statuses";
import { formatConcernDate } from "../../utils/concernDate";

function ConcernDetails({ concern, dependencies: { Modal, Badge, Button }, onClose, onDecision }: { concern: Concern; dependencies: AdministratorPageProps["dependencies"]; onClose: () => void; onDecision: (status: "Matching" | "Clarification Requested" | "Rejected", reason: string) => void }) {
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const canReview = ["Submitted", "Resubmitted"].includes(concern.status) || (concern.status === "Under Review" && !concern.reviewDecision);
  const decide = (status: "Matching" | "Clarification Requested" | "Rejected") => {
    if ((status === "Clarification Requested" || status === "Rejected") && !reason.trim()) {
      setError(status === "Rejected" ? "Explain why this concern is being rejected." : "Add clarification remarks before requesting clarification.");
      return;
    }
    onDecision(status, reason.trim());
  };
  return <Modal className="review-detail-modal" title={`Community concern: ${concern.title}`} onClose={onClose}><div className="review-detail-content"><div className="review-detail-header"><span className="section-kicker">Community Concern</span><div className="review-detail-title-row"><h2>{concern.title}</h2><Badge>{concern.status}</Badge></div></div><section className="review-detail-description"><span className="section-kicker">Description</span><p>{concern.description || "No description was provided for this record."}</p></section><section className="review-detail-section"><span className="section-kicker">Concern Information</span><div className="submission-detail-grid"><div><span>Climate category</span><strong>{concern.category}</strong></div><div><span>Affected location</span><strong>{concern.location}</strong></div><div><span>Submission date</span><strong>{formatConcernDate(concern.date)}</strong></div><div><span>Community consent</span><strong>{concern.consentGiven ? "Confirmed" : "Legacy record"}</strong></div><div><span>Review decision</span><strong>{concern.reviewDecision ?? "Pending"}</strong></div></div></section><section className="review-detail-section review-detail-review"><span className="section-kicker">Administrator Review</span>{concern.reviewHistory?.map((review, index) => <div className="existing-review" key={`${review.date}-${index}`}><span>{review.decision} · {review.date}</span>{review.reason && <p>{review.reason}</p>}{review.response && <p>Response: {review.response}</p>}</div>)}{concern.reviewReason && !concern.reviewHistory?.length && <div className="existing-review"><span>Existing remarks</span><p>{concern.reviewReason}</p></div>}{canReview ? <><label>Review explanation / remarks<textarea value={reason} onChange={(event) => { setReason(event.target.value); setError(""); }} placeholder="Add remarks for this decision." rows={3} /></label>{error && <p className="account-error" role="alert">{error}</p>}<div className="coordinator-review-actions"><Button onClick={() => decide("Matching")}>Verify concern</Button><Button light onClick={() => decide("Clarification Requested")}>Request clarification</Button><button className="btn btn-danger" type="button" onClick={() => decide("Rejected")}>Reject</button></div></> : <p className="modal-note">No further review actions are available for this concern.</p>}</section></div></Modal>;
}

export default function SubmissionManagement({ dependencies }: AdministratorPageProps) {
  const { Shell, SubmissionStatusSelect, Badge } = dependencies;
  const location = useLocation();
  const [concerns, setConcerns] = useState(getStored);
  const [query, setQuery] = useState("");
  const requestedStatus = new URLSearchParams(location.search).get("status") ?? "All statuses";
  const initialStatus = concernFilterOptions.includes(requestedStatus as typeof concernFilterOptions[number]) ? requestedStatus : "All statuses";
  const [status, setStatus] = useState(initialStatus);
  const [selected, setSelected] = useState<Concern | null>(null);
  const [success, setSuccess] = useState<SuccessModalData | null>(null);
  useEffect(() => setStatus(initialStatus), [initialStatus]);
  const filtered = concerns.filter((concern) => `${concern.title} ${concern.location} ${concern.category}`.toLowerCase().includes(query.toLowerCase()) && matchesConcernFilter(concern, status));
  const review = (statusValue: "Matching" | "Clarification Requested" | "Rejected", reason: string) => {
    if (!selected) return;
    const reviewer = getActiveDemoUser();
    let next: Concern[];
    try {
      next = updateConcernReview(selected.id, statusValue, reviewer?.id ?? "admin-ren-lenon", reason);
    } catch (cause) {
      return;
    }
    const updated = next.find((concern) => concern.id === selected.id) ?? selected;
    setConcerns(next);
    if (updated.submittedBy) addWorkflowNotification({ id: `concern-review-${updated.id}-${statusValue}`, recipientId: updated.submittedBy, text: `${updated.title} was ${statusValue === "Matching" ? "verified" : statusValue === "Rejected" ? "rejected" : "returned for clarification"}.`, meta: updated.reviewedAt ?? "Just now", to: "/app/submissions" });
    const feedback = statusValue === "Matching"
      ? { title: "Concern verified", message: "The concern is now eligible for simulated researcher matching.", nextStep: "Researchers can now consider this verified concern for recommendations." }
      : statusValue === "Rejected"
        ? { title: "Concern rejected", message: "The concern was rejected and will not enter researcher matching.", nextStep: "The submitting Barangay Representative can review the recorded decision." }
        : { title: "Clarification requested", message: "The concern was returned for additional information.", nextStep: "The submitting Barangay Representative can provide clarification before the concern is reviewed again." };
    setSelected(null);
    setSuccess({ ...feedback, recordTitle: updated.title, status: updated.status, viewRecord: { label: "View submissions", to: "/app/admin/submissions" } });
  };
  return <Shell><div className="workspace-page admin-workspace"><div className="page-title"><div><div className="section-kicker">Platform administration</div><h1>Community Submissions</h1><p>Review the community concerns recorded in this demo workspace.</p></div></div><div className="toolbar admin-filters student-filters"><label className="search-field"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search submissions" aria-label="Search submissions" /></label><SubmissionStatusSelect value={status} onChange={setStatus} options={concernFilterOptions} ariaLabel="Filter submissions by status" /></div><section className="panel table-panel submissions-table-panel"><div className="table-head"><span>Concern</span><span>Location</span><span>Submitted</span><span>Status</span></div>{filtered.map((concern) => <button className="table-row submission-row admin-record-row" type="button" key={concern.id} onClick={() => setSelected(concern)}><div><b>{concern.title}</b><small>{concern.category}</small></div><span>{concern.location}</span><span>{formatConcernDate(concern.date)}</span><Badge>{concern.status}</Badge></button>)}{!filtered.length && <div className="submission-empty"><strong>{status === "All statuses" ? "No submissions found" : `No concerns found with status: ${status}`}</strong><span>Try another search or status filter.</span></div>}<div className="submission-mobile-list" aria-label="Community submissions">{filtered.map((concern) => <button className="submission-mobile-card" type="button" key={`mobile-${concern.id}`} onClick={() => setSelected(concern)} aria-label={`View details for ${concern.title}`}><div className="submission-mobile-card-top"><strong>{concern.title}</strong><Badge>{concern.status}</Badge></div><span className="submission-mobile-category">{concern.category}</span><span className="submission-mobile-location"><MapPin size={17} aria-hidden="true" />{concern.location}</span><ChevronRight className="submission-mobile-chevron" size={22} aria-hidden="true" /></button>)}</div><div className="submission-mobile-count">Showing {filtered.length} of {concerns.length} submissions</div></section></div>{selected && <ConcernDetails concern={selected} dependencies={dependencies} onDecision={review} onClose={() => setSelected(null)} />}{success && <SuccessModal data={success} onDone={() => setSuccess(null)} />}</Shell>;
}
