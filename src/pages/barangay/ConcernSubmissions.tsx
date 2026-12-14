import { useEffect, useState } from "react";
import { ChevronRight, MapPin } from "lucide-react";
import { useLocation } from "react-router-dom";
import type { Concern } from "../../types/domain";
import { formatConcernDate } from "../../utils/concernDate";
import type { BarangayPageProps } from "./types";
import { getActiveDemoUser } from "../../services/demoStore";
import { respondToConcernClarification } from "../../services/demoStore";
import { addWorkflowNotification } from "../../services/notificationStore";
import { concernFilterOptions, matchesConcernFilter } from "../../utils/statuses";

function SubmissionDetails({ concern, dependencies: { Modal, Badge, Button }, onClose, onResponse }: { concern: Concern; dependencies: BarangayPageProps["dependencies"]; onClose: () => void; onResponse: (concern: Concern, response: string, updates: Pick<Concern, "title" | "description" | "location" | "category">) => void }) {
  const [response, setResponse] = useState("");
  const [title, setTitle] = useState(concern.title);
  const [description, setDescription] = useState(concern.description ?? "");
  const [location, setLocation] = useState(concern.location);
  const [error, setError] = useState("");
  const needsClarification = concern.status === "Clarification Requested";
  const submitResponse = () => {
    if (!response.trim() || !title.trim() || !description.trim() || !location.trim()) {
      setError("Provide a response, title, description, and affected location before resubmitting.");
      return;
    }
    onResponse(concern, response, { title, description, location, category: concern.category });
  };
  return <Modal dirty={needsClarification && Boolean(response.trim() || title !== concern.title || description !== (concern.description ?? "") || location !== concern.location)} title={`Submission details: ${concern.title}`} onClose={onClose}><span className="section-kicker">Submission details</span><h2>{concern.title}</h2><div className="submission-detail-grid"><div><span>Registered barangay</span><strong>{concern.registeredLocation ?? "Legacy record"}</strong></div><div><span>Affected location</span><strong>{concern.location}</strong></div><div><span>Category</span><strong>{concern.category}</strong></div><div><span>Submitted</span><strong>{formatConcernDate(concern.date)}</strong></div><div><span>Status</span><Badge>{concern.status}</Badge></div></div>{concern.reviewReason && <div className="existing-review"><span>Administrator clarification</span><p>{concern.reviewReason}</p></div>}{needsClarification && <section className="modal-action-row"><span className="section-kicker">Respond and resubmit</span><label>Concern title<input value={title} onChange={(event) => { setTitle(event.target.value); setError(""); }} /></label><label>Description<textarea value={description} onChange={(event) => { setDescription(event.target.value); setError(""); }} rows={3} /></label><label>Affected location<input value={location} onChange={(event) => { setLocation(event.target.value); setError(""); }} /></label><label>Your response<textarea value={response} onChange={(event) => { setResponse(event.target.value); setError(""); }} placeholder="Explain the additional information provided." rows={3} /></label>{error && <p className="account-error" role="alert">{error}</p>}<Button onClick={submitResponse}>Resubmit concern</Button></section>}</Modal>;
}

export default function ConcernSubmissions({ dependencies }: BarangayPageProps) {
  const { Shell, SubmissionStatusSelect, Modal, Badge, getStored } = dependencies;
  const location = useLocation();
  const activeUser = getActiveDemoUser();
  const concerns = getStored().filter((concern) => !concern.submittedBy || concern.submittedBy === activeUser?.id);
  const params = new URLSearchParams(location.search);
  const requestedValue = params.get("status") ?? "All statuses";
  const requestedFilter = concernFilterOptions.includes(requestedValue as typeof concernFilterOptions[number]) ? requestedValue : "All statuses";
  const [status, setStatus] = useState(requestedFilter);
  const [selectedConcern, setSelectedConcern] = useState<Concern | null>(null);
  const [concernsState, setConcernsState] = useState(concerns);
  useEffect(() => setStatus(requestedFilter), [requestedFilter]);
  const handleResponse = (concern: Concern, response: string, updates: Pick<Concern, "title" | "description" | "location" | "category">) => {
    const representative = getActiveDemoUser();
    if (!representative) return;
    try {
      const next = respondToConcernClarification(concern.id, representative.id, response, updates);
      setConcernsState(next.filter((item) => !item.submittedBy || item.submittedBy === representative.id));
      setSelectedConcern(null);
      addWorkflowNotification({ id: `concern-resubmitted-${concern.id}-${next.find((item) => item.id === concern.id)?.date}`, recipientId: "admin-ren-lenon", text: `${updates.title} was resubmitted with clarification by ${representative.name}.`, meta: "Just now", to: "/app/admin/submissions" });
    } catch {
      // The detail form performs the visible validation; service failures leave it open for retry.
    }
  };
  const visibleConcerns = concernsState;
  const filteredCurrent = visibleConcerns.filter((concern) => matchesConcernFilter(concern, status));
  return <Shell><div className="workspace-page submissions-page"><div className="page-title"><div><div className="section-kicker">Barangay workspace</div><h1>My submissions</h1><p>Keep the story and status of each concern visible.</p></div><div className="workspace-heading-actions"><SubmissionStatusSelect value={status} onChange={setStatus} options={concernFilterOptions} /></div></div><section className="panel table-panel submissions-table-panel"><div className="table-head"><span>Concern</span><span>Location</span><span>Submitted</span><span>Status</span></div>{filteredCurrent.map((c) => <button className="table-row submission-row" type="button" key={c.id} onClick={() => setSelectedConcern(c)} aria-label={`View details for ${c.title}`}><div><b>{c.title}</b><small>{c.category}</small></div><span>{c.location}</span><span>{formatConcernDate(c.date)}</span><Badge>{c.status}</Badge></button>)}{!filteredCurrent.length && <div className="submission-empty"><strong>No submissions found</strong><span>Try another status filter.</span></div>}<div className="submission-mobile-list" aria-label="Submissions">{filteredCurrent.map((c) => <button className="submission-mobile-card" type="button" key={`mobile-${c.id}`} onClick={() => setSelectedConcern(c)} aria-label={`View details for ${c.title}`}><div className="submission-mobile-card-top"><strong>{c.title}</strong><Badge>{c.status}</Badge></div><span className="submission-mobile-category">{c.category}</span><span className="submission-mobile-location"><MapPin size={17} aria-hidden="true" />{c.location}</span><ChevronRight className="submission-mobile-chevron" size={22} aria-hidden="true" /></button>)}{!filteredCurrent.length && <div className="submission-empty submission-mobile-empty"><strong>No submissions found</strong><span>Try another status filter.</span></div>}</div><div className="submission-mobile-count">Showing {filteredCurrent.length} of {visibleConcerns.length} submissions</div></section></div>{selectedConcern && <SubmissionDetails concern={selectedConcern} dependencies={dependencies} onResponse={handleResponse} onClose={() => setSelectedConcern(null)} />}</Shell>;
}
