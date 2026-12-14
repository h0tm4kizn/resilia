import { Fragment, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Link,
  Navigate,
  useLocation,
  useNavigate,
} from "react-router-dom";
import {
  ArrowRight,
  Accessibility,
  Bell,
  Check,
  ClipboardList,
  ChevronLeft,
  ChevronDown,
  ChevronRight,
  ClipboardClock,
  ClipboardCheck,
  CloudRain,
  Droplets,
  FileText,
  GraduationCap,
  Handshake,
  Leaf,
  LogOut,
  Menu,
  MapPin,
  MessageSquarePlus,
  Search,
  Settings,
  ShieldCheck,
  Sprout,
  Layers,
  LayoutDashboard,
  Network,
  PanelLeftClose,
  PanelLeftOpen,
  Users,
  UserRound,
  UsersRound,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { LucideIcon } from "lucide-react";
import "../styles/main.css";
import { climateCategories } from "../utils/climateCategories";
import peopleImage from "../images/people.webp";
import footerLogo from "../images/footer.webp";
import loginLandImage from "../images/login-land.webp";
import favicon from "../images/favicon.webp";
import GradientWaves from "../components/GradientWaves";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import DashboardFilter from "../components/ui/DashboardFilter";
import Logo from "../components/ui/Logo";
import Modal from "../components/ui/Modal";
import SubmissionStatusSelect from "../components/ui/SubmissionStatusSelect";
import WorkspaceShell from "../components/workspace/Shell";
import WorkspaceSidebarContainer from "../components/workspace/WorkspaceSidebar";
import WorkspaceUtilitiesContainer from "../components/workspace/WorkspaceUtilitiesContainer";
import ExploreConcerns from "../pages/student/ExploreConcerns";
import StudentOverview from "../pages/student/StudentOverview";
import StudentProposals from "../pages/student/StudentProposals";
import StudentResearch from "../pages/student/StudentResearch";
import type { StudentPageDependencies } from "../pages/student/types";
import CoordinatorOverview from "../pages/coordinator/CoordinatorOverview";
import Collaborations from "../pages/coordinator/Collaborations";
import Researchers from "../pages/coordinator/Researchers";
import ResearchProposals from "../pages/coordinator/ResearchProposals";
import type { CoordinatorPageDependencies } from "../pages/coordinator/types";
import AdministratorOverview from "../pages/administrator/AdministratorOverview";
import ProjectManagement from "../pages/administrator/ProjectManagement";
import SubmissionManagement from "../pages/administrator/SubmissionManagement";
import UserManagement from "../pages/administrator/UserManagement";
import type { AdministratorPageDependencies } from "../pages/administrator/types";
import BarangayOverview from "../pages/barangay/BarangayOverview";
import ConcernSubmissions from "../pages/barangay/ConcernSubmissions";
import BarangayMatchingPreview from "../pages/barangay/MatchingPreview";
import type { BarangayPageDependencies } from "../pages/barangay/types";
import Hero from "../pages/landing/Hero";
import Marquee from "../pages/landing/Marquee";
import LandingPage from "../pages/landing/LandingPage";
import LoginPage from "../pages/auth/Login";
import AccountPage from "../pages/account/AccountPage";
import PublicPage from "../pages/public/PublicPage";
import { publicPages } from "../pages/public/publicContent";
import ScrollToTop from "../pages/landing/ScrollToTop";
import useLandingLifecycle from "../pages/landing/useLandingLifecycle";
import {
  coordinatorResearchers,
  matchingConnections,
  roles,
  seedConcerns,
  studentProposals,
  studentResearch,
  submissionStatuses,
} from "../data/demo";
import { getPageTitle } from "../utils/pageMetadata";
import { useGreeting } from "../utils/greeting";
import {
  demoUser,
  getActiveDemoUser,
  getActiveDemoRole,
  getDisplayInitials,
  getDisplayName,
  getStored,
  getStoredProposals,
  logoutDemo,
  readDemoSession,
  rememberDemoRoute,
  startDemoSession,
} from "../services/demoStore";
import { getCollaborations } from "../services/collaborationStore";
import type { ClimateCategory, Role, SubmissionStatus } from "../types/domain";
import type { CoordinatorResearcher } from "../components/workspace/types";


function WorkspaceUtilities() {
  const nav = useNavigate();
  const role = getActiveDemoUser()?.role || demoUser.role;
  return <WorkspaceUtilitiesContainer role={role} initials={getDisplayInitials()} concerns={getStored()} proposals={getStoredProposals()} coordinatorResearchers={coordinatorResearchers as CoordinatorResearcher[]} onNavigate={nav} />;
}

function Shell({ children }: { children: React.ReactNode }) {
  const loc = useLocation();
  const nav = useNavigate();
  const role = getActiveDemoUser()?.role || demoUser.role;
  return <WorkspaceShell renderSidebar={(mobileOpen, onMobileClose) => <WorkspaceSidebarContainer mobileOpen={mobileOpen} onMobileClose={onMobileClose} pathname={loc.pathname} role={role} displayName={getDisplayName()} initials={getDisplayInitials()} onAccount={() => nav("/app/account")} onLogout={() => logoutDemo(nav)} />} utilities={<WorkspaceUtilities />}>{children}</WorkspaceShell>;
}
function SelectField({
  children,
  className = "",
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <span className={`select-field ${className}`.trim()}>
      <select {...props}>{children}</select>
      <ChevronDown size={16} strokeWidth={1.9} aria-hidden="true" />
    </span>
  );
}
function Dashboard() {
  const role = getActiveDemoUser()?.role || demoUser.role;
  const greeting = useGreeting(getDisplayName());
  const [concerns, setConcerns] = useState(getStored);
  const [showForm, setShowForm] = useState(false);
  const [toast, setToast] = useState("");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<ClimateCategory>("Flooding");
  const isBarangay = role.startsWith("Barangay");
  if (isBarangay) return <BarangayOverview dependencies={getBarangayPageDependencies()} />;
  if (role.startsWith("Student")) return <StudentOverview dependencies={getStudentPageDependencies()} />;
  if (role.startsWith("University")) return <CoordinatorOverview dependencies={getCoordinatorPageDependencies()} />;
  if (role.startsWith("Platform")) return <AdministratorOverview dependencies={getAdministratorPageDependencies()} />;
  const save = () => {
    if (!title.trim()) return;
    const next = [
      {
        id: `concern-${Date.now()}`,
        title,
        category,
        location: "Demo location",
        status: "Submitted" as const,
        date: new Date().toISOString(),
      },
      ...concerns,
    ];
    localStorage.setItem("resilia-concerns", JSON.stringify(next));
    setConcerns(next);
    setTitle("");
    setShowForm(false);
    setToast("Concern saved locally");
    setTimeout(() => setToast(""), 2200);
  };
  const stats = isBarangay
    ? [
        ["3", "Total concerns"],
        ["1", "Pending review"],
        ["2", "Matching previews"],
        ["1", "Active project"],
      ]
    : role.startsWith("Student")
      ? [
          ["8", "Recommended concerns"],
          ["2", "Active projects"],
          ["3", "Open proposals"],
          ["4", "Invitations"],
        ]
      : [
          ["12", "University projects"],
          ["18", "Researchers"],
          ["3", "Pending proposals"],
          ["6", "Active milestones"],
        ];
  return (
    <Shell>
      <div className="page-title">
        <div>
          <div className="section-kicker">
            {isBarangay ? "Barangay workspace" : "Research workspace"}
          </div>
          <h1>{greeting}</h1>
<p>Here’s a clear view of what’s moving forward today.</p>
        </div>
        <div className="workspace-heading-actions">
          <WorkspaceUtilities />
          {isBarangay && (
            <Button onClick={() => setShowForm(true)}>Share a concern</Button>
          )}
        </div>
      </div>
      <div className="stat-grid">
        {stats.map(([n, l]) => (
          <div className="stat-card" key={l}>
            <span>{n}</span>
            <p>{l}</p>
<small>· Demo data</small>
          </div>
        ))}
      </div>
      <div className="dashboard-grid">
        <section className="panel concern-panel">
          <div className="panel-head">
            <div>
              <span className="section-kicker">
                {isBarangay ? "Your recent activity" : "Recommended for you"}
              </span>
              <h2>
                {isBarangay
                  ? "Community concerns"
                  : "Climate questions worth exploring"}
              </h2>
            </div>
            <Link
              to={isBarangay ? "/app/submissions" : "/app/explore"}
              className="text-link"
            >
              View all <ChevronRight size={16} />
            </Link>
          </div>
          {concerns.map((c) => (
            <div className="concern-row" key={c.title}>
              <div className="mini-icon">
                <CloudRain size={17} />
              </div>
              <div className="concern-copy">
                <b>{c.title}</b>
                <span>
{c.location} · {c.category}
                </span>
              </div>
              <Badge>{c.status}</Badge>
              <ChevronRight size={17} />
            </div>
          ))}
        </section>
        <section className="panel progress-panel">
          <div className="panel-head">
            <div>
              <span className="section-kicker">One active project</span>
              <h2>RiverWatch</h2>
            </div>
            <span className="progress-value">68%</span>
          </div>
          <p>Community-based flood mapping and early warning research.</p>
          <div className="progress-bar">
            <span style={{ width: "68%" }} />
          </div>
          <div className="milestones">
            <span>
              <i className="done" />
              Field interviews
            </span>
            <span>
              <i className="done" />
              Mapping sprint
            </span>
            <span>
              <i />
              Pilot feedback
            </span>
          </div>
          <Link to="/app/workspace" className="panel-link">
            Open project workspace <ChevronRight size={16} strokeWidth={1.9} />
          </Link>
        </section>
      </div>
      {showForm && (
        <Modal
          dirty={Boolean(title.trim())}
          onClose={() => setShowForm(false)}
          title="New community concern"
        >
            <span className="section-kicker">New community concern</span>
<h2>What’s happening locally?</h2>
            <p className="muted">
              This saves only to your browser for the demo.
            </p>
            <label>
              Concern title
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Flooding near the elementary school"
                autoFocus
              />
            </label>
            <label>
              Climate category
              <SubmissionStatusSelect
                value={category}
                onChange={(value) => setCategory(value as ClimateCategory)}
                options={climateCategories}
                ariaLabel="Select climate category"
              />
            </label>
            <label className="consent">
              <input type="checkbox" /> I confirm this is a community-provided
              concern.
            </label>
            <Button onClick={save}>Save concern</Button>
        </Modal>
      )}
      {toast && (
        <div className="toast">
          <Check size={17} />
          {toast}
        </div>
      )}
    </Shell>
  );
}
function getStudentPageDependencies(): StudentPageDependencies {
  return {
    Shell,
    WorkspaceUtilities,
    Button,
    Badge,
    Modal,
    SubmissionStatusSelect,
    getStored,
    getStoredProposals,
    getCollaborations,
    getDisplayName,
  };
}
function getCoordinatorPageDependencies(): CoordinatorPageDependencies {
  return {
    Shell,
    WorkspaceUtilities,
    Badge,
    Button,
    Modal,
    SubmissionStatusSelect,
    getStoredProposals,
    getCollaborations,
    getDisplayName,
  };
}
function getAdministratorPageDependencies(): AdministratorPageDependencies {
  return {
    Shell,
    WorkspaceUtilities,
    Button,
    Badge,
    Modal,
    SubmissionStatusSelect,
    getStored,
    getStoredProposals,
    getDisplayName,
    getCollaborations,
  };
}
function getBarangayPageDependencies(): BarangayPageDependencies {
  return {
    Shell,
    WorkspaceUtilities,
    Button,
    Badge,
    Modal,
    SubmissionStatusSelect,
    DashboardFilter,
    getStored,
    getDisplayName,
    getCollaborations,
  };
}
function App() {
  const { pathname: path } = useLocation();
  const session = readDemoSession();
  const activeRole = session?.role ?? null;
  const role = activeRole || demoUser.role;
  const isBarangay = role.startsWith("Barangay");
  const isStudent = role.startsWith("Student");
  const isCoordinator = role.startsWith("University");
  const isAdmin = role.startsWith("Platform");
  useEffect(() => {
    document.title = getPageTitle(path, role);
    const description = "RESILIA connects communities and universities to explore research-driven responses to local climate challenges.";
    let descriptionTag = document.head.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!descriptionTag) {
      descriptionTag = document.createElement("meta");
      descriptionTag.name = "description";
      document.head.appendChild(descriptionTag);
    }
    descriptionTag.content = description;
    let themeTag = document.head.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (!themeTag) {
      themeTag = document.createElement("meta");
      themeTag.name = "theme-color";
      document.head.appendChild(themeTag);
    }
    themeTag.content = "#214735";
    let icon = document.head.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!icon) {
      icon = document.createElement("link");
      icon.rel = "icon";
      document.head.appendChild(icon);
    }
    icon.type = "image/webp";
    icon.href = favicon;
  }, [path, role]);
  useEffect(() => {
    if (activeRole) rememberDemoRoute(path, activeRole);
  }, [activeRole, path]);
  if ((path === "/" || path === "") && session) return <Navigate to={session.route} replace />;
  if (path === "/" || path === "") return <LandingPage />;
  if (path === "/login") return <LoginPage />;
  if (publicPages[path]) return <PublicPage path={path} />;
  if (path.startsWith("/app") && !activeRole) return <Navigate to="/login" replace />;
  if (path === "/app/account" || path === "/app/settings") return <AccountPage Shell={Shell} />;
  if (isBarangay && path.startsWith("/app/submissions")) return <ConcernSubmissions dependencies={getBarangayPageDependencies()} />;
  if (isBarangay && path.startsWith("/app/matching")) return <BarangayMatchingPreview dependencies={getBarangayPageDependencies()} />;
  if (isStudent && path.startsWith("/app/explore")) return <ExploreConcerns dependencies={getStudentPageDependencies()} />;
  if (isStudent && path.startsWith("/app/proposals")) return <StudentProposals dependencies={getStudentPageDependencies()} />;
  if (isStudent && path.startsWith("/app/research")) return <StudentResearch dependencies={getStudentPageDependencies()} />;
  if (isCoordinator && path.startsWith("/app/coordinator/proposals")) return <ResearchProposals dependencies={getCoordinatorPageDependencies()} />;
  if (isCoordinator && path.startsWith("/app/coordinator/collaborations")) return <Collaborations dependencies={getCoordinatorPageDependencies()} />;
  if (isCoordinator && path.startsWith("/app/coordinator/researchers")) return <Researchers dependencies={getCoordinatorPageDependencies()} />;
  if (isAdmin && path.startsWith("/app/admin/users")) return <UserManagement dependencies={getAdministratorPageDependencies()} />;
  if (isAdmin && path.startsWith("/app/admin/submissions")) return <SubmissionManagement dependencies={getAdministratorPageDependencies()} />;
  if (isAdmin && path.startsWith("/app/admin/projects")) return <ProjectManagement dependencies={getAdministratorPageDependencies()} />;
  if (isAdmin && path.startsWith("/app/admin/")) return <AdministratorOverview dependencies={getAdministratorPageDependencies()} />;
  return <Dashboard />;
}


export default App;









