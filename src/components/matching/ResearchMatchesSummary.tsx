import { ChevronRight, Network } from "lucide-react";
import { Link } from "react-router-dom";
import { getResearcherMatches, isResearchEligible } from "../../services/matchingService";
import type { Concern } from "../../types/domain";

export default function ResearchMatchesSummary({ concerns }: { concerns: Concern[] }) {
  const eligible = concerns.filter(isResearchEligible);
  const preview = eligible.map((concern) => ({ concern, matches: getResearcherMatches(concern) })).find((item) => item.matches.length) ?? (eligible[0] ? { concern: eligible[0], matches: [] } : null);
  if (!concerns.length) return <div className="matching-summary-empty"><Network size={24} /><p>No community concerns have been submitted yet.</p></div>;
  if (!eligible.length) return <div className="matching-summary-empty"><Network size={24} /><p>Submitted concerns will appear here after administrator verification.</p></div>;
  if (!preview) return <div className="matching-summary-empty"><Network size={24} /><p>Verified concerns are available, but no suitable researcher matches were found.</p></div>;
  if (!preview.matches.length) return <div className="matching-summary-empty"><Network size={24} /><p>Verified concerns are available, but no suitable researcher matches were found.</p><Link className="text-link" to={`/app/matching?concernId=${encodeURIComponent(preview.concern.id)}`}>View matching details <ChevronRight size={15} /></Link></div>;
  const top = preview.matches[0];
  return <div className="matching-summary-content"><div className="matching-summary-concern"><span className="section-kicker">{preview.concern.category}</span><h3>{preview.concern.title}</h3><small>{preview.concern.location}</small></div><div className="matching-summary-researcher"><span className="matching-summary-avatar">{top.researcher.name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase()}</span><div><span className="section-kicker">Top researcher recommendation</span><strong>{top.researcher.name}</strong><small>{top.researcher.universityName ?? "University affiliation not listed"}</small><span className="matching-summary-expertise">{top.expertise[0] ?? top.researcher.specialization ?? "Climate resilience research"}</span></div><b className="matching-summary-score">{top.score}%<small>match</small></b></div><div className="matching-summary-track"><span style={{ width: `${top.score}%` }} /></div><div className="matching-summary-footer"><small>{preview.matches.length} researcher matches available</small><Link className="text-link" to={`/app/matching?concernId=${encodeURIComponent(preview.concern.id)}`}>View matching details <ChevronRight size={15} /></Link></div></div>;
}
