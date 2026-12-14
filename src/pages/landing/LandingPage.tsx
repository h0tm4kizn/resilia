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
  Sun,
  Users,
  UserRound,
  UsersRound,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { LucideIcon } from "lucide-react";
import peopleImage from "../../images/people.webp";
import footerLogo from "../../images/footer.webp";
import loginLandImage from "../../images/login-land.webp";
import favicon from "../../images/favicon.webp";
import GradientWaves from "../../components/GradientWaves";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import DashboardFilter from "../../components/ui/DashboardFilter";
import Logo from "../../components/ui/Logo";
import Modal from "../../components/ui/Modal";
import SubmissionStatusSelect from "../../components/ui/SubmissionStatusSelect";
import WorkspaceShell from "../../components/workspace/Shell";
import WorkspaceSidebarContainer from "../../components/workspace/WorkspaceSidebar";
import WorkspaceUtilitiesContainer from "../../components/workspace/WorkspaceUtilitiesContainer";
import ExploreConcerns from "../../pages/student/ExploreConcerns";
import StudentOverview from "../../pages/student/StudentOverview";
import StudentProposals from "../../pages/student/StudentProposals";
import StudentResearch from "../../pages/student/StudentResearch";
import type { StudentPageDependencies } from "../../pages/student/types";
import CoordinatorOverview from "../../pages/coordinator/CoordinatorOverview";
import Collaborations from "../../pages/coordinator/Collaborations";
import Researchers from "../../pages/coordinator/Researchers";
import ResearchProposals from "../../pages/coordinator/ResearchProposals";
import type { CoordinatorPageDependencies } from "../../pages/coordinator/types";
import AdministratorOverview from "../../pages/administrator/AdministratorOverview";
import ProjectManagement from "../../pages/administrator/ProjectManagement";
import SubmissionManagement from "../../pages/administrator/SubmissionManagement";
import UserManagement from "../../pages/administrator/UserManagement";
import type { AdministratorPageDependencies } from "../../pages/administrator/types";
import BarangayOverview from "../../pages/barangay/BarangayOverview";
import ConcernSubmissions from "../../pages/barangay/ConcernSubmissions";
import BarangayMatchingPreview from "../../pages/barangay/MatchingPreview";
import type { BarangayPageDependencies } from "../../pages/barangay/types";
import Hero from "../../pages/landing/Hero";
import Marquee from "../../pages/landing/Marquee";
import ScrollToTop from "../../pages/landing/ScrollToTop";
import useLandingLifecycle from "../../pages/landing/useLandingLifecycle";
import PublicNav from "../../components/public/PublicNav";
import {
  coordinatorResearchers,
  matchingConnections,
  roles,
  seedConcerns,
  studentProposals,
  studentResearch,
  submissionStatuses,
} from "../../data/demo";
import { getGreeting as formatGreeting } from "../../utils/greeting";
import { getPageTitle } from "../../utils/pageMetadata";
import {
  demoUser,
  getActiveDemoRole,
  getDisplayInitials,
  getDisplayName,
  getStored,
  getStoredProposals,
  logoutDemo,
  readDemoSession,
  rememberDemoRoute,
  startDemoSession,
} from "../../services/demoStore";
import type { Role, SubmissionStatus } from "../../types/domain";
import type { CoordinatorResearcher } from "../../components/workspace/types";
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
  if (!process || !steps || process.dataset.journeyCopyReady) return;
  process.dataset.journeyCopyReady = "true";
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
function useJourneyLineDrawing() {
  useEffect(() => {
    const process = document.querySelector<HTMLElement>(".process");
    if (!process) return;
    const drawLine = () => process.dataset.journeyReady = "true";
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const animationSupported = typeof CSS !== "undefined" && CSS.supports("animation-name", "journey-draw");
    if (reducedMotion || !("IntersectionObserver" in window) || !animationSupported) {
      process.dataset.journeyFallback = "true";
      drawLine();
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      drawLine();
      observer.disconnect();
    }, { threshold: 0.2 });
    observer.observe(process);
    return () => observer.disconnect();
  }, []);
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
    linkFooterNavigation(footer);
    const brand = footer.querySelector(".footer-brand");
    if (brand && logo) brand.append(logo);
    if (brand)
      brand.insertAdjacentHTML(
        "beforeend",
        "<p>Connecting community challenges with academic knowledge for climate resilience.</p>",
      );
  }
}
function linkFooterNavigation(footer: HTMLElement) {
  const hrefs: Record<string, string> = {
    "Share a Concern": "/communities/share-a-concern",
    "Community Participation": "/communities/participation",
    Accessibility: "/communities/accessibility",
    "Research Collaboration": "/universities/collaboration",
    "Researcher Matching": "/universities/researcher-matching",
    "Project Monitoring": "/universities/project-monitoring",
    Features: "/features/community-submissions",
  };
  footer.querySelectorAll(".footer-grid span").forEach((span) => {
    const href = hrefs[span.textContent?.trim() ?? ""];
    if (!href) return;
    const link = document.createElement("a");
    link.href = href;
    link.textContent = span.textContent;
    span.replaceWith(link);
  });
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
  linkFooterNavigation(footer);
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
  useJourneyLineDrawing();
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
                expertise&mdash;so ideas can be grounded, collaborative, and useful.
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
                <ChevronRight className="card-arrow" size={20} strokeWidth={1.9} />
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
        <span>Frontend prototype · 2026</span>
        <span>Built for learning, not deployment.</span>
      </footer>
    </div>
  );
}
function PlatformFeatureSection() {
  const reduce = useReducedMotion();
  const items = [
    [
      "Community submissions",
      "Document local climate challenges with context and consent.",
      MessageSquarePlus,
      "/features/community-submissions",
    ],
    [
      "Matching preview",
      "Discover researchers whose expertise relates to community concerns.",
      UsersRound,
      "/features/matching-preview",
    ],
    [
      "Research workspace",
      "Bring research teams, project updates, and milestones together.",
      ClipboardCheck,
      "/features/research-workspace",
    ],
    [
      "Accessible by design",
      "Support mobile-friendly access and assisted community participation.",
      Sprout,
      "/features/accessibility",
    ],
  ] as const;
  return (
    <>
      <div className="feature-intro">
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
        {items.map(([title, description, Icon, href], i) => (
          <motion.div
            className="feature-row"
            key={title}
            initial={{ opacity: 0, x: reduce ? 0 : 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: reduce ? 0 : i * 0.08 }}
          >
            <Link className="feature-row-link" to={href}>
              <span className="feature-number">0{i + 1}</span>
              <div className="feature-icon">
                <Icon size={22} strokeWidth={1.75} />
              </div>
              <div className="feature-copy">
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
              <ChevronRight className="feature-arrow" />
            </Link>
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
                  <ChevronRight size={18} strokeWidth={1.9} />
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

export default Landing;



