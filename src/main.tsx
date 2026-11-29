import { Fragment, StrictMode, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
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
  Sun,
  Users,
  UserRound,
  UsersRound,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { LucideIcon } from "lucide-react";
import "./styles/main.css";
import peopleImage from "./images/people.webp";
import footerLogo from "./images/footer.webp";
import loginLandImage from "./images/login-land.webp";
import favicon from "./images/favicon.webp";
import GradientWaves from "./components/GradientWaves";
import Badge from "./components/ui/Badge";
import Button from "./components/ui/Button";
import DashboardFilter from "./components/ui/DashboardFilter";
import Logo from "./components/ui/Logo";
import Modal from "./components/ui/Modal";
import SubmissionStatusSelect from "./components/ui/SubmissionStatusSelect";
import WorkspaceShell from "./components/workspace/Shell";
import WorkspaceSidebarContainer from "./components/workspace/WorkspaceSidebar";
import WorkspaceUtilitiesContainer from "./components/workspace/WorkspaceUtilitiesContainer";
import ExploreConcerns from "./pages/student/ExploreConcerns";
import StudentOverview from "./pages/student/StudentOverview";
import StudentProposals from "./pages/student/StudentProposals";
import StudentResearch from "./pages/student/StudentResearch";
import type { StudentPageDependencies } from "./pages/student/types";
import CoordinatorOverview from "./pages/coordinator/CoordinatorOverview";
import Collaborations from "./pages/coordinator/Collaborations";
import Researchers from "./pages/coordinator/Researchers";
import ResearchProposals from "./pages/coordinator/ResearchProposals";
import type { CoordinatorPageDependencies } from "./pages/coordinator/types";
import AdministratorOverview from "./pages/administrator/AdministratorOverview";
import ProjectManagement from "./pages/administrator/ProjectManagement";
import SubmissionManagement from "./pages/administrator/SubmissionManagement";
import UserManagement from "./pages/administrator/UserManagement";
import type { AdministratorPageDependencies } from "./pages/administrator/types";
import BarangayOverview from "./pages/barangay/BarangayOverview";
import ConcernSubmissions from "./pages/barangay/ConcernSubmissions";
import BarangayMatchingPreview from "./pages/barangay/MatchingPreview";
import type { BarangayPageDependencies } from "./pages/barangay/types";
import Hero from "./pages/landing/Hero";
import Marquee from "./pages/landing/Marquee";
import ScrollToTop from "./pages/landing/ScrollToTop";
import useLandingLifecycle from "./pages/landing/useLandingLifecycle";
import {
  coordinatorResearchers,
  matchingConnections,
  roles,
  seedConcerns,
  studentProposals,
  studentResearch,
  submissionStatuses,
} from "./data/demo";
import { getGreeting as formatGreeting } from "./utils/greeting";
import { getPageTitle } from "./utils/pageMetadata";
import { isRole } from "./utils/roles";
import type {
  AdminUser,
  Concern,
  DemoSession,
  Proposal,
  Role,
  SubmissionStatus,
} from "./types/domain";
import type { CoordinatorResearcher } from "./components/workspace/types";
function readDemoSession(): DemoSession | null {
  const rawSession = localStorage.getItem("resilia-demo-session");
  if (rawSession !== null) {
    try {
      const session = JSON.parse(rawSession) as { active?: boolean; role?: string; route?: string } | null;
      const sessionRole = session?.role ?? null;
      if (session?.active && isRole(sessionRole)) {
        return { active: true, role: sessionRole, route: session.route?.startsWith("/app") ? session.route : "/app" };
      }
    } catch {
      // Fall through to the legacy role key below.
    }
    localStorage.removeItem("resilia-demo-session");
    return null;
  }
  const storedRole = localStorage.getItem("resilia-role");
  return isRole(storedRole) ? { active: true, role: storedRole, route: "/app" } : null;
}
function getActiveDemoRole(): Role | null {
  return readDemoSession()?.role ?? null;
}
function startDemoSession(role: Role) {
  localStorage.setItem("resilia-role", role);
  localStorage.setItem("resilia-demo-session", JSON.stringify({ active: true, role, route: "/app" } satisfies DemoSession));
}
function rememberDemoRoute(path: string, role: Role) {
  if (!path.startsWith("/app")) return;
  localStorage.setItem("resilia-demo-session", JSON.stringify({ active: true, role, route: path } satisfies DemoSession));
}
const demoUser = {
  displayName: "Ren Lenon",
  initials: "R",
  role: "Barangay Representative" as Role,
};

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      onViewportEnter={() => {
        if (className === "about-grid") typeAboutPhrase(Boolean(reduce));
        if (
          className === "step" &&
          !document.querySelector(".process[data-copy-synced]")
        ) {
          syncProcessCopy();
          document
            .querySelector(".process")
            ?.setAttribute("data-copy-synced", "true");
        }
      }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.7, ease: "easeOut", delay: reduce ? 0 : delay }}
    >
      {children}
    </motion.div>
  );
}
function typeAboutPhrase(reduced: boolean) {
  const phrase = "real question.";
  const element = document.querySelector<HTMLElement>(".about h2 em");
  if (!element || element.dataset.typed) return;
  element.dataset.typed = "true";
  element.classList.add("typing");
  if (reduced) {
    element.textContent = phrase;
    element.classList.add("typed-complete");
    return;
  }
  element.textContent = "";
  let index = 0;
  const timer = window.setInterval(() => {
    index += 1;
    element.textContent = phrase.slice(0, index);
    if (index === phrase.length) {
      window.clearInterval(timer);
      element.classList.add("typed-complete");
    }
  }, 55);
}
function syncProcessCopy() {
  const process = document.querySelector<HTMLElement>(".process");
  const steps = process?.querySelector<HTMLElement>(".steps");
  if (!process || !steps || process.dataset.journeyReady) return;
  process.dataset.journeyReady = "true";
  const heading = process.querySelector(".section-heading");
  if (heading && !process.querySelector(".people-illustration"))
    heading.insertAdjacentHTML(
      "afterend",
      `<div class="people-illustration"><img src="${peopleImage}" alt="Three people collaborating on community research" /></div>`,
    );
  steps.insertAdjacentHTML(
    "afterbegin",
    `<svg class="journey-line" viewBox="0 0 1000 160" preserveAspectRatio="none" aria-hidden="true"><path class="journey-line-desktop" pathLength="1" d="M45 75 C180 15 300 135 430 78 S700 18 955 78" /><path class="journey-line-mobile" pathLength="1" d="M500 20 C300 45 700 60 500 78 C300 96 700 115 500 140" /></svg>`,
  );
  const copy = [
    ["Share a concern", "Communities document a local climate challenge."],
    ["Review together", "Authorized reviewers verify submissions and consent."],
    [
      "Find relevant people",
      "Discover researchers whose expertise relates to the concern.",
    ],
    [
      "Build the work",
      "Universities collaborate on research and monitor progress.",
    ],
  ];
  const icons = [MessageSquarePlus, ClipboardCheck, UsersRound, Sprout];
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  steps.querySelectorAll<HTMLElement>(".step").forEach((step, index) => {
    const [title, description] = copy[index] || [];
    step.innerHTML = `<span class="journey-number">0${index + 1}</span><span class="journey-spark" aria-hidden="true"><span class="journey-icon-slot"></span></span><h3>${title}</h3><p>${description}</p>`;
    const slot = step.querySelector(".journey-icon-slot");
    const Icon = icons[index];
    if (slot && Icon)
      createRoot(slot).render(
        <motion.div
          initial={{ opacity: 0, scale: reduced ? 1 : 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: reduced ? 0 : index * 0.08 }}
        >
          <Icon size={36} strokeWidth={1.75} />
        </motion.div>,
      );
  });
}
function ChallengeShowcase() {
  const reduce = useReducedMotion();
  const [selected, setSelected] = useState(0);
  const items = [
    {
      title: "Flooding",
      description: "When rain turns familiar routes into barriers.",
      icon: CloudRain,
      colors: ["#6D9B8B", "#B8D9CE", "#F5F8ED"],
    },
    {
      title: "Drought",
      description: "When farms need new ways to hold on to water.",
      icon: Sprout,
      colors: ["#C88B43", "#F0C77E", "#FFF1D4"],
    },
    {
      title: "Water shortages",
      description: "When every drop carries a bigger decision.",
      icon: Droplets,
      colors: ["#719E8D", "#A5C957", "#E8F0D5"],
    },
    {
      title: "Agriculture",
      description: "When changing seasons reshape the harvest.",
      icon: Leaf,
      colors: ["#A56F46", "#EFB08F", "#FBE8D4"],
    },
  ];
  const active = items[selected];
  const Icon = active.icon;
  return (
    <div className="challenge-showcase">
      <div
        className="challenge-feature"
        style={{ backgroundColor: active.colors[0] }}
      >
        <GradientWaves
          horizonColor={active.colors[0]}
          waveColor={active.colors[1]}
          crestColor={active.colors[2]}
          style={{}}
        />
        <div className="challenge-feature-copy">
          <span className="challenge-index">0{selected + 1} / 04</span>
          <AnimatePresence mode="wait">
            <motion.div
              key={active.title}
              initial={{ opacity: 0, y: reduce ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduce ? 0 : -10 }}
              transition={{ duration: 0.35 }}
            >
              <Icon
                className="challenge-feature-icon"
                size={40}
                strokeWidth={1.7}
              />
              <h3>{active.title}</h3>
              <p>{active.description}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <div
        className="challenge-selector"
        role="tablist"
        aria-label="Climate challenge categories"
      >
        {items.map((item, index) => (
          <button
            key={item.title}
            className={selected === index ? "active" : ""}
            role="tab"
            aria-selected={selected === index}
            onClick={() => setSelected(index)}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight")
                setSelected((index + 1) % items.length);
              if (event.key === "ArrowLeft")
                setSelected((index + items.length - 1) % items.length);
            }}
          >
            <span>0{index + 1}</span>
            <b>{item.title}</b>
            <ChevronRight size={17} />
          </button>
        ))}
      </div>
    </div>
  );
}
function syncClosingSections() {
  const cta = document.querySelector<HTMLElement>(".final-cta");
  if (cta && !cta.dataset.wavesReady) {
    cta.dataset.wavesReady = "true";
    const mount = document.createElement("div");
    mount.className = "cta-waves-mount";
    cta.prepend(mount);
    const heading = cta.querySelector("h2");
    if (heading && !cta.querySelector(".cta-eyebrow"))
      heading.insertAdjacentHTML(
        "beforebegin",
        '<div class="cta-eyebrow">GROWING IDEAS TOGETHER</div>',
      );
    createRoot(mount).render(
      <GradientWaves
        horizonColor="#142E25"
        waveColor="#547F52"
        crestColor="#B9D78D"
        backgroundColor="#244735"
        lightMode={false}
        speed={0.18}
        amplitude={2.5}
        waveScale={0.6}
        relief={1}
        brightness={1}
        opacity={1}
        quality="medium"
        mouseInteraction={false}
        swellOnClick={false}
        dpr={1.5}
        style={{}}
      />,
    );
  }
  const footer = document.querySelector("footer");
  if (footer && !footer.dataset.footerReady) {
    footer.dataset.footerReady = "true";
    const logo = footer.querySelector(".logo")?.cloneNode(true);
    footer.innerHTML = `<div class="footer-grid"><div class="footer-brand"></div><div><h3>Explore</h3><a href="#about">About RESILIA</a><a href="#how-it-works">How It Works</a><a href="#challenges">Climate Challenges</a><a href="#features">Features</a></div><div><h3>For Communities</h3><span>Share a Concern</span><span>Community Participation</span><span>Accessibility</span></div><div><h3>For Universities</h3><span>Research Collaboration</span><span>Researcher Matching</span><span>Project Monitoring</span></div></div><div class="footer-disclaimer">RESILIA is an academic frontend prototype developed for COMP 023 — Social and Professional Issues in Computing at the Polytechnic University of the Philippines.</div><div class="footer-bottom"><span>© 2026 RESILIA. Academic project.</span><span>Designed for learning and research.</span></div>`;
    const brand = footer.querySelector(".footer-brand");
    if (brand && logo) brand.append(logo);
    if (brand)
      brand.insertAdjacentHTML(
        "beforeend",
        "<p>Connecting community challenges with academic knowledge for climate resilience.</p>",
      );
  }
}
function syncFooterWaves() {
  const footer = document.querySelector<HTMLElement>("footer");
  if (!footer || footer.dataset.footerWavesReady) return;
  footer.dataset.footerWavesReady = "true";
  const mount = document.createElement("div");
  mount.className = "footer-waves-mount";
  footer.prepend(mount);
  createRoot(mount).render(
    <GradientWaves
      horizonColor="#244735"
      waveColor="#6B8E3E"
      crestColor="#A7C957"
      backgroundColor="transparent"
      lightMode={false}
      speed={0.1}
      amplitude={2.2}
      waveScale={0.6}
      relief={0.8}
      brightness={0.9}
      opacity={0.7}
      quality="medium"
      mouseInteraction={false}
      swellOnClick={false}
      dpr={1.5}
      style={{}}
    />,
  );
}
function syncClosingComposition() {
  const cta = document.querySelector<HTMLElement>(".final-cta");
  const footer = document.querySelector<HTMLElement>("footer");
  if (!cta || !footer || document.querySelector(".closing-composition")) return;
  const heading = cta.querySelector("h2");
  if (heading && !cta.querySelector(".cta-eyebrow"))
    heading.insertAdjacentHTML(
      "beforebegin",
      '<div class="cta-eyebrow">GROWING IDEAS TOGETHER</div>',
    );
  const logo = footer.querySelector(".logo")?.cloneNode(true);
  footer.innerHTML = `<div class="footer-grid"><div class="footer-brand"></div><div><h3>Explore</h3><a href="#about">About RESILIA</a><a href="#how-it-works">How It Works</a><a href="#challenges">Climate Challenges</a><a href="#features">Features</a></div><div><h3>For Communities</h3><span>Share a Concern</span><span>Community Participation</span><span>Accessibility</span></div><div><h3>For Universities</h3><span>Research Collaboration</span><span>Researcher Matching</span><span>Project Monitoring</span></div></div><div class="footer-disclaimer">RESILIA is an academic frontend prototype developed for COMP 023 — Social and Professional Issues in Computing at the Polytechnic University of the Philippines.</div><div class="footer-bottom"><span>© 2026 RESILIA. Academic project.</span><span>Designed for learning and research.</span></div>`;
  const brand = footer.querySelector(".footer-brand");
  if (brand && logo) brand.append(logo);
  if (brand)
    brand.insertAdjacentHTML(
      "beforeend",
      "<p>Connecting community challenges with academic knowledge for climate resilience.</p>",
    );
  const shared = document.createElement("div");
  shared.className = "closing-composition";
  cta.parentNode?.insertBefore(shared, cta);
  shared.append(cta, footer);
  const mount = document.createElement("div");
  mount.className = "closing-waves-mount";
  shared.prepend(mount);
  createRoot(mount).render(
    <GradientWaves
      horizonColor="#142E25"
      waveColor="#547F52"
      crestColor="#B9D78D"
      backgroundColor="transparent"
      lightMode={false}
      speed={0.14}
      amplitude={2.5}
      waveScale={0.6}
      relief={1}
      brightness={1}
      opacity={1}
      quality="medium"
      mouseInteraction={false}
      swellOnClick={false}
      dpr={1.5}
      style={{}}
    />,
  );
}
function PublicNav() {
  const [open, setOpen] = useState(false);
  const nav = ["About", "How it works", "Challenges", "Features"];
  return (
    <header className="public-nav">
      <Logo />
      <nav className={open ? "open" : ""}>
        {nav.map((x) => (
          <a href={`#${x.toLowerCase().replaceAll(" ", "-")}`} key={x}>
            {x}
          </a>
        ))}
        <Link to="/login">Login</Link>
        <Link className="nav-cta" to="/login">
          Get started <ArrowRight size={15} />
        </Link>
      </nav>
      <button className="menu-btn" onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
function refreshLandingComposition() {
  const challengeGrid = document.querySelector<HTMLElement>(
    ".challenges .challenge-grid",
  );
  if (challengeGrid && !challengeGrid.dataset.editorialReady) {
    challengeGrid.dataset.editorialReady = "true";
    challengeGrid.dataset.editorialFinalReady = "true";
    createRoot(challengeGrid).render(<ChallengeEditorialFixed />);
  }

  const challengeHeading = document.querySelector<HTMLElement>(
    ".challenges .section-heading h2",
  );
  if (challengeHeading && !challengeHeading.dataset.twoLine) {
    challengeHeading.dataset.twoLine = "true";
    challengeHeading.innerHTML =
      "<span>Big questions grow</span><span>from <em>small places.</em></span>";
  }

  const eyebrow = document.querySelector<HTMLElement>(".hero .eyebrow");
  if (eyebrow)
    eyebrow.innerHTML =
      '<span class="eyebrow-dot"></span> A space for shared climate action';
}
function Landing() {
  useLandingLifecycle({
    initialize: () => { syncClosingComposition(); refreshLandingComposition(); },
    mountChallenge: mountChallengeEditorial,
    normalizeChallengeRows,
    observeChallengeRows,
    mountChallengeFinal: mountChallengeEditorialFinal,
    updateFooterLogo,
    updateHeroEyebrow,
  });
  return (
    <div className="landing">
      <ScrollToTop />
      <PublicNav />
      <main>
        <Hero />
        <Marquee />
        <section className="about section" id="about">
          <Reveal className="section-kicker">01 / the why</Reveal>
          <Reveal className="about-grid">
            <div>
              <h2>
                Good research starts with a <em>real question.</em>
              </h2>
            </div>
            <div>
              <p className="lead">
                RESILIA brings community challenges closer to academic
                expertise—so ideas can be grounded, collaborative, and useful.
              </p>
              <p>
                From a flooded street in Marikina to a dry rice field in Nueva
                Ecija, local knowledge can shape the questions that research
                explores.
              </p>
              <a className="text-link" href="#how-it-works">
                Read the approach <ChevronRight size={17} />
              </a>
            </div>
          </Reveal>
        </section>
        <section className="process section" id="how-it-works">
          <Reveal className="section-kicker">02 / how it works</Reveal>
          <Reveal className="section-heading">
            <h2>
              From concern to <em>possibility.</em>
            </h2>
            <p>
              One clear path for communities, students, faculty, and
              coordinators to find one another.
            </p>
          </Reveal>
          <div className="steps">
            {[
              ["01", "Share a concern", "Make a local challenge visible."],
              [
                "02",
                "Review together",
                "A human review keeps context and consent at the center.",
              ],
              [
                "03",
                "Find relevant people",
                "Explore a curated matching preview—not a promise.",
              ],
              [
                "04",
                "Build the work",
                "Track proposals, teams, and potential solutions.",
              ],
            ].map(([n, t, d], i) => (
              <Reveal className="step" key={n}>
                <span className="step-num">{n}</span>
                <div className="step-icon">
                  {[<Users />, <ShieldCheck />, <Zap />, <Sprout />][i]}
                </div>
                <h3>{t}</h3>
                <p>{d}</p>
                {i < 3 && <span className="step-arrow">→</span>}
              </Reveal>
            ))}
          </div>
        </section>
        <section className="challenges section" id="challenges">
          <Reveal className="section-kicker">03 / lived realities</Reveal>
          <Reveal className="section-heading">
            <h2>
              Big questions grow from <em>small places.</em>
            </h2>
            <p>
              Explore the climate challenges communities are already naming.
            </p>
          </Reveal>
          <div className="challenge-grid">
            {[
              [
                "Flooding",
                "When rain turns familiar routes into barriers.",
                "blue",
                <CloudRain />,
              ],
              [
                "Drought",
                "When farms need new ways to hold on to water.",
                "gold",
                <Sprout />,
              ],
              [
                "Water shortages",
                "When every drop carries a bigger decision.",
                "lime",
                <Droplets />,
              ],
              [
                "Agriculture",
                "When changing seasons reshape the harvest.",
                "terra",
                <Leaf />,
              ],
            ].map(([t, d, c, icon]) => (
              <Reveal className={`challenge-card ${c}`} key={t as string}>
                <div className="card-icon">{icon}</div>
                <div>
                  <h3>{t as string}</h3>
                  <p>{d as string}</p>
                </div>
                <ArrowRight className="card-arrow" />
              </Reveal>
            ))}
          </div>
        </section>
        <section className="features section" id="features">
          <Reveal className="section-kicker">04 / the platform</Reveal>
          <Reveal className="feature-shell"><PlatformFeatureSection /></Reveal>
        </section>
        <section className="final-cta">
          <h2>
            Every community challenge deserves a chance to be <em>explored.</em>
          </h2>
          <p>
            Discover how communities and universities can work together through
            research.
          </p>
          <Button light href="/login">
            Explore RESILIA
          </Button>
        </section>
      </main>
      <footer>
        <Logo />
        <span>Frontend prototype • 2026</span>
        <span>Built for learning, not deployment.</span>
      </footer>
    </div>
  );
}

function getStored(): Concern[] {
  try {
    const stored = JSON.parse(localStorage.getItem("resilia-concerns") || "null");
    const concerns = Array.isArray(stored) ? stored : seedConcerns;
    return concerns.map((concern, index) => ({
      ...concern,
      id: concern.id ?? `concern-${index + 1}-${concern.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    }));
  } catch {
    return seedConcerns;
  }
}
function Login() {
  const nav = useNavigate();
  const [role, setRole] = useState<Role>(() => getActiveDemoRole() ?? "Barangay Representative");
  const enter = () => {
    startDemoSession(role);
    nav("/app");
  };
  return (
    <div className="login-page">
      <div className="login-logo"><Logo /></div>
      <header className="login-topbar">
        <Link className="login-back" to="/">
          <ChevronLeft size={17} /> Back to overview
        </Link>
      </header>
      <main className="login-content">
          <div className="login-form-content">
            <div className="login-heading">
              <div className="section-kicker">ENTER THE WORKSPACE</div>
              <h1>Choose your role.</h1>
              <p>Select a role to continue to the RESILIA workspace and access tools for your responsibilities.</p>
            </div>
            <div className="role-list">
              {roles.map((r) => (
                <button
                  type="button"
                  className={role === r ? "role active" : "role"}
                  key={r}
                  onClick={() => setRole(r)}
                >
                  <span className="role-icon">
                    {r.startsWith("Barangay") ? <Users /> : r.startsWith("Student") ? <GraduationCap /> : r.startsWith("University") ? <Leaf /> : <ShieldCheck />}
                  </span>
                  <span className="role-copy">
                    <b>{r}</b>
                    <small>{r.startsWith("Barangay") ? "Share and track community concerns" : r.startsWith("Student") ? "Explore concerns and propose research" : r.startsWith("University") ? "Review proposals and collaborations" : "Manage users and platform activity"}</small>
                  </span>
                </button>
              ))}
            </div>
            <Button onClick={enter}>Continue as {role}</Button>
          </div>
      </main>
      <div className="login-landscape" aria-hidden="true">
        <img className="login-land-image" src={loginLandImage} alt="" />
      </div>
    </div>
  );
}

function getDisplayName() {
  return localStorage.getItem("resilia-display-name") || demoUser.displayName;
}
function getDisplayInitials() {
  const stored = localStorage.getItem("resilia-display-name");
  if (!stored) return demoUser.initials;
  return stored.trim().split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase() || demoUser.initials;
}
function logoutDemo(nav: (to: string, options?: { replace?: boolean }) => void) {
  localStorage.removeItem("resilia-role");
  localStorage.removeItem("resilia-demo-session");
  nav("/", { replace: true });
}

/* function WorkspaceUtilities() {
  const nav = useNavigate();
  const role = (localStorage.getItem("resilia-role") as Role) || demoUser.role;
  const concerns = getStored();
  const proposals = getStoredProposals();
  return <WorkspaceUtilitiesContainer role={role} initials={getDisplayInitials()} concerns={concerns} proposals={proposals} coordinatorResearchers={coordinatorResearchers as CoordinatorResearcher[]} onNavigate={nav} />;
  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [readIds, setReadIds] = useState<string[]>(() => JSON.parse(localStorage.getItem("resilia-read-notifications") ?? "[]"));
  const concerns = getStored();
  const proposals = getStoredProposals();
  const searchResults: WorkspaceSearchResult[] = role.startsWith("Barangay")
    ? concerns.map((concern) => ({ type: "Community concern", title: concern.title, meta: `${concern.location} · ${concern.status}`, to: "/app/submissions" }))
    : role.startsWith("Student")
      ? [...concerns.filter((concern) => ["Matching", "In Research"].includes(concern.status)).map((concern) => ({ type: "Research opportunity", title: concern.title, meta: concern.location, to: `/app/explore` })), ...proposals.map((proposal) => ({ type: "My proposal", title: proposal.title, meta: proposal.status, to: "/app/proposals" }))]
      : role.startsWith("University")
        ? [...proposals.map((proposal) => ({ type: "Research proposal", title: proposal.title, meta: proposal.status, to: "/app/coordinator/proposals" })), ...coordinatorResearchers.map((researcher) => ({ type: "Researcher", title: researcher.name, meta: researcher.interests, to: "/app/coordinator/researchers" }))]
        : [...concerns.map((concern) => ({ type: "Community concern", title: concern.title, meta: concern.status, to: "/app/admin/submissions" })), ...proposals.map((proposal) => ({ type: "Research proposal", title: proposal.title, meta: proposal.status, to: "/app/admin/projects" }))];
  const generatedNotifications: WorkspaceNotification[] = role.startsWith("Barangay")
    ? concerns.slice(0, 3).map((concern) => ({ id: `concern-${concern.id}`, text: `${concern.title} is ${concern.status.toLowerCase()}.`, meta: concern.date, to: "/app/submissions" }))
    : role.startsWith("Student")
      ? proposals.slice(0, 3).map((proposal) => ({ id: `proposal-${proposal.title}`, text: `${proposal.title} is ${proposal.status.toLowerCase()}.`, meta: proposal.date, to: "/app/proposals" }))
      : role.startsWith("University")
        ? proposals.filter((proposal) => ["Submitted", "Under Review"].includes(proposal.status)).map((proposal) => ({ id: `review-${proposal.title}`, text: `${proposal.title} needs coordinator review.`, meta: proposal.date, to: "/app/coordinator/proposals" }))
        : concerns.slice(0, 3).map((concern) => ({ id: `admin-${concern.id}`, text: `New platform record: ${concern.title}.`, meta: concern.date, to: "/app/admin/submissions" }));
  const notifications = localStorage.getItem("resilia-notifications-enabled") === "false" ? [] : generatedNotifications;
  const unread = notifications.filter((notification) => !readIds.includes(notification.id));
  const visibleResults = query.trim() ? searchResults.filter((result) => `${result.title} ${result.meta} ${result.type}`.toLowerCase().includes(query.toLowerCase())).slice(0, 6) : [];
  const closeMenus = () => {
    setSearchOpen(false);
    setNotificationOpen(false);
  };
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && closeMenus();
    const onPointerDown = (event: MouseEvent) => {
      if (!(event.target as HTMLElement).closest(".workspace-utilities")) closeMenus();
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, []);
  const markRead = (id: string) => {
    const next = Array.from(new Set([...readIds, id]));
    setReadIds(next);
    localStorage.setItem("resilia-read-notifications", JSON.stringify(next));
  };
  return <WorkspaceUtilitiesView role={role} initials={getDisplayInitials()} concerns={concerns} proposals={proposals} coordinatorResearchers={coordinatorResearchers as CoordinatorResearcher[]} notificationsEnabled={localStorage.getItem("resilia-notifications-enabled") !== "false"} readIds={readIds} onRead={markRead} onMarkAllRead={(ids) => { setReadIds(ids); localStorage.setItem("resilia-read-notifications", JSON.stringify(ids)); }} onNavigate={nav} />;
    <div className="header-actions workspace-utilities">
      <button className="icon-btn" type="button" aria-label="Search workspace" aria-expanded={searchOpen} onClick={() => { setSearchOpen(!searchOpen); setNotificationOpen(false); }}><Search size={18} /></button>
      <button className="icon-btn notification" type="button" aria-label={`Notifications${unread.length ? `, ${unread.length} unread` : ""}`} aria-expanded={notificationOpen} onClick={() => { setNotificationOpen(!notificationOpen); setSearchOpen(false); }}><Bell size={18} />{unread.length > 0 && <i>{unread.length}</i>}</button>
      <button className="avatar profile-trigger" type="button" aria-label="Open My Account" onClick={() => nav("/app/account")}>{getDisplayInitials()}</button>
      {searchOpen && <div className="workspace-utility-menu workspace-search-menu"><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search workspace records" aria-label="Search workspace records" />{query.trim() && (visibleResults.length ? visibleResults.map((result) => <button className="workspace-search-result" type="button" key={`${result.type}-${result.title}`} onClick={() => { nav(result.to); closeMenus(); }}>{result.title}<small>{result.type} · {result.meta}</small></button>) : <div className="workspace-menu-empty">No matching records found.</div>)}</div>}
      {notificationOpen && <div className="workspace-utility-menu notification-menu"><div className="workspace-menu-heading"><b>Notifications</b>{unread.length > 0 && <button type="button" onClick={() => { setReadIds(notifications.map((notification) => notification.id)); localStorage.setItem("resilia-read-notifications", JSON.stringify(notifications.map((notification) => notification.id))); }}>Mark all as read</button>}</div>{notifications.length ? notifications.map((notification) => <button className={`workspace-notification ${readIds.includes(notification.id) ? "read" : ""}`} type="button" key={notification.id} onClick={() => { markRead(notification.id); nav(notification.to); closeMenus(); }}><span>{notification.text}</span><small>{notification.meta}</small></button>) : <div className="workspace-menu-empty">No notifications yet.</div>}</div>}
    </div>
}
*/
function WorkspaceUtilities() {
  const nav = useNavigate();
  const role = (localStorage.getItem("resilia-role") as Role) || demoUser.role;
  return <WorkspaceUtilitiesContainer role={role} initials={getDisplayInitials()} concerns={getStored()} proposals={getStoredProposals()} coordinatorResearchers={coordinatorResearchers as CoordinatorResearcher[]} onNavigate={nav} />;
}
function AccountPage() {
  const [name, setName] = useState(getDisplayName);
  const [notifications, setNotifications] = useState(() => localStorage.getItem("resilia-notifications-enabled") !== "false");
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const nav = useNavigate();
  const role = (localStorage.getItem("resilia-role") as Role) || demoUser.role;
  const saveName = () => {
    const next = name.trim();
    if (!next) {
      setError("Enter a display name before saving.");
      setSaved(false);
      return;
    }
    localStorage.setItem("resilia-display-name", next);
    window.dispatchEvent(new Event("resilia-profile-updated"));
    setName(next);
    setError("");
    setSaved(true);
  };
  const updateNotifications = (enabled: boolean) => {
    setNotifications(enabled);
    localStorage.setItem("resilia-notifications-enabled", String(enabled));
  };
  return <Shell><div className="workspace-page account-page"><div className="page-title"><div><div className="section-kicker">Workspace account</div><h1>My Account</h1><p>Manage your profile and workspace preferences in Demo Mode.</p></div><Link className="btn btn-light account-back" to="/app">Back to workspace</Link></div><section className="account-overview panel"><div className="account-avatar avatar">{getDisplayInitials()}</div><div><span className="section-kicker">Demo Mode</span><h2>{name}</h2><p>{role}</p></div><span className="account-demo-badge">Demo account</span></section><div className="account-grid"><section className="panel account-card"><div className="panel-head"><div><span className="section-kicker">Profile information</span><h2>Personal details</h2></div><UserRound size={22} /></div><label className="account-field"><span>Display name</span><input value={name} onChange={(event) => { setName(event.target.value); setSaved(false); }} aria-describedby={error ? "account-name-error" : undefined} />{error && <small id="account-name-error" className="account-error">{error}</small>}</label><label className="account-field"><span>Current role</span><input value={role} readOnly /></label><div className="account-actions"><button className="btn" type="button" onClick={saveName}>Save changes</button>{saved && <span className="account-saved" role="status"><Check size={15} /> Changes saved</span>}</div></section><section className="panel account-card"><div className="panel-head"><div><span className="section-kicker">Workspace preferences</span><h2>Stay in the loop</h2></div><Settings size={22} /></div><div className="preference-row"><div><b>Notifications</b><small>Show demo workspace activity in the notification menu.</small></div><button className={`account-toggle ${notifications ? "is-on" : ""}`} type="button" role="switch" aria-checked={notifications} aria-label="Toggle workspace notifications" onClick={() => updateNotifications(!notifications)}><span /></button></div><div className="account-demo-note"><span className="section-kicker">About Demo Mode</span><p>Profile preferences are saved in this browser. Real authentication and account management are not connected.</p></div></section></div><section className="panel account-card account-logout"><div><span className="section-kicker">Sign out</span><h2>Sign out</h2><p>End your current demo session and return to the RESILIA homepage.</p></div><button className="btn btn-light" type="button" onClick={() => logoutDemo(nav)}><LogOut size={17} /> Logout</button></section></div></Shell>;
}
function Shell({ children }: { children: React.ReactNode }) {
  const loc = useLocation();
  const nav = useNavigate();
  const role = (localStorage.getItem("resilia-role") as Role) || demoUser.role;
  return <WorkspaceShell renderSidebar={(mobileOpen, onMobileClose) => <WorkspaceSidebarContainer mobileOpen={mobileOpen} onMobileClose={onMobileClose} pathname={loc.pathname} role={role} displayName={getDisplayName()} initials={getDisplayInitials()} onAccount={() => nav("/app/account")} onLogout={() => logoutDemo(nav)} />} utilities={<WorkspaceUtilities />}>{children}</WorkspaceShell>;
}
/* function Modal({
  children,
  dirty = false,
  onClose,
  title,
}: {
  children: React.ReactNode;
  dirty?: boolean;
  onClose: () => void;
  title: string;
}) {
  const modalRef = useRef<HTMLDivElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);
  const dirtyRef = useRef(dirty);
  const onCloseRef = useRef(onClose);
  dirtyRef.current = dirty;
  onCloseRef.current = onClose;
  const requestClose = () => {
    if (
      dirtyRef.current &&
      !window.confirm("Discard your unsaved concern?")
    )
      return;
    onCloseRef.current();
  };

  useEffect(() => {
    restoreFocusRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusable = () =>
      Array.from(
        modalRef.current?.querySelectorAll<HTMLElement>(
          'button, input, select, textarea, [href], [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      ).filter((element) => !element.hasAttribute("disabled"));
    const focusFirst = () => focusable()[0]?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        requestClose();
        return;
      }
      if (event.key !== "Tab") return;
      const elements = focusable();
      if (!elements.length) return;
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    window.requestAnimationFrame(focusFirst);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      restoreFocusRef.current?.focus();
    };
  }, []);

  return createPortal(
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) requestClose();
      }}
    >
      <div
        className="modal"
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <button
          className="modal-close"
          type="button"
          aria-label="Close dialog"
          onClick={requestClose}
        >
          <X />
        </button>
        <span id="modal-title" className="sr-only">
          {title}
        </span>
        {children}
      </div>
    </div>,
    document.body,
  );
} */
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
/* function SubmissionStatusSelect({
  value,
  onChange,
  options = submissionStatuses,
  ariaLabel = "Filter submissions by status",
}: {
  value: string;
  onChange: (value: string) => void;
  options?: readonly string[];
  ariaLabel?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [menuStyle, setMenuStyle] = useState<React.CSSProperties | null>(null);
  const selectedIndex = Math.max(options.indexOf(value), 0);
  const [activeIndex, setActiveIndex] = useState(selectedIndex);

  useEffect(() => {
    if (!open) return;
    const updatePosition = () => {
      const trigger = triggerRef.current;
      if (!trigger) return;
      const rect = trigger.getBoundingClientRect();
      const gap = 7;
      const spaceBelow = window.innerHeight - rect.bottom - gap - 8;
      const spaceAbove = rect.top - gap - 8;
      const opensUpward = spaceBelow < 180 && spaceAbove > spaceBelow;
      const longestOption = Math.max(...options.map((option) => option.length));
      const menuWidth = Math.min(window.innerWidth - 16, Math.max(rect.width, 220, longestOption * 7.2 + 32));
      const availableSpace = opensUpward ? spaceAbove : spaceBelow;
      const estimatedHeight = options.length * 40 + 12;
      const needsScroll = estimatedHeight > availableSpace;
      setMenuStyle({
        position: "fixed",
        top: opensUpward ? rect.top - gap : rect.bottom + gap,
        left: Math.max(8, Math.min(rect.right - menuWidth, window.innerWidth - menuWidth - 8)),
        width: menuWidth,
        ...(needsScroll ? { maxHeight: Math.max(96, availableSpace), overflowY: "auto" } : {}),
        transform: opensUpward ? "translateY(-100%)" : undefined,
      });
    };
    const closeOnOutsideClick = (event: MouseEvent) => {
      const target = event.target as Node;
      if (!rootRef.current?.contains(target) && !menuRef.current?.contains(target))
        setOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    window.requestAnimationFrame(updatePosition);
    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [open]);

  const choose = (next: string) => {
    onChange(next);
    setOpen(false);
  };

  return (
    <div className="status-select" ref={rootRef}>
      <button
        ref={triggerRef}
        className="status-select-trigger"
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => {
          setActiveIndex(selectedIndex);
          setOpen((current) => !current);
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            setOpen(false);
          } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            setOpen(true);
            setActiveIndex((index) =>
              event.key === "ArrowDown"
                ? (index + 1) % options.length
                : (index - 1 + options.length) % options.length,
            );
          } else if (event.key === "Home" || event.key === "End") {
            event.preventDefault();
            setOpen(true);
            setActiveIndex(event.key === "Home" ? 0 : options.length - 1);
          } else if ((event.key === "Enter" || event.key === " ") && open) {
            event.preventDefault();
            choose(options[activeIndex]);
          }
        }}
      >
        {value}
        <ChevronDown size={16} strokeWidth={1.9} aria-hidden="true" />
      </button>
      {open && menuStyle &&
        createPortal(
          <div
            className="status-select-menu"
            ref={menuRef}
            style={menuStyle}
            role="listbox"
            aria-label={ariaLabel}
          >
            {options.map((option, index) => (
              <button
                className={index === selectedIndex ? "selected" : ""}
                type="button"
                role="option"
                aria-selected={index === selectedIndex}
                key={option}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => choose(option)}
              >
                {option}
              </button>
            ))}
          </div>,
          document.body,
        )}
    </div>
  );
} */
/* function DashboardFilter({ label }: { label: string }) {
  return (
    <span className="dashboard-filter">
      {label}
      <ChevronDown size={16} strokeWidth={1.9} aria-hidden="true" />
    </span>
  );
} */
function Dashboard() {
  const role = (localStorage.getItem("resilia-role") as Role) || demoUser.role;
  const [concerns, setConcerns] = useState(getStored);
  const [showForm, setShowForm] = useState(false);
  const [toast, setToast] = useState("");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Flooding");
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
        status: "Submitted",
        date: "Just now",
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
          <h1>
            {formatGreeting(getDisplayName())}{" "}
            <Sun size={20} aria-hidden="true" />
          </h1>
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
            <small>↗ Demo data</small>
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
                onChange={setCategory}
                options={["Flooding", "Drought", "Water shortages", "Agriculture"]}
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
function getStoredProposals(): Proposal[] {
  try {
    const stored = JSON.parse(localStorage.getItem("resilia-proposals") ?? "null");
    return Array.isArray(stored) ? stored : studentProposals;
  } catch {
    return studentProposals;
  }
}
function getStudentPageDependencies(): StudentPageDependencies {
  return {
    Shell,
    WorkspaceUtilities,
    Badge,
    Button,
    Modal,
    SubmissionStatusSelect,
    getStored,
    getStoredProposals,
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
    getDisplayName,
  };
}
function getAdministratorPageDependencies(): AdministratorPageDependencies {
  return {
    Shell,
    WorkspaceUtilities,
    Badge,
    Modal,
    SubmissionStatusSelect,
    getStored,
    getStoredProposals,
    getDisplayName,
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
  if (path === "/" || path === "") return <Landing />;
  if (path === "/login") return <Login />;
  if (path.startsWith("/app") && !activeRole) return <Navigate to="/login" replace />;
  if (path === "/app/account" || path === "/app/settings") return <AccountPage />;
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
function PlatformFeatureSection() {
  const reduce = useReducedMotion();
  const items = [
    [
      "Community submissions",
      "Document local climate challenges with context and consent.",
      MessageSquarePlus,
    ],
    [
      "Matching preview",
      "Discover researchers whose expertise relates to community concerns.",
      UsersRound,
    ],
    [
      "Research workspace",
      "Bring research teams, project updates, and milestones together.",
      ClipboardCheck,
    ],
    [
      "Accessible by design",
      "Support mobile-friendly access and assisted community participation.",
      Sprout,
    ],
  ] as const;
  return (
    <>
      <div className="feature-intro">
        <div className="feature-accent" aria-hidden="true">
          <Leaf size={28} />
          <Sun size={20} aria-hidden="true" />
        </div>
        <h2>
          Designed for the work <em>between</em> people.
        </h2>
        <p>
          A shared space where community concerns meet academic expertise,
          collaboration, and meaningful research.
        </p>
        <Button href="/login">Try demo mode</Button>
      </div>
      <div className="feature-list">
        {items.map(([title, description, Icon], i) => (
          <motion.div
            className="feature-row"
            key={title}
            initial={{ opacity: 0, x: reduce ? 0 : 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: reduce ? 0 : i * 0.08 }}
          >
            <span className="feature-number">0{i + 1}</span>
            <div className="feature-icon">
              <Icon size={22} strokeWidth={1.75} />
            </div>
            <div className="feature-copy">
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
            <ChevronRight className="feature-arrow" />
          </motion.div>
        ))}
      </div>
    </>
  );
}
function PlatformFeatureSectionReference() {
  const reduce = useReducedMotion();
  const items = [
    [
      "Community submissions",
      "Document real challenges, with context.",
      UsersRound,
    ],
    [
      "Matching preview",
      "See relevant fields and interested researchers.",
      Search,
    ],
    [
      "Research workspace",
      "Keep discussions, updates, and team progress.",
      Layers,
    ],
    [
      "Accessible by design",
      "Mobile-friendly, low-data connections, and inclusive participation.",
      Accessibility,
    ],
  ] as const;
  return (
    <>
      <div className="feature-intro">
        <div className="feature-accent" aria-hidden="true">
          <Sun size={28} aria-hidden="true" />
        </div>
        <h2>
          Designed for the work <em>between</em> people.
        </h2>
        <p>
          Not a black box. A shared workspace for questions, context, and
          accountability.
        </p>
        <Button href="/login">Try demo mode</Button>
      </div>
      <div className="feature-list">
        {items.map(([title, description, Icon], i) => (
          <motion.div
            className="feature-row"
            key={title}
            initial={{ opacity: 0, x: reduce ? 0 : 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: reduce ? 0 : i * 0.08 }}
          >
            <span className="feature-number">0{i + 1}</span>
            <div className="feature-icon">
              <Icon size={30} strokeWidth={1.8} />
            </div>
            <div className="feature-copy">
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
            <ChevronRight className="feature-arrow" />
          </motion.div>
        ))}
      </div>
    </>
  );
}
function ChallengeEditorial() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const items = [
    [
      "Flooding",
      "When rain turns familiar routes into barriers.",
      CloudRain,
      "How can research help communities understand, prepare for, and respond to recurring flood risks?",
      ["Flood Mapping", "Early Warning", "Community Planning"],
    ],
    [
      "Drought",
      "When farms need new ways to hold on to water.",
      Sun,
      "How can locally grounded research support farms and communities through longer dry seasons?",
      ["Climate Adaptation", "Soil Health", "Water Security"],
    ],
    [
      "Water shortages",
      "When every drop carries a bigger decision.",
      Droplets,
      "How can research support more reliable and sustainable community water access?",
      ["Water Management", "Conservation", "Local Infrastructure"],
    ],
    [
      "Agriculture",
      "When changing seasons reshape the harvest.",
      Sprout,
      "How can research help agricultural communities adapt practices while protecting livelihoods?",
      ["Resilient Crops", "Food Systems", "Farmer Knowledge"],
    ],
  ] as const;
  const item = items[active];
  const Icon = item[2];
  const choose = (index: number) => setActive(index);
  return (
    <div className="challenge-editorial">
      <div
        className="challenge-items"
        role="tablist"
        aria-label="Climate challenges"
      >
        {items.map(([title, description, ItemIcon], index) => (
          <button
            type="button"
            role="tab"
            aria-selected={active === index}
            className={`challenge-item ${active === index ? "is-active" : ""}`}
            key={title}
            onClick={() => choose(index)}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight" || event.key === "ArrowDown") {
                event.preventDefault();
                choose((index + 1) % items.length);
              }
              if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
                event.preventDefault();
                choose((index + items.length - 1) % items.length);
              }
            }}
          >
            <span className="challenge-icon-shape">
              <ItemIcon size={46} strokeWidth={1.45} />
            </span>
            <span className="challenge-item-title">{title}</span>
            <span className="challenge-item-description">{description}</span>
            <span className="challenge-arrow">
              <ChevronRight size={17} />
            </span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={item[0]}
          className="challenge-opportunity"
          initial={{ opacity: 0, y: reduce ? 0 : 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduce ? 0 : -8 }}
          transition={{ duration: reduce ? 0 : 0.35 }}
        >
          <div>
            <span className="challenge-opportunity-kicker">
              EXPLORE THE CHALLENGE
            </span>
            <h3>{item[0]}</h3>
          </div>
          <div className="challenge-opportunity-copy">
            <Icon size={28} strokeWidth={1.6} />
            <div>
              <h4>Research opportunity</h4>
              <p>{item[3]}</p>
              <div className="challenge-tags">
                {item[4].map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
function mountChallengeEditorial() {
  const grid = document.querySelector<HTMLElement>(
    ".challenges .challenge-grid",
  );
  if (grid && !grid.dataset.editorialReady) {
    grid.dataset.editorialReady = "true";
    createRoot(grid).render(<ChallengeEditorial />);
  }
}
function normalizeChallengeRows() {
  const heading = document.querySelector<HTMLElement>(
    ".challenges .section-heading h2",
  );
  if (heading && !heading.dataset.twoLine) {
    heading.dataset.twoLine = "true";
    heading.innerHTML =
      "<span>Big questions grow</span><span>from <em>small places.</em></span>";
  }
  document.querySelectorAll<HTMLElement>(".challenge-item").forEach((item) => {
    if (item.querySelector(".challenge-detail-row")) return;
    const description = item.querySelector<HTMLElement>(
      ".challenge-item-description",
    );
    const arrow = item.querySelector<HTMLElement>(".challenge-arrow");
    if (!description || !arrow) return;
    const row = document.createElement("span");
    row.className = "challenge-detail-row";
    description.before(row);
    row.append(description, arrow);
  });
}
function observeChallengeRows() {
  const items = document.querySelector(".challenge-items");
  if (!items) return;
  const normalize = () => {
    items.querySelectorAll<HTMLElement>(".challenge-item").forEach((item) => {
      if (item.querySelector(".challenge-detail-row")) return;
      const description = item.querySelector<HTMLElement>(
        ".challenge-item-description",
      );
      const arrow = item.querySelector<HTMLElement>(".challenge-arrow");
      if (!description || !arrow) return;
      const row = document.createElement("span");
      row.className = "challenge-detail-row";
      description.before(row);
      row.append(description, arrow);
    });
  };
  normalize();
  const observer = new MutationObserver(normalize);
  observer.observe(items, { childList: true, subtree: true });
  return () => observer.disconnect();
}
function ChallengeEditorialFixed() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const items = [
    [
      "Flooding",
      "When rain turns familiar routes into barriers.",
      CloudRain,
      "How can research help communities understand, prepare for, and respond to recurring flood risks?",
      ["Flood Mapping", "Early Warning", "Community Planning"],
    ],
    [
      "Drought",
      "When farms need new ways to hold on to water.",
      Sun,
      "How can locally grounded research support farms and communities through longer dry seasons?",
      ["Climate Adaptation", "Soil Health", "Water Security"],
    ],
    [
      "Water shortages",
      "When every drop carries a bigger decision.",
      Droplets,
      "How can research support more reliable and sustainable community water access?",
      ["Water Management", "Conservation", "Local Infrastructure"],
    ],
    [
      "Agriculture",
      "When changing seasons reshape the harvest.",
      Sprout,
      "How can research help agricultural communities adapt practices while protecting livelihoods?",
      ["Resilient Crops", "Food Systems", "Farmer Knowledge"],
    ],
  ] as const;
  const item = items[active];
  const OpportunityIcon = item[2];
  const select = (index: number) => setActive(index);
  const renderOpportunity = (className: string) => (
    <motion.div
      key={`${className}-${item[0]}`}
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: reduce ? 0 : -8 }}
      transition={{ duration: reduce ? 0 : 0.35 }}
    >
      <div>
        <span className="challenge-opportunity-kicker">
          EXPLORE THE CHALLENGE
        </span>
        <h3>{item[0]}</h3>
      </div>
      <div className="challenge-opportunity-copy">
        <OpportunityIcon size={28} strokeWidth={1.6} />
        <div>
          <h4>Research opportunity</h4>
          <p>{item[3]}</p>
          <div className="challenge-tags">
            {item[4].map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
  return (
    <div className="challenge-editorial">
      <div
        className="challenge-items"
        role="tablist"
        aria-label="Climate challenges"
      >
        {items.map(([title, description, ItemIcon], index) => (
          <Fragment key={title}>
            <div
              role="tab"
              tabIndex={0}
              aria-selected={active === index}
              className={`challenge-item ${active === index ? "is-active" : ""}`}
              key={title}
              onClick={() => select(index)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  select(index);
                }
                if (event.key === "ArrowRight" || event.key === "ArrowDown") {
                  event.preventDefault();
                  select((index + 1) % items.length);
                }
                if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
                  event.preventDefault();
                  select((index + items.length - 1) % items.length);
                }
              }}
            >
              <span className="challenge-icon-shape">
                <ItemIcon size={46} strokeWidth={1.45} />
              </span>
              <span className="challenge-item-title">{title}</span>
              <span className="challenge-content challenge-detail-row">
                <span className="challenge-item-description">{description}</span>
                <button
                  type="button"
                  className="challenge-arrow"
                  aria-label={`Explore ${title}`}
                  onClick={(event) => {
                    event.stopPropagation();
                    select(index);
                  }}
                >
                  <ArrowRight size={18} />
                </button>
              </span>
            </div>
            {active === index && (
              <AnimatePresence mode="wait" initial={false}>
                {renderOpportunity("challenge-opportunity challenge-opportunity--mobile")}
              </AnimatePresence>
            )}
          </Fragment>
        ))}
      </div>
      <AnimatePresence mode="wait">
        {renderOpportunity("challenge-opportunity")}
      </AnimatePresence>
    </div>
  );
}
function mountChallengeEditorialFinal() {
  const grid = document.querySelector<HTMLElement>(
    ".challenges .challenge-grid",
  );
  if (grid && !grid.dataset.editorialFinalReady) {
    grid.dataset.editorialFinalReady = "true";
    createRoot(grid).render(<ChallengeEditorialFixed />);
  }
}
function updateFooterLogo() {
  const logo = document.querySelector<HTMLElement>(
    ".closing-composition .footer-brand .logo",
  );
  if (logo && !logo.dataset.footerImageReady) {
    logo.dataset.footerImageReady = "true";
    logo.classList.add("footer-image-logo");
    logo.innerHTML = `<img class="footer-full-logo" src="${footerLogo}" alt="RESILIA" />`;
  }
}
function updateHeroEyebrow() {
  const eyebrow = document.querySelector<HTMLElement>(".hero .eyebrow");
  if (eyebrow)
    eyebrow.innerHTML =
      '<span class="eyebrow-dot"></span> A space for shared climate action';
}
setTimeout(() => {
  const badge = document.querySelector<HTMLElement>(".login-side .eyebrow");
  if (badge) badge.innerHTML = '<span class="eyebrow-dot"></span> Demo Mode';
  const heading = document.querySelector<HTMLElement>(".login-card h2");
  if (heading) heading.textContent = "Choose your role.";
  const note = document.querySelector<HTMLElement>(".login-card-inner .muted");
  if (note) note.textContent = "Choose a demo role to continue in Demo Mode.";
  const back = document.querySelector<HTMLElement>(".login-card .back-link");
  if (back) back.textContent = "‹ Back to overview";
}, 220);
setTimeout(() => {
  const back = document.querySelector<HTMLElement>(".login-card .back-link");
  if (back)
    createRoot(back).render(
      <>
        <ChevronLeft size={17} /> Back to overview
      </>,
    );
}, 250);
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
