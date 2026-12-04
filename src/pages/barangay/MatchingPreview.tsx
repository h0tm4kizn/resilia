import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Network } from "lucide-react";
import MatchingExperience from "../../components/matching/MatchingExperience";
import { getActiveDemoUser } from "../../services/demoStore";
import { addCollaborationFeedback } from "../../services/collaborationStore";
import { isResearchEligible, getResearcherMatches } from "../../services/matchingService";
import type { BarangayPageProps } from "./types";

export default function MatchingPreview({ dependencies: { Shell, Badge, getStored, getCollaborations: getStoredCollaborations } }: BarangayPageProps) {
  const concerns = getStored().filter((concern) => !concern.submittedBy || concern.submittedBy === getActiveDemoUser()?.id);
  const eligible = concerns.filter(isResearchEligible);
  const [searchParams] = useSearchParams();
  const requestedConcern = searchParams.get("concernId");
  const initialConcern = eligible.find((concern) => concern.id === requestedConcern) ?? eligible[0];
  const [selectedTitle, setSelectedTitle] = useState(initialConcern?.title ?? "");
  const selected = eligible.find((concern) => concern.title === selectedTitle);
  const related = selected ? getStoredCollaborations().filter((collaboration) => collaboration.concernId === selected.id) : [];
  const matches = selected ? getResearcherMatches(selected) : [];
  const [feedback, setFeedback] = useState("");
  const saveFeedback = () => { if (!feedback.trim() || !related[0]) return; addCollaborationFeedback(related[0].id, { id: `${related[0].id}-feedback-${Date.now()}`, authorId: getActiveDemoUser()?.id ?? "barangay-01", note: feedback.trim(), date: new Date().toISOString().slice(0, 10), type: "Community feedback" }); setFeedback(""); };
  return <Shell><div className="workspace-page matching-preview-page"><div className="page-title"><div><div className="section-kicker">Barangay workspace</div><h1>AI Matching Preview</h1><p>Explore how verified community concerns connect with relevant university research expertise.</p></div></div><div className="matching-layout"><section className="panel matching-concerns-panel"><div className="panel-head"><div><span className="section-kicker">Community concerns</span><h2>Choose a reviewed concern</h2></div></div><div className="matching-concern-list">{concerns.map((concern) => { const eligibleConcern = isResearchEligible(concern); return <button className={`matching-concern-option ${selectedTitle === concern.title ? "active" : ""}`} type="button" key={concern.id} disabled={!eligibleConcern} onClick={() => setSelectedTitle(concern.title)}><span className="matching-concern-copy"><b>{concern.title}</b><small>{concern.location}</small></span><Badge>{concern.status}</Badge></button>; })}</div></section><section className="panel matching-detail-panel">{selected ? <><MatchingExperience concern={selected} matches={matches} />{related.length ? <div className="matching-related-panel"><span className="section-kicker">Related collaboration</span><h3>{related[0].title}</h3><p>{related[0].status} · {related[0].location}</p><label>Community feedback<textarea value={feedback} onChange={(event) => setFeedback(event.target.value)} placeholder="Share a progress note for the research team." rows={3} /></label><button className="btn btn-small" type="button" onClick={saveFeedback}>Add feedback</button></div> : <div className="matching-related-panel"><span className="matching-flow-icon"><Network size={19} /></span><h3>No collaboration yet</h3><p>A coordinator collaboration may be created after proposal review.</p></div>}</> : <div className="matching-empty"><Network size={30} /><h2>No matching preview available</h2><p>A verified concern must be available before it can appear in this demonstration preview.</p></div>}</section></div></div></Shell>;
}
