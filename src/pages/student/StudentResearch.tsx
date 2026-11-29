import { Leaf, Sprout } from "lucide-react";
import { studentResearch } from "../../data/demo";
import type { StudentPageProps } from "./types";

export default function StudentResearch({ dependencies: { Shell } }: StudentPageProps) {
  return (
    <Shell>
      <div className="workspace-page student-workspace">
        <div className="page-title"><div><div className="section-kicker">Research workspace</div><h1>My Research</h1><p>Follow collaborations that have reached an accepted or active stage.</p></div></div>
        {studentResearch.length ? <section className="panel student-research-project"><div className="panel-head"><div><span className="section-kicker">Active collaboration</span><h2>{studentResearch[0].title}</h2></div><span className="progress-value">{studentResearch[0].progress}</span></div><p>{studentResearch[0].focus}</p><div className="project-name"><span><Leaf size={28} /></span><div><h3>{studentResearch[0].community}</h3><p>Current stage: {studentResearch[0].stage}</p></div></div><div className="project-progress-track"><span style={{ width: studentResearch[0].progress }} /></div></section> : <section className="panel matching-empty"><Sprout size={30} /><h2>No active research collaborations</h2><p>Accepted or active projects will appear here.</p></section>}
      </div>
    </Shell>
  );
}
