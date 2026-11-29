import { Network } from "lucide-react";
import { studentResearch } from "../../data/demo";
import type { AdministratorPageProps } from "./types";

export default function ProjectManagement({ dependencies: { Shell } }: AdministratorPageProps) {
  return <Shell><div className="workspace-page admin-workspace"><div className="page-title"><div><div className="section-kicker">Platform administration</div><h1>Research Projects</h1><p>Monitor existing research collaborations and their current progress.</p></div></div>{studentResearch.length ? <section className="panel admin-project-card">{studentResearch.map((project) => <div className="admin-project-row" key={project.title}><div className="panel-head"><div><span className="section-kicker">Active collaboration</span><h2>{project.title}</h2></div><span className="progress-value">{project.progress}</span></div><p>{project.focus}</p><div className="coordinator-collaboration-grid"><div><span>Partner community</span><strong>{project.community}</strong></div><div><span>Current stage</span><strong>{project.stage}</strong></div></div><div className="project-progress-track"><span style={{ width: project.progress }} /></div></div>)}</section> : <section className="panel matching-empty"><Network size={30} /><h2>No research projects recorded</h2><p>Active collaborations will appear here when demo records exist.</p></section>}</div></Shell>;
}
