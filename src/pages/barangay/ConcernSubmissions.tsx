import { useState } from "react";
import { ChevronRight, MapPin } from "lucide-react";
import type { Concern } from "../../types/domain";
import type { BarangayPageProps } from "./types";
import { getActiveDemoUser } from "../../services/demoStore";

function SubmissionDetails({ concern, dependencies: { Modal, Badge }, onClose }: { concern: Concern; dependencies: BarangayPageProps["dependencies"]; onClose: () => void }) {
  return <Modal title={`Submission details: ${concern.title}`} onClose={onClose}><span className="section-kicker">Submission details</span><h2>{concern.title}</h2><div className="submission-detail-grid"><div><span>Category</span><strong>{concern.category}</strong></div><div><span>Location</span><strong>{concern.location}</strong></div><div><span>Submitted</span><strong>{concern.date}</strong></div><div><span>Status</span><Badge>{concern.status}</Badge></div></div></Modal>;
}

export default function ConcernSubmissions({ dependencies }: BarangayPageProps) {
  const { Shell, SubmissionStatusSelect, Modal, Badge, getStored } = dependencies;
  const activeUser = getActiveDemoUser();
  const concerns = getStored().filter((concern) => !concern.submittedBy || concern.submittedBy === activeUser?.id);
  const [status, setStatus] = useState("All statuses");
  const [selectedConcern, setSelectedConcern] = useState<Concern | null>(null);
  const filteredConcerns = status === "All statuses" ? concerns : concerns.filter((concern) => concern.status === status);
  return <Shell><div className="workspace-page submissions-page"><div className="page-title"><div><div className="section-kicker">Barangay workspace</div><h1>My submissions</h1><p>Keep the story and status of each concern visible.</p></div><div className="workspace-heading-actions"><SubmissionStatusSelect value={status} onChange={setStatus} /></div></div><section className="panel table-panel submissions-table-panel"><div className="table-head"><span>Concern</span><span>Location</span><span>Submitted</span><span>Status</span></div>{filteredConcerns.map((c) => <button className="table-row submission-row" type="button" key={c.title} onClick={() => setSelectedConcern(c)} aria-label={`View details for ${c.title}`}><div><b>{c.title}</b><small>{c.category}</small></div><span>{c.location}</span><span>{c.date}</span><Badge>{c.status}</Badge></button>)}{!filteredConcerns.length && <div className="submission-empty"><strong>No submissions found</strong><span>Try another status filter.</span></div>}<div className="submission-mobile-list" aria-label="Submissions">{filteredConcerns.map((c) => <button className="submission-mobile-card" type="button" key={`mobile-${c.title}`} onClick={() => setSelectedConcern(c)} aria-label={`View details for ${c.title}`}><div className="submission-mobile-card-top"><strong>{c.title}</strong><Badge>{c.status}</Badge></div><span className="submission-mobile-category">{c.category}</span><span className="submission-mobile-location"><MapPin size={17} aria-hidden="true" />{c.location}</span><ChevronRight className="submission-mobile-chevron" size={22} aria-hidden="true" /></button>)}{!filteredConcerns.length && <div className="submission-empty submission-mobile-empty"><strong>No submissions found</strong><span>Try another status filter.</span></div>}</div><div className="submission-mobile-count">Showing {filteredConcerns.length} of {concerns.length} submissions</div></section></div>{selectedConcern && <SubmissionDetails concern={selectedConcern} dependencies={dependencies} onClose={() => setSelectedConcern(null)} />}</Shell>;
}
