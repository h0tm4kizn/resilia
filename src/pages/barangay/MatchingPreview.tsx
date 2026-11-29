import { useState } from "react";
import { Network } from "lucide-react";
import { matchingConnections } from "../../data/demo";
import type { BarangayPageProps } from "./types";

export default function MatchingPreview({ dependencies: { Shell, Badge, getStored } }: BarangayPageProps) {
  const concerns = getStored();
  const eligible = concerns.filter((concern) => ["Matching", "In Research"].includes(concern.status));
  const [selectedTitle, setSelectedTitle] = useState(eligible[0]?.title ?? "");
  const selected = eligible.find((concern) => concern.title === selectedTitle);
  const connection = selected ? matchingConnections[selected.category] ?? { field: "Community resilience research", detail: "A demonstration connection for exploring research questions related to this concern." } : null;
  return <Shell><div className="workspace-page matching-preview-page"><div className="page-title"><div><div className="section-kicker">Barangay workspace</div><h1>Matching Preview</h1><p>Reviewed concerns can be explored alongside relevant research areas.</p></div></div><div className="matching-layout"><section className="panel matching-concerns-panel"><div className="panel-head"><div><span className="section-kicker">Community concerns</span><h2>Choose a reviewed concern</h2></div></div><div className="matching-concern-list">{concerns.map((concern) => { const isEligible = ["Matching", "In Research"].includes(concern.status); return <button className={`matching-concern-option ${selectedTitle === concern.title ? "active" : ""}`} type="button" key={concern.title} disabled={!isEligible} onClick={() => setSelectedTitle(concern.title)}><span className="matching-concern-copy"><b>{concern.title}</b><small>{concern.location}</small></span><Badge>{concern.status}</Badge></button>; })}</div></section><section className="panel matching-detail-panel">{selected && connection ? <><span className="section-kicker">Demonstration preview</span><h2>{selected.title}</h2><p className="muted">This preview is illustrative and does not represent live AI matching or a confirmed researcher recommendation.</p><div className="matching-connection"><span className="matching-connection-icon"><Network size={25} /></span><div><span className="section-kicker">Potential research connection</span><h3>{connection.field}</h3><p>{connection.detail}</p></div></div></> : <div className="matching-empty"><Network size={30} /><h2>No matching preview available</h2><p>A concern must be reviewed before it can appear in this demonstration preview.</p></div>}</section></div></div></Shell>;
}
