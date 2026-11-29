import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, ChevronRight, CloudRain, Droplets, Leaf, MessageSquarePlus, Sprout, Sun, UsersRound } from "lucide-react";
import { getGreeting } from "../../utils/greeting";
import type { BarangayPageProps } from "./types";

export default function BarangayOverview({ dependencies }: BarangayPageProps) {
  const { Shell, WorkspaceUtilities, Button, Modal, SubmissionStatusSelect, DashboardFilter, getStored, getDisplayName } = dependencies;
  const [concerns, setConcerns] = useState(getStored);
  const [showForm, setShowForm] = useState(false);
  const [toast, setToast] = useState("");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Flooding");
  const pending = concerns.filter((concern) => ["Under Review", "Submitted"].includes(concern.status)).length;
  const reviewed = concerns.filter((concern) => ["Matching", "In Research"].includes(concern.status)).length;
  const statusCounts = [["Reviewed", reviewed, "reviewed"], ["In review", pending, "review"], ["Draft", 0, "draft"]] as const;
  const save = () => {
    if (!title.trim()) return;
    const next = [{ id: `concern-${Date.now()}`, title, category, location: "Demo location", status: "Submitted", date: "Just now" }, ...concerns];
    localStorage.setItem("resilia-concerns", JSON.stringify(next));
    setConcerns(next);
    setTitle("");
    setShowForm(false);
    setToast("Concern saved locally");
    setTimeout(() => setToast(""), 2200);
  };
  return (
    <Shell>
      <div className="barangay-dashboard">
        <div className="workspace-utility-row"><WorkspaceUtilities /></div>
        <header className="barangay-welcome">
          <div><div className="section-kicker">Barangay workspace</div><h1>{getGreeting(getDisplayName())} <Sun size={28} aria-hidden="true" /></h1><p>Here&apos;s what&apos;s happening in your barangay workspace.</p></div>
          <Button onClick={() => setShowForm(true)}>Share a concern</Button>
        </header>
        <div className="barangay-summary-grid">
          <section className="dashboard-card summary-card"><div className="dashboard-card-heading"><h2>Total Concerns</h2><ChevronRight size={18} strokeWidth={1.9} /></div><strong>{concerns.length}</strong><p>Community submissions</p><div className="segment-meter" aria-label={`${concerns.length} total concerns`}>{Array.from({ length: 12 }, (_, index) => <i key={index} className={index < Math.min(concerns.length, 12) ? "filled" : ""} />)}</div></section>
          <section className="dashboard-card summary-card"><div className="dashboard-card-heading"><h2>Pending Reviews</h2><ChevronRight size={18} strokeWidth={1.9} /></div><strong>{pending}</strong><p>Awaiting review</p><div className="segment-meter orange" aria-label={`${pending} pending reviews`}>{Array.from({ length: 12 }, (_, index) => <i key={index} className={index < Math.min(pending, 12) ? "filled" : ""} />)}</div></section>
          <section className="dashboard-card project-highlight"><div><h2>Active Research Projects</h2><strong>1</strong><p>RiverWatch</p></div><Sprout size={74} strokeWidth={1.2} aria-hidden="true" /></section>
        </div>
        <div className="barangay-middle-grid">
          <section className="dashboard-card concerns-card"><div className="dashboard-card-heading"><h2>Community Concerns</h2><DashboardFilter label="This month" /></div>{concerns.slice(0, 3).map((concern, index) => <Link className="dashboard-concern-row" to="/app/submissions" key={concern.title}><span className={`concern-icon concern-icon-${index}`}>{index === 0 ? <Droplets size={24} /> : index === 1 ? <CloudRain size={24} /> : <Sprout size={24} />}</span><span className="dashboard-concern-copy"><b>{concern.title}</b><small>{concern.location} · {concern.category}</small></span><ChevronRight size={18} strokeWidth={1.9} /></Link>)}</section>
          <section className="dashboard-card matches-card"><div className="dashboard-card-heading"><h2>Research Matches</h2></div><div className="match-empty"><div className="match-donut"><span>—<small>No match data</small></span></div><p>Matching previews will appear when a concern is reviewed.</p></div></section>
          <section className="dashboard-card status-card"><div className="dashboard-card-heading"><h2>Submissions Status</h2><DashboardFilter label="Current records" /></div><div className="status-chart" aria-label="Submission status summary"><div className="status-bar">{statusCounts.map(([label, count, tone]) => <i className={tone} style={{ flex: Math.max(count, 0.25) }} key={label} />)}</div><div className="status-legend">{statusCounts.map(([label, count, tone]) => <span key={label}><i className={tone} /> {label} <b>{count}</b></span>)}</div></div></section>
        </div>
        <div className="barangay-bottom-grid">
          <section className="dashboard-card project-progress-card"><div className="dashboard-card-heading"><h2>Project Progress</h2><b className="project-percent">68%</b></div><div className="project-name"><span><Leaf size={28} /></span><div><h3>RiverWatch</h3><p>Community flood mapping and early warning research.</p></div></div><div className="project-progress-track"><span /></div><div className="project-milestones"><span><Check size={15} /> Field interviews completed</span><span><Check size={15} /> Mapping sprint completed</span><span><i /> Pilot feedback in progress</span></div></section>
          <section className="dashboard-card activity-card"><div className="dashboard-card-heading"><h2>Recent Activity</h2><Link to="/app/submissions">View all <ChevronRight size={16} strokeWidth={1.9} /></Link></div><div className="activity-row"><UsersRound size={22} /><div><b>Research match found</b><span>Review related research for seasonal flooding</span></div><small>2h ago</small></div><div className="activity-row"><MessageSquarePlus size={22} /><div><b>New concern submitted</b><span>Water access during dry months</span></div><small>5h ago</small></div><div className="activity-row"><Sprout size={22} /><div><b>Project updated</b><span>RiverWatch progress increased to 68%</span></div><small>1d ago</small></div></section>
        </div>
      </div>
      {showForm && <Modal dirty={Boolean(title.trim())} onClose={() => setShowForm(false)} title="New community concern"><span className="section-kicker">New community concern</span><h2>What&apos;s happening locally?</h2><p className="muted">This saves only to your browser for the demo.</p><label>Concern title<input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="e.g. Flooding near the elementary school" autoFocus /></label><label>Climate category<SubmissionStatusSelect value={category} onChange={setCategory} options={["Flooding", "Drought", "Water shortages", "Agriculture"]} ariaLabel="Select climate category" /></label><label className="consent"><input type="checkbox" /> I confirm this is a community-provided concern.</label><Button onClick={save}>Save concern</Button></Modal>}
      {toast && <div className="toast"><Check size={17} />{toast}</div>}
    </Shell>
  );
}
