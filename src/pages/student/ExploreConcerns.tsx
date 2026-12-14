import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Search } from "lucide-react";
import type { Concern } from "../../types/domain";
import ConcernDetails from "./ConcernDetails";
import { isResearchEligible } from "../../services/matchingService";
import { climateCategories } from "../../utils/climateCategories";
import type { StudentPageProps } from "./types";

export default function ExploreConcerns({ dependencies }: StudentPageProps) {
  const { Shell, SubmissionStatusSelect, getStored } = dependencies;
  const eligible = getStored().filter(isResearchEligible);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All categories");
  const [selected, setSelected] = useState<Concern | null>(null);
  const categories = ["All categories", ...climateCategories];
  const concerns = eligible.filter((concern) =>
    `${concern.title} ${concern.location} ${concern.category}`.toLowerCase().includes(query.toLowerCase()) &&
    (category === "All categories" || concern.category === category),
  );
  return (
    <Shell>
      <div className="workspace-page student-workspace">
        <div className="page-title"><div><div className="section-kicker">Research workspace</div><h1>Explore Concerns</h1><p>Browse reviewed community concerns available for research exploration.</p></div></div>
        <div className="toolbar student-filters">
          <label className="search-field"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search concerns or keywords" aria-label="Search concerns" /></label>
          <SubmissionStatusSelect value={category} onChange={setCategory} options={categories} ariaLabel="Filter by climate category" />
        </div>
        <section className="student-concern-grid">
          {concerns.map((concern) => <article className="student-concern-card" key={concern.id}><span className="section-kicker">{concern.category}</span><h2>{concern.title}</h2><p>{concern.location}</p><div><button className="text-link" type="button" onClick={() => setSelected(concern)}>View details <ChevronRight size={15} /></button><Link className="btn btn-small" to={`/app/proposals?concernId=${encodeURIComponent(concern.id)}&concern=${encodeURIComponent(concern.title)}`}>Propose research</Link></div></article>)}
          {!concerns.length && <div className="student-empty">No reviewed concerns match your search.</div>}
        </section>
      </div>
      {selected && <ConcernDetails concern={selected} onClose={() => setSelected(null)} dependencies={dependencies} />}
    </Shell>
  );
}
