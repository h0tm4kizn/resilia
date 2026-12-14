import { useState } from "react";
import { ChevronRight, CloudRain, Droplets, GraduationCap, Network, Sprout, UsersRound } from "lucide-react";
import Badge from "../ui/Badge";
import Modal from "../ui/Modal";
import type { Concern } from "../../types/domain";
import type { ResearcherMatch } from "../../services/matchingService";

function ConcernIcon({ category }: { category: string }) {
  const Icon = category.toLowerCase().includes("water") ? Droplets : category.toLowerCase().includes("drought") || category.toLowerCase().includes("agriculture") ? Sprout : CloudRain;
  return <span className="matching-overview-icon"><Icon size={23} aria-hidden="true" /></span>;
}

export function MatchingConcernSummary({ concern }: { concern: Concern }) {
  return <article className="matching-overview-card"><div className="matching-overview-top"><ConcernIcon category={concern.category} /><div><span className="section-kicker">Community concern</span><h2>{concern.title}</h2></div><Badge>{concern.status}</Badge></div><div className="matching-overview-meta"><span>{concern.location}</span><span>{concern.category}</span></div>{concern.description && <p>{concern.description}</p>}<div className="matching-keywords"><span>{concern.category}</span><span>Climate resilience</span><span>Community needs</span></div></article>;
}

export function MatchingFlow() {
  return <div className="matching-flow" aria-label="Community concern to researcher matching flow"><div><span className="matching-flow-icon"><UsersRound size={19} /></span><b>Community concern</b></div><i /><div className="matching-flow-center"><span className="matching-flow-icon"><Network size={22} /></span><b>RESILIA matching</b><small>Rule-based prototype</small></div><i /><div><span className="matching-flow-icon"><GraduationIcon /></span><b>Researchers</b></div></div>;
}

function GraduationIcon() { return <GraduationCap size={19} aria-hidden="true" />; }

export function MatchingRecommendations({ matches }: { matches: ResearcherMatch[] }) {
  const [selected, setSelected] = useState<ResearcherMatch | null>(null);
  return <>
    <div className="matching-recommendations">{matches.length ? matches.map((match, index) => <article className="matching-recommendation-card" key={match.researcher.id}><div className="matching-recommendation-head"><span className="matching-rank">0{index + 1}</span><span className="matching-avatar">{match.researcher.name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase()}</span><div className="matching-researcher-identity"><h3>{match.researcher.name}</h3><p>{match.researcher.universityName ?? "University affiliation not listed"}</p><small>{match.researcher.specialization ?? "Interdisciplinary research"}</small></div><strong className="matching-score">{match.score}%</strong></div><div className="matching-score-track" aria-label={`${match.score}% match`}><span style={{ width: `${match.score}%` }} /></div><div className="matching-recommendation-body"><div><span className="matching-label">Relevant expertise</span><div className="matching-expertise-list">{(match.expertise.length ? match.expertise : [match.researcher.specialization ?? "Climate resilience research"]).map((expertise) => <span key={expertise}>{expertise}</span>)}</div></div><p><b>Why this match</b>{match.explanation}</p><button className="text-link matching-details-button" type="button" onClick={() => setSelected(match)}>View match details <ChevronRight size={15} aria-hidden="true" /></button></div></article>) : <div className="matching-no-results">No researcher matches are available for this concern yet.</div>}</div>
    {selected && <Modal className="matching-detail-modal" title={`Match details: ${selected.researcher.name}`} onClose={() => setSelected(null)}><div className="matching-detail-content"><div className="matching-detail-header"><span className="section-kicker">Simulated AI-assisted matching</span><h2>{selected.researcher.name}</h2><p className="modal-note">Recommendations are generated through simulated, rule-based matching and require human review.</p></div><div className="matching-detail-score"><strong>{selected.score}%</strong><div className="matching-score-track" aria-label={`${selected.score}% match`}><span style={{ width: `${selected.score}%` }} /></div></div><div className="submission-detail-grid matching-detail-meta"><div><span>University</span><strong>{selected.researcher.universityName ?? "University affiliation not listed"}</strong></div><div><span>Specialization</span><strong>{selected.researcher.specialization ?? "Interdisciplinary research"}</strong></div><div><span>Research interests</span><strong>{selected.researcher.researchInterests ?? "Not listed"}</strong></div><div><span>Location</span><strong>{selected.researcher.location}</strong></div></div><section className="modal-section"><span className="section-kicker">Relevant expertise</span><div className="matching-expertise-list matching-detail-tags">{(selected.expertise.length ? selected.expertise : [selected.researcher.specialization ?? "Climate resilience research"]).map((item) => <span key={item}>{item}</span>)}</div></section><section className="modal-section"><span className="section-kicker">Matching evidence</span><div className="matching-criteria-list">{selected.matchingCriteria.length ? selected.matchingCriteria.map((criterion) => <p key={criterion}>{criterion}</p>) : <p className="modal-note">No specific criterion contributed beyond the broader relevance signal.</p>}</div></section></div></Modal>}
  </>;
}

export default function MatchingExperience({ concern, matches }: { concern: Concern; matches: ResearcherMatch[] }) {
  return <div className="matching-experience"><MatchingConcernSummary concern={concern} /><MatchingFlow /><section className="matching-recommendation-section"><div className="matching-section-heading"><div><span className="section-kicker">Simulated AI-assisted matching</span><h2>Ranked researcher recommendations</h2><p>Recommendations require human review before any research assignment.</p></div><Badge>{matches.length} matches</Badge></div><MatchingRecommendations matches={matches} /></section><section className="matching-how"><span className="section-kicker">How matching works</span><p>RESILIA compares the concern category, climate-related keywords, researcher expertise tags, research interests, and academic specialization using an explainable rule-based scoring prototype.</p></section></div>;
}
