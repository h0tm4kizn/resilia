import { CloudRain, Droplets, GraduationCap, Network, Sprout, UsersRound } from "lucide-react";
import Badge from "../ui/Badge";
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
  return <div className="matching-recommendations">{matches.length ? matches.map((match, index) => <article className="matching-recommendation-card" key={match.researcher.id}><div className="matching-recommendation-head"><span className="matching-rank">0{index + 1}</span><span className="matching-avatar">{match.researcher.name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase()}</span><div className="matching-researcher-identity"><h3>{match.researcher.name}</h3><p>{match.researcher.universityName ?? "University affiliation not listed"}</p><small>{match.researcher.specialization ?? "Interdisciplinary research"}</small></div><strong className="matching-score">{match.score}%<small>match</small></strong></div><div className="matching-score-track" aria-label={`${match.score}% match`}><span style={{ width: `${match.score}%` }} /></div><div className="matching-recommendation-body"><div><span className="matching-label">Relevant expertise</span><div className="matching-expertise-list">{(match.expertise.length ? match.expertise : [match.researcher.specialization ?? "Climate resilience research"]).map((expertise) => <span key={expertise}>{expertise}</span>)}</div></div><p><b>Why this match</b>{match.explanation}</p></div></article>) : <div className="matching-no-results">No researcher matches are available for this concern yet.</div>}</div>;
}

export default function MatchingExperience({ concern, matches }: { concern: Concern; matches: ResearcherMatch[] }) {
  return <div className="matching-experience"><MatchingConcernSummary concern={concern} /><MatchingFlow /><section className="matching-recommendation-section"><div className="matching-section-heading"><div><span className="section-kicker">Simulated AI-assisted matching</span><h2>Ranked researcher recommendations</h2><p>Recommendations require human review before any research assignment.</p></div><Badge>{matches.length} matches</Badge></div><MatchingRecommendations matches={matches} /></section><section className="matching-how"><span className="section-kicker">How matching works</span><p>RESILIA compares the concern category, climate-related keywords, researcher expertise tags, research interests, and academic specialization using an explainable rule-based scoring prototype.</p></section></div>;
}
