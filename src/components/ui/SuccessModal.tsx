import { CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "./Button";
import Modal from "./Modal";

export type SuccessModalData = {
  title: string;
  message: string;
  recordTitle: string;
  status?: string;
  nextStep: string;
  viewRecord?: { label: string; to: string };
};

export default function SuccessModal({ data, onDone }: { data: SuccessModalData; onDone: () => void }) {
  return <Modal className="success-modal" title={data.title} onClose={onDone}>
    <div className="success-modal__content">
      <div className="success-modal__icon" aria-hidden="true"><CheckCircle2 size={34} strokeWidth={1.8} /></div>
      <span className="section-kicker">Action completed</span>
      <h2>{data.title}</h2>
      <p className="success-modal__message">{data.message}</p>
      <div className="success-modal__record">
        <strong>{data.recordTitle}</strong>
        {data.status && <span>Status: {data.status}</span>}
      </div>
      <p className="success-modal__next"><b>Next step:</b> {data.nextStep}</p>
      <div className="success-modal__actions">
        {data.viewRecord && <Link className="btn" to={data.viewRecord.to} onClick={onDone}>{data.viewRecord.label}</Link>}
        <Button light onClick={onDone}>Done</Button>
      </div>
    </div>
  </Modal>;
}
