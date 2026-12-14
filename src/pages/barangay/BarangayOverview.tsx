import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, ChevronRight, CloudRain, Droplets, Leaf, MessageSquarePlus, Sprout, UsersRound } from "lucide-react";
import { useGreeting } from "../../utils/greeting";
import { getActiveDemoUser, saveConcerns } from "../../services/demoStore";
import { addWorkflowNotification } from "../../services/notificationStore";
import { getCollaborationProgress } from "../../services/collaborationStore";
import { formatConcernDate, getConcernDate } from "../../utils/concernDate";
import ResearchMatchesSummary from "../../components/matching/ResearchMatchesSummary";
import SuccessModal, { type SuccessModalData } from "../../components/ui/SuccessModal";
import type { BarangayPageProps } from "./types";
import { pendingConcernStatuses } from "../../utils/statuses";
import { climateCategories } from "../../utils/climateCategories";
import type { ClimateCategory } from "../../types/domain";

const dateRanges = ["This month", "Last month", "Last 3 months", "All time"] as const;
const recordRanges = ["Current records", "All records", "This month", "Last 3 months"] as const;

function isInDateRange(value: string, range: string, now = new Date()) {
  if (range === "All time" || range === "Current records") return true;
  const start = new Date(now.getFullYear(), now.getMonth() + (range === "Last month" ? -1 : range === "Last 3 months" ? -2 : 0), 1);
  const end = new Date(now.getFullYear(), now.getMonth() + (range === "Last month" ? 0 : 1), 1);
  const date = getConcernDate(value);
  return Boolean(date && date >= start && date < end);
}

export default function BarangayOverview({ dependencies }: BarangayPageProps) {
  const { Shell, WorkspaceUtilities, Button, Modal, SubmissionStatusSelect, DashboardFilter, getStored, getDisplayName, getCollaborations } = dependencies;
  const greeting = useGreeting(getDisplayName());
  const activeUser = getActiveDemoUser();
  const [concerns, setConcerns] = useState(() => getStored().filter((concern) => !concern.submittedBy || concern.submittedBy === activeUser?.id));
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<ClimateCategory>("Flooding");
  const [description, setDescription] = useState("");
  const [affectedLocation, setAffectedLocation] = useState("");
  const [consent, setConsent] = useState(false);
  const [formError, setFormError] = useState("");
  const [success, setSuccess] = useState<SuccessModalData | null>(null);
  const [concernRange, setConcernRange] = useState<string>("This month");
  const [recordRange, setRecordRange] = useState<string>("Current records");
  const currentRecords = concerns.filter((concern) => recordRange === "All records" || concern.status !== "Rejected");
  const activeProjects = getCollaborations().filter((collaboration) => collaboration.status === "Active" && concerns.some((concern) => concern.id === collaboration.concernId));
  const visibleRecords = currentRecords.filter((concern) => isInDateRange(concern.date, recordRange));
  const displayedConcerns = concerns.filter((concern) => isInDateRange(concern.date, concernRange));
  const project = activeProjects[0] ? { title: activeProjects[0].title, focus: activeProjects[0].expectedDeliverables, progress: `${getCollaborationProgress(activeProjects[0])}%` } : undefined;
  const projectProgress = activeProjects[0] ? getCollaborationProgress(activeProjects[0]) : 0;
  const statusCounts = ["Verified", "Under Review", "Clarification Requested", "Rejected", "Draft"].map((status) => [
    status,
    visibleRecords.filter((concern) => concern.reviewDecision === status || (status === "Verified" && !concern.reviewDecision && ["Matching", "In Research", "Completed"].includes(concern.status)) || (status === "Under Review" && !concern.reviewDecision && ["Under Review", "Submitted"].includes(concern.status)) || (status === "Draft" && concern.status === "Draft")).length,
    status === "Verified" ? "reviewed" : status === "Rejected" ? "rejected" : status === "Draft" ? "draft" : "review",
  ] as const);
  const pending = concerns.filter((concern) => pendingConcernStatuses.includes(concern.status)).length;
  const save = () => {
    const representative = getActiveDemoUser();
    const errors = [
      !title.trim() ? "Enter a concern title." : "",
      !description.trim() ? "Describe the community concern." : "",
      !affectedLocation.trim() ? "Enter the affected area or location." : "",
      !category ? "Select a climate category." : "",
      !consent ? "Confirm that this is a community-provided concern." : "",
      !representative ? "An active Barangay Representative account is required." : "",
    ].filter(Boolean);
    if (errors.length) {
      setFormError(errors.join(" "));
      return;
    }
    if (!representative) return;
    const submittedAt = new Date().toISOString();
    const next = [{ id: `concern-${Date.now()}`, title: title.trim(), description: description.trim(), category, location: affectedLocation.trim(), registeredLocation: representative.location, affectedLocation: affectedLocation.trim(), status: "Submitted" as const, date: submittedAt, submittedBy: representative.id, consentGiven: true }, ...concerns];
    try {
      saveConcerns(next);
    } catch {
      setFormError("The concern could not be saved. Please try again.");
      return;
    }
    addWorkflowNotification({ id: `concern-submitted-${next[0].id}`, recipientId: "admin-ren-lenon", text: `${representative.name} submitted a community concern for review.`, meta: formatConcernDate(submittedAt), to: "/app/admin/submissions" });
    setConcerns(next); setTitle(""); setDescription(""); setAffectedLocation(""); setConsent(false); setShowForm(false);
    setSuccess({ title: "Concern submitted", message: "Your community concern was saved for administrator review.", recordTitle: next[0].title, status: next[0].status, nextStep: "The Platform Administrator will review your concern before it becomes available for researcher matching.", viewRecord: { label: "View submission", to: "/app/submissions?status=Submitted" } });
  };
  return <Shell>
    <div className="barangay-dashboard">
      <div className="workspace-utility-row"><WorkspaceUtilities /></div>
      <header className="barangay-welcome"><div><div className="section-kicker">Barangay workspace</div><h1>{greeting}</h1><p>Here&apos;s what&apos;s happening in your barangay workspace.</p></div><Button onClick={() => setShowForm(true)}>Share a concern</Button></header>
      <div className="barangay-summary-grid">
        <Link className="dashboard-card summary-card summary-card--link" to="/app/submissions?status=All%20statuses" aria-label="View all community concerns"><div className="dashboard-card-heading"><h2>Total Concerns</h2><ChevronRight size={18} strokeWidth={1.9} /></div><strong>{concerns.length}</strong><p>Community submissions</p><div className="segment-meter" aria-label={`${concerns.length} total concerns`}>{Array.from({ length: 12 }, (_, index) => <i key={index} className={index < Math.min(concerns.length, 12) ? "filled" : ""} />)}</div></Link>
        <Link className="dashboard-card summary-card summary-card--link" to="/app/submissions?status=Submitted" aria-label="View submitted concerns awaiting administrator review"><div className="dashboard-card-heading"><h2>Pending Reviews</h2><ChevronRight size={18} strokeWidth={1.9} /></div><strong>{pending}</strong><p>Awaiting review</p><div className="segment-meter orange" aria-label={`${pending} pending reviews`}>{Array.from({ length: 12 }, (_, index) => <i key={index} className={index < Math.min(pending, 12) ? "filled" : ""} />)}</div></Link>
        <Link className="dashboard-card project-highlight project-highlight--link" to={`/app/matching${activeProjects[0] ? `?concernId=${encodeURIComponent(activeProjects[0].concernId)}` : ""}`} aria-label="View active research projects"><div><h2>Active Research Projects</h2><strong>{activeProjects.length}</strong><p>{activeProjects[0]?.title ?? "No active projects"}</p></div><Sprout size={74} strokeWidth={1.2} aria-hidden="true" /></Link>
      </div>
      <div className="barangay-middle-grid">
        <section className="dashboard-card concerns-card"><div className="dashboard-card-heading"><h2>Community Concerns</h2><DashboardFilter label="Concern date range" value={concernRange} options={dateRanges} onChange={setConcernRange} /></div>{displayedConcerns.slice(0, 3).map((concern, index) => <Link className="dashboard-concern-row" to="/app/submissions" key={concern.id}><span className={`concern-icon concern-icon-${index}`}>{index === 0 ? <Droplets size={24} /> : index === 1 ? <CloudRain size={24} /> : <Sprout size={24} />}</span><span className="dashboard-concern-copy"><b>{concern.title}</b><small>{concern.location} · {concern.category}</small></span><ChevronRight size={18} strokeWidth={1.9} /></Link>)}{!displayedConcerns.length && <div className="dashboard-empty-state">No concerns were submitted in this period.</div>}</section>
        <section className="dashboard-card matches-card"><div className="dashboard-card-heading"><h2>Research Matches</h2></div><ResearchMatchesSummary concerns={concerns} /></section>
        <section className="dashboard-card status-card"><div className="dashboard-card-heading"><h2>Submissions Status</h2><DashboardFilter label="Submission date range" value={recordRange} options={recordRanges} onChange={setRecordRange} /></div><div className="status-chart" aria-label="Submission status summary"><div className="status-bar">{statusCounts.map(([label, count, tone]) => <i className={tone} style={{ flex: Math.max(count, 0.25) }} key={label} />)}</div><div className="status-legend">{statusCounts.map(([label, count, tone]) => <span key={label}><i className={tone} /> {label} <b>{count}</b></span>)}</div></div></section>
      </div>
      <div className="barangay-bottom-grid">
        <section className="dashboard-card project-progress-card"><div className="dashboard-card-heading"><h2>Project Progress</h2><b className="project-percent">{projectProgress}%</b></div><div className="project-progress-card__project"><span className="project-name-icon"><Leaf size={20} /></span><div><h3>{project?.title ?? "RiverWatch"}</h3><p>{project?.focus ?? "Community flood mapping and early warning research."}</p></div></div><div className="project-progress-track" aria-label={`${projectProgress}% project progress`}><span style={{ width: `${projectProgress}%` }} /></div><div className="project-milestones"><span className="completed"><Check size={15} /> Field interviews completed</span><span className="completed"><Check size={15} /> Mapping sprint completed</span><span><i /> Pilot feedback in progress</span></div></section>
        <section className="dashboard-card activity-card"><div className="dashboard-card-heading"><h2>Recent Activity</h2><Link to="/app/submissions">View all <ChevronRight size={16} strokeWidth={1.9} /></Link></div><div className="activity-row"><UsersRound size={22} /><div><b>Research match found</b><span>Review related research for seasonal flooding</span></div><small>2h ago</small></div><div className="activity-row"><MessageSquarePlus size={22} /><div><b>New concern submitted</b><span>Water access during dry months</span></div><small>5h ago</small></div><div className="activity-row"><Sprout size={22} /><div><b>Project updated</b><span>RiverWatch progress increased to 68%</span></div><small>1d ago</small></div></section>
      </div>
    </div>
    {showForm && <Modal dirty={Boolean(title.trim() || affectedLocation.trim())} onClose={() => { setShowForm(false); setFormError(""); }} title="New community concern"><span className="section-kicker">New community concern</span><h2>What&apos;s happening locally?</h2><p className="muted">This saves only to your browser for the demo.</p><label>Concern title<input value={title} onChange={(event) => { setTitle(event.target.value); setFormError(""); }} placeholder="e.g. Flooding near the elementary school" autoFocus /></label><label>Description<textarea value={description} onChange={(event) => { setDescription(event.target.value); setFormError(""); }} placeholder="Describe the community climate challenge." rows={3} /></label><label>Affected area or location<input value={affectedLocation} onChange={(event) => { setAffectedLocation(event.target.value); setFormError(""); }} placeholder="e.g. Sitio Riverside, Brgy. San Isidro" /></label><p className="muted">Registered barangay: {getActiveDemoUser()?.location ?? "Unavailable"}</p><label>Climate category<SubmissionStatusSelect value={category} onChange={(value) => { setCategory(value as ClimateCategory); setFormError(""); }} options={climateCategories} ariaLabel="Select climate category" /></label><label className="consent"><input type="checkbox" checked={consent} onChange={(event) => { setConsent(event.target.checked); setFormError(""); }} /> I confirm this is a community-provided concern.</label>{formError && <p className="account-error" role="alert">{formError}</p>}<Button onClick={save}>Submit concern</Button></Modal>}
    {success && <SuccessModal data={success} onDone={() => setSuccess(null)} />}
  </Shell>;
}
