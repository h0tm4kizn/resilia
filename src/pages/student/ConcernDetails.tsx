import type { ConcernDetailsProps } from "./types";
import { Link } from "react-router-dom";

export default function ConcernDetails({
  concern,
  onClose,
  dependencies: { Modal, Badge },
}: ConcernDetailsProps) {
  const eligible = ["Matching", "In Research"].includes(concern.status);
  return (
    <Modal title={`Concern details: ${concern.title}`} onClose={onClose}>
      <span className="section-kicker">Community concern</span>
      <h2>{concern.title}</h2>
      <div className="submission-detail-grid">
        <div>
          <span>Category</span>
          <strong>{concern.category}</strong>
        </div>
        <div>
          <span>Location</span>
          <strong>{concern.location}</strong>
        </div>
        <div>
          <span>Status</span>
          <Badge>{concern.status}</Badge>
        </div>
        <div>
          <span>Visibility</span>
          <strong>{eligible ? "Available for research" : "Pending review"}</strong>
        </div>
      </div>
      {eligible && (
        <div className="modal-action-row">
          <Link className="btn" to={`/app/proposals?concernId=${encodeURIComponent(concern.id)}&concern=${encodeURIComponent(concern.title)}`}>
            Propose research
          </Link>
        </div>
      )}
    </Modal>
  );
}
