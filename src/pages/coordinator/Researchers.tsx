import { coordinatorResearchers } from "../../data/demo";
import type { CoordinatorPageProps } from "./types";

export default function Researchers({ dependencies: { Shell } }: CoordinatorPageProps) {
  return <Shell><div className="workspace-page coordinator-workspace"><div className="page-title"><div><div className="section-kicker">University workspace</div><h1>University Researchers</h1><p>Demo records affiliated with this coordinator workspace.</p></div></div><section className="coordinator-researchers-grid">{coordinatorResearchers.map((researcher) => <article className="student-concern-card" key={researcher.name}><span className="section-kicker">Demo researcher</span><h2>{researcher.name}</h2><p>{researcher.interests}</p><div className="coordinator-researcher-stats"><span><b>{researcher.proposals}</b> related proposals</span><span><b>{researcher.collaborations}</b> active collaboration</span></div></article>)}</section></div></Shell>;
}
