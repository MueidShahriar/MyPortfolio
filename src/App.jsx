import { Component, Suspense, lazy, useEffect, useRef, useState } from "react";
import {
  Activity, ArrowUp, ArrowUpRight, BadgeCheck, BriefcaseBusiness, ChartNoAxesCombined,
  ChevronRight, Cloud, Code2, Copy, Database, Download, ExternalLink, Eye, FileText,
  FolderOpen, GitBranch, Globe, GraduationCap, House, Layers3, Mail, MapPin, Menu,
  MessageCircle, Monitor, Palette, PanelsTopLeft, PenTool, Phone, Search, Send,
  Smartphone, Sparkles, Terminal, TrendingUp, UserRound, Users, Workflow, X,
} from "lucide-react";
import { additionalProjects, projects } from "./data/projects";
import { skillGroups } from "./data/skills";
import { additionalService, leadershipOrganizations } from "./data/leadership";
import profileImage from "../img/mueid.jpeg";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import SectionHeading from "./SectionHeading";
import { thumbFor } from "./thumbnail";

const CreativePage = lazy(() => import("./CreativePage"));
const CertificatesPage = lazy(() => import("./CertificatesPage"));
const contactEmail = "mueidshahriar_cse1616@std.bauet.ac.bd";
const cvUrl = `${import.meta.env.BASE_URL}md-mueid-shahriar-cv.pdf`;
const navIcons = {
  Home: House,
  About: UserRound,
  Projects: FolderOpen,
  Creative: Palette,
  Skills: Code2,
  Experience: BriefcaseBusiness,
  Leadership: Users,
  Education: GraduationCap,
  Certificates: BadgeCheck,
  Contact: Mail,
};
const nav = Object.keys(navIcons);
const desktopNav = nav.filter((item) => item !== "Contact");
const leadershipColumnSize = Math.floor(leadershipOrganizations.length / 2);
const leadershipColumns = [
  leadershipOrganizations.slice(0, leadershipColumnSize),
  leadershipOrganizations.slice(leadershipColumnSize),
];
const skillGroupIcons = {
  Frontend: PanelsTopLeft,
  "Backend & Cloud": Cloud,
  Programming: Terminal,
  Android: Smartphone,
  "Data & Integrations": ChartNoAxesCombined,
  Design: PenTool,
  "Workflow & E-commerce": Workflow,
};
const routeFor = (label) => label === "Home" ? "/" : `/pages/${label.toLowerCase()}.html`;
const projectAnchor = (project) => project.anchor || `project-${project.number || project.github.split("/").pop().toLowerCase()}`;
const flagshipProjects = projects.filter((project) => project.caseStudy);
const [featuredProject] = flagshipProjects;
const featuredProjectPath = `${routeFor("Projects")}#${projectAnchor(featuredProject)}`;
const currentPage = () => {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const pageName = path === "/" ? "home" : path.split("/").pop().replace(/\.html$/, "");
  return nav.find((label) => label.toLowerCase() === pageName)?.toLowerCase() || "home";
};
function Navbar({ page, onNavigate }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const closeMenu = () => setOpen(false);
    const closeOnOutsidePointer = (event) => {
      const target = event.target;
      if (target instanceof Element && (target.closest("#mobile-navigation") || target.closest(".menu-toggle"))) return;
      closeMenu();
    };
    const closeOnScroll = (event) => {
      const target = event.target;
      if (target instanceof Element && target.closest("#mobile-navigation")) return;
      closeMenu();
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape") closeMenu();
    };

    document.addEventListener("pointerdown", closeOnOutsidePointer);
    document.addEventListener("scroll", closeOnScroll, true);
    window.addEventListener("blur", closeMenu);
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
      document.removeEventListener("scroll", closeOnScroll, true);
      window.removeEventListener("blur", closeMenu);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);
  return (
    <header className={`site-header fixed inset-x-0 top-0 z-50 px-3 pt-3 transition-all sm:px-4 sm:pt-4 lg:px-6 lg:pt-5 ${scrolled ? "is-scrolled" : ""}`}>
      <div className="site-nav mx-auto flex max-w-[88rem] items-center justify-between">
        <a href="/" onClick={(event) => onNavigate(event, "/")} className="site-brand"><span className="site-brand-mark"><Code2 size={17}/></span><span className="site-brand-copy"><strong>MD. Mueid Shahriar</strong><small>Frontend Developer &amp; Designer</small></span></a>
        <nav aria-label="Main navigation" className="desktop-nav hidden items-center gap-0 lg:flex">
          {desktopNav.map((item) => <a key={item} href={routeFor(item)} onClick={(event) => onNavigate(event, routeFor(item))} aria-current={page === item.toLowerCase() ? "page" : undefined} className={`nav-link ${page === item.toLowerCase() ? "is-active" : ""}`}>{item}</a>)}
        </nav>
        <div className="nav-actions hidden items-center gap-2 lg:flex">
          <a href={routeFor("Contact")} onClick={(event) => onNavigate(event, routeFor("Contact"))} className="nav-connect rounded-full border border-portfolio-line px-4 py-2 text-xs font-medium transition hover:border-portfolio-purple/40 hover:bg-portfolio-tint"><Mail size={14}/> Let's talk</a>
        </div>
        <div className="mobile-header-actions flex items-center gap-2 lg:hidden"><a href={routeFor("Contact")} onClick={(event) => onNavigate(event, routeFor("Contact"))} className="nav-connect-mobile" aria-label="Contact"><Mail size={16} aria-hidden="true"/><span className="nav-connect-label">Contact</span></a><button aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-navigation" className="menu-toggle" onClick={() => setOpen(!open)}>{open ? <X size={17}/> : <Menu size={17}/>}</button></div>
      </div>
      {open && <nav id="mobile-navigation" aria-label="Mobile navigation" className="mobile-nav grid grid-cols-1 gap-2 sm:grid-cols-2 lg:hidden">
        {nav.map((item) => {
          const Icon = navIcons[item];
          const isActive = page === item.toLowerCase();
          return <a key={item} onClick={(event) => { setOpen(false); onNavigate(event, routeFor(item)); }} href={routeFor(item)} aria-current={isActive ? "page" : undefined} className={`mobile-nav-link ${isActive ? "is-active" : ""}`}>
            <Icon size={19} aria-hidden="true"/>
            <span>{item}</span>
            <ChevronRight size={15} aria-hidden="true"/>
          </a>;
        })}
      </nav>}
    </header>
  );
}

function ProjectPreview({ project }) {
  if (!project.live) {
    return <div className="project-unavailable">
      <Smartphone size={22}/>
      <span className="project-preview-label">NO LIVE PREVIEW</span>
      <p>{project.type === "phone" ? "This one is an Android app, so there is nothing to preview in the browser yet." : "There’s no live preview for this one yet."}</p>
      {project.github && <a href={project.github} target="_blank" rel="noreferrer">View the code <ExternalLink size={14}/></a>}
    </div>;
  }

  if (project.embed === false) {
    return <div className="project-live-frame project-live-shot">
      <div className="project-live-toolbar">
        <span><i/> LIVE PROJECT</span>
        <a href={project.live} target="_blank" rel="noreferrer">Open in new tab <ExternalLink size={13}/></a>
      </div>
      <a className="project-live-shot-link" href={project.live} target="_blank" rel="noreferrer" aria-label={`Open the live ${project.title} site`}>
        <picture>
          {project.previewImageMobile && <source media="(max-width: 767px)" srcSet={project.previewImageMobile}/>}
          <img src={project.previewImage} alt={`${project.title} live site`} loading="lazy" decoding="async"/>
        </picture>
        <span className="project-live-shot-cta">Open live site <ExternalLink size={14} aria-hidden="true"/></span>
      </a>
    </div>;
  }

  return <div className="project-live-frame">
    <div className="project-live-toolbar">
      <span><i/> LIVE PROJECT</span>
      <a href={project.live} target="_blank" rel="noreferrer">Open in new tab <ExternalLink size={13}/></a>
    </div>
    <iframe src={project.live} title={`${project.title} live project`} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="fullscreen" />
  </div>;
}

function RepositoryGrid({ items }) {
  return <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
    {items.map((project) => <article id={projectAnchor(project)} key={project.github} className="project-card flex min-w-0 flex-col items-start rounded-2xl border border-portfolio-line bg-portfolio-tint p-4 sm:p-5">
      <span className="project-card-icon mb-3" aria-hidden="true">{project.live ? <PanelsTopLeft size={21}/> : <Monitor size={21}/>}</span>
      {project.category && <p className="project-category mb-2">{project.category}</p>}
      <h4 className="text-lg font-semibold tracking-tight">{project.title}</h4>
      <p className="mb-4 mt-1.5 text-sm leading-6 text-portfolio-copy">{project.description}</p>
      {project.technologies && <div className="project-tags mb-4 flex flex-wrap gap-1.5">{project.technologies.map((technology) => <span key={technology} className="rounded-full border border-portfolio-line px-2.5 py-1 text-portfolio-copy">{technology}</span>)}</div>}
      <div className="mt-auto flex flex-wrap gap-2.5">
        {project.live && <a href={project.live} target="_blank" rel="noreferrer" aria-label={`Open the live ${project.title}`} className="project-action project-action-primary">View live <ExternalLink size={13} aria-hidden="true"/></a>}
        <a href={project.github} target="_blank" rel="noreferrer" aria-label={`View ${project.title} on GitHub`} className="project-action">View on GitHub <GitHubIcon size={14}/></a>
      </div>
    </article>)}
  </div>;
}

function CaseStudyDetails({ study }) {
  return <dl className="project-story">
    <div><dt><Search size={15} aria-hidden="true"/>Problem</dt><dd>{study.problem}</dd></div>
    <div><dt><Code2 size={15} aria-hidden="true"/>My contribution</dt><dd>{study.contribution}</dd></div>
    <div><dt><GitBranch size={15} aria-hidden="true"/>Technical decision</dt><dd>{study.decision}</dd></div>
    <div><dt><TrendingUp size={15} aria-hidden="true"/>Result</dt><dd>{study.result}</dd></div>
  </dl>;
}

class LazyPage extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    const { label, children } = this.props;
    if (this.state.failed) {
      return <section className="section-wrap">
        <p role="status">Couldn’t load {label}.</p>
        <button type="button" className="project-action mt-3" onClick={() => window.location.reload()}>Reload page</button>
      </section>;
    }

    return <Suspense fallback={<section className="section-wrap"><p role="status">Loading {label}…</p></section>}>
      {children}
    </Suspense>;
  }
}

function ContactEmail() {
  const address = useRef(null);
  const [status, setStatus] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setStatus("Email copied.");
    } catch {
      const selection = window.getSelection();
      if (selection && address.current) {
        const range = document.createRange();
        range.selectNodeContents(address.current);
        selection.removeAllRanges();
        selection.addRange(range);
        setStatus("Copy the selected address.");
      } else {
        setStatus("Couldn’t copy automatically. You can copy the address manually.");
      }
    }
  };

  return <div className="contact-email">
    <a className="contact-detail" href={`mailto:${contactEmail}`}><Mail size={19} aria-hidden="true"/><span ref={address}>{contactEmail}</span></a>
    <button type="button" className="project-action" onClick={copyEmail}><Copy size={13} aria-hidden="true"/> Copy email</button>
    <span className="contact-copy-status" role="status">{status}</span>
  </div>;
}


// Skill lists are cut to two lines on phones. Tapping a cut-off list shows the rest.
function RoleSkills({ skills }) {
  const [expanded, setExpanded] = useState(false);
  const [clamped, setClamped] = useState(false);
  const textRef = useRef(null);

  useEffect(() => {
    const text = textRef.current;
    if (!text || expanded) return;
    const check = () => setClamped(text.scrollHeight > text.clientHeight + 1);
    check();
    const observer = new ResizeObserver(check);
    observer.observe(text);
    return () => observer.disconnect();
  }, [expanded]);

  const interactive = clamped || expanded;
  const toggle = () => setExpanded((value) => !value);

  return <p className="linkedin-role-skills">
    <Sparkles size={14} aria-hidden="true"/>
    <span
      ref={textRef}
      className={`linkedin-role-skills-text ${expanded ? "is-expanded" : ""} ${interactive ? "is-toggle" : ""}`}
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-expanded={interactive ? expanded : undefined}
      title={interactive ? (expanded ? "Show less" : "Show all skills") : undefined}
      onClick={interactive ? toggle : undefined}
      onKeyDown={interactive ? (event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); toggle(); } } : undefined}
    >{skills.join(", ")}</span>
  </p>;
}

function LeadershipMedia({ items }) {
  return <div className="linkedin-media-grid">
    {items.map((item) => <a className="linkedin-media-card" key={item.image} href={item.image} target="_blank" rel="noreferrer">
      <div className="linkedin-media-preview"><img src={thumbFor(item.image)} alt="" loading="lazy" decoding="async"/></div>
      <div className="linkedin-media-caption"><span>{item.label}</span><strong>{item.title}</strong></div>
    </a>)}
  </div>;
}

function LeadershipOrganizationCard({ organization, number }) {
  return <article className="linkedin-org" style={{ "--org-accent": organization.accent }}>
    <header className="linkedin-org-header">
      <div className={`linkedin-org-logo ${organization.logo ? "has-logo" : organization.logoSheet ? "has-sheet-logo" : "has-monogram"} ${organization.logoClass || ""}`} aria-hidden="true">
        {organization.logo ? <img src={organization.logo} alt="" loading="lazy" decoding="async"/> : organization.logoSheet ? <img src={organization.logoSheet} alt="" loading="lazy" decoding="async" style={{ "--sheet-width": organization.logoCrop.width, "--sheet-left": organization.logoCrop.left, "--sheet-top": organization.logoCrop.top }}/> : <span>{organization.initials}</span>}
      </div>
      <div className="linkedin-org-summary"><h4>{organization.name}</h4><p>{organization.engagement}</p><div className="linkedin-org-location">{organization.location}</div></div>
      <span className="linkedin-org-role-count">{organization.roles.length} {organization.roles.length === 1 ? "role" : "roles"}</span>
      <span className="linkedin-org-index">{String(number).padStart(2, "0")}</span>
    </header>
    <div className="linkedin-roles">
      {organization.roles.map((role, roleIndex) => <section className="linkedin-role" key={`${role.title}-${role.period}`}>
        <span className="linkedin-role-node" aria-hidden="true"/>
        <div className="linkedin-role-content">
          <h5>{role.title}</h5>
          <p className="linkedin-role-period">{role.period}</p>
          {role.location && role.location !== organization.location && <div className="linkedin-role-location">{role.location}</div>}
          {role.description && <p className="linkedin-role-description">{role.description}</p>}
          {role.media?.length > 0 && <LeadershipMedia items={role.media}/>}
          {role.skills?.length > 0 && <RoleSkills skills={role.skills}/>}
        </div>
        {roleIndex < organization.roles.length - 1 && <span className="linkedin-role-rail" aria-hidden="true"/>}
      </section>)}
    </div>
  </article>;
}

function createPageViewId() {
  return window.crypto?.randomUUID?.() || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`;
}

const visitorCount = new Intl.NumberFormat();
const compactVisitorCount = new Intl.NumberFormat(undefined, { notation: "compact", maximumFractionDigits: 1 });
const compactPresenceCount = new Intl.NumberFormat(undefined, { notation: "compact", maximumFractionDigits: 0 });

function VisitorCount({ value, presence = false }) {
  const number = Number(value);
  if (!Number.isFinite(number)) return <strong>-</strong>;

  const full = visitorCount.format(number);
  if (full.length <= (presence ? 3 : 8)) return <strong>{full}</strong>;
  const compact = presence ? compactPresenceCount : compactVisitorCount;

  return <strong title={full}>
    <span className="sr-only">{full}</span>
    <span className="visitor-count-full" aria-hidden="true">{full}</span>
    <span className="visitor-count-compact" aria-hidden="true">{compact.format(number)}</span>
  </strong>;
}

function VisitorStats({ page }) {
  const [stats, setStats] = useState(null);
  const [connection, setConnection] = useState("connecting");
  const [writeIssue, setWriteIssue] = useState(null);
  const pageView = useRef(null);
  if (!pageView.current || pageView.current.page !== page) pageView.current = { page, id: createPageViewId() };

  useEffect(() => {
    const viewId = pageView.current.id;
    let active = true;
    let unsubscribe;
    setWriteIssue(null);
    setStats((current) => ({ ...current, pageViews: undefined, currentPageOnline: undefined }));

    void import("./firebase").then(({ trackPortfolioPage, subscribePortfolioStats }) => {
      if (!active) return;
      void trackPortfolioPage(page, viewId).catch((error) => {
        if (!active) return;
        setWriteIssue(error?.code?.startsWith("auth/") ? "auth-setup" : "write-blocked");
      });
      unsubscribe = subscribePortfolioStats(page, setStats, setConnection);
    }).catch(() => {
      if (active) setConnection("unavailable");
    });

    return () => {
      active = false;
      unsubscribe?.();
    };
  }, [page]);

  return <section className="visitor-stats-wrap" aria-labelledby="visitor-stats-title">
    <div className="visitor-stats-panel">
      <div className="visitor-stats-heading">
        <h2 id="visitor-stats-title"><i aria-hidden="true"/>PAGE VISITS</h2>
        <span
          className={`visitor-stats-status is-${writeIssue || connection}`}
          aria-live="polite"
          title={writeIssue === "auth-setup" ? "Enable Anonymous sign-in and authorize this website domain in Firebase Authentication." : writeIssue ? "Firebase Realtime Database rejected the visitor counter write." : undefined}
        >
          <i aria-hidden="true"/>{writeIssue === "auth-setup" ? "AUTH SETUP" : writeIssue === "write-blocked" ? "WRITE BLOCKED" : connection === "connected" ? "LIVE" : connection === "connecting" ? "CONNECTING" : "UNAVAILABLE"}
        </span>
        <div className="visitor-stats-meta">
          <span><VisitorCount value={stats?.onlineNow} presence/> online now</span>
          <span><VisitorCount value={stats?.currentPageOnline} presence/> on this page</span>
        </div>
      </div>
      <div className="visitor-stats-summary">
        <article className="visitor-stat-card"><span className="visitor-stat-icon"><Eye size={17}/></span><div><span className="visitor-stat-label">THIS PAGE</span><VisitorCount value={stats?.pageViews}/></div></article>
        <article className="visitor-stat-card"><span className="visitor-stat-icon"><Globe size={17}/></span><div><span className="visitor-stat-label">WEBSITE</span><VisitorCount value={stats?.totalViews}/></div></article>
        <article className="visitor-stat-card"><span className="visitor-stat-icon"><TrendingUp size={17}/></span><div><span className="visitor-stat-label">TODAY</span><VisitorCount value={stats?.todayViews}/></div></article>
      </div>
    </div>
  </section>;
}

function BackToTop({ page }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > 320);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, [page]);

  if (!visible) return null;

  return <button
    type="button"
    className="back-to-top"
    aria-label="Back to top"
    title="Back to top"
    onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
  ><ArrowUp size={21} strokeWidth={1.9} aria-hidden="true"/></button>;
}

function PortfolioChatbot() {
  const [open, setOpen] = useState(false);
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const replyTimer = useRef(null);
  const wordTimer = useRef(null);
  const messagesRef = useRef(null);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi! I’m Mueid’s assistant. Ask me about his projects, skills or clubs, or set up a time to talk." },
  ]);
  const botFace = useRef(null);
  const setGaze = (x, y) => {
    botFace.current?.style.setProperty("--gaze-x", `${x}px`);
    botFace.current?.style.setProperty("--gaze-y", `${y}px`);
  };

  useEffect(() => () => {
    window.clearTimeout(replyTimer.current);
    window.clearInterval(wordTimer.current);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      let lookingAway = false;
      const idleGaze = window.setInterval(() => {
        lookingAway = !lookingAway;
        setGaze(lookingAway ? (Math.random() > 0.5 ? 2 : -2) : 0, lookingAway ? (Math.random() > 0.5 ? 1 : -1) : 0);
      }, 1700);
      return () => window.clearInterval(idleGaze);
    }
    let frame = 0;
    const handlePointerMove = (event) => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const bot = botFace.current;
        if (!bot) return;
        const rect = bot.getBoundingClientRect();
        setGaze(
          Math.max(-3, Math.min(3, (event.clientX - (rect.left + rect.width / 2)) / 28)),
          Math.max(-3, Math.min(3, (event.clientY - (rect.top + rect.height / 2)) / 28)),
        );
      });
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  useEffect(() => {
    const messagesElement = messagesRef.current;
    if (!messagesElement) return;
    const frame = window.requestAnimationFrame(() => {
      messagesElement.scrollTop = messagesElement.scrollHeight;
    });
    return () => window.cancelAnimationFrame(frame);
  }, [messages, isTyping, open]);

  const replyTo = (question) => {
    const text = question.toLowerCase();
    if (text.includes("project")) return "Mueid builds web and mobile apps for real problems, like the platform his blood donation club runs on. The Projects page has all of them.";
    if (text.includes("skill") || text.includes("technology")) return "He mostly works with JavaScript, React, Firebase and Node.js. He also builds Android apps and does UI and graphic design.";
    if (text.includes("leadership") || text.includes("club")) return "He’s involved with BAUET BDC, BARC, Hult Prize, ICT Club, Welfare Club, BPMC, BMIC and the IEEE BAUET Student Branch.";
    if (text.includes("contact") || text.includes("email") || text.includes("schedule") || text.includes("meeting")) {
      setScheduleOpen(true);
      return "Sure! Pick a date and time below and I’ll write the email for you.";
    }
    return "I can tell you about Mueid’s projects, skills, club work, or how to reach him.";
  };

  const submit = (event) => {
    event.preventDefault();
    event.stopPropagation();
    const question = input.trim();
    if (!question || isTyping) return;
    const reply = replyTo(question);
    setMessages((current) => [...current, { from: "user", text: question }]);
    setInput("");
    setIsTyping(true);
    replyTimer.current = window.setTimeout(() => {
      const words = reply.split(" ");
      let wordIndex = 0;
      setMessages((current) => [...current, { from: "bot", text: "" }]);
      wordTimer.current = window.setInterval(() => {
        wordIndex += 1;
        setMessages((current) => current.map((message, index) => (
          index === current.length - 1 ? { ...message, text: words.slice(0, wordIndex).join(" ") } : message
        )));
        if (wordIndex >= words.length) {
          window.clearInterval(wordTimer.current);
          setIsTyping(false);
        }
      }, 75);
    }, Math.min(1800, Math.max(650, reply.length * 18)));
  };

  const scheduleContact = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Contact schedule request - ${data.get("topic")}`);
    const body = encodeURIComponent(`Hi Mueid,\n\nI would like to schedule a contact.\n\nName: ${data.get("name")}\nEmail: ${data.get("email")}\nPreferred date: ${data.get("date")}\nPreferred time: ${data.get("time")}\nTopic: ${data.get("topic")}\n\nSent through AI Assistant.`);
    window.location.href = `mailto:mueidshahriar_cse1616@std.bauet.ac.bd?subject=${subject}&body=${body}`;
  };

  return <aside className={`portfolio-chatbot ${open ? "is-open" : ""}`}>
    {open && <div className="portfolio-chat-panel" role="dialog" aria-label="AI Assistant">
      <div className="portfolio-chat-heading"><div><span className="portfolio-chat-status"/><strong>AI ASSISTANT</strong><small>ASK ME ANYTHING</small></div><button type="button" onClick={() => setOpen(false)} aria-label="Close AI Assistant">×</button></div>
      <div ref={messagesRef} className="portfolio-chat-messages" aria-live="polite">{messages.map((message, index) => <p className={`portfolio-chat-message is-${message.from}`} key={`${message.from}-${index}`}>{message.text}</p>)}{isTyping && !messages.at(-1)?.text && <p className="portfolio-chat-message is-bot portfolio-chat-typing" aria-label="AI Assistant is typing"><i/><i/><i/></p>}</div>
      {scheduleOpen && <form className="portfolio-schedule-form" onSubmit={scheduleContact}>
        <strong>Set up a time to talk</strong>
        <input name="name" required placeholder="Your name" aria-label="Your name"/>
        <input name="email" required type="email" placeholder="Your email" aria-label="Your email"/>
        <div className="portfolio-schedule-row"><input name="date" required type="date" aria-label="Preferred date"/><input name="time" required type="time" aria-label="Preferred time"/></div>
        <input name="topic" required placeholder="What do you want to talk about?" aria-label="Discussion topic"/>
        <button type="submit">Write the email <ArrowUpRight size={13}/></button>
      </form>}
      <form className="portfolio-chat-form" onSubmit={submit} onClick={(event) => event.stopPropagation()}><input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask me anything..." aria-label="Ask the AI assistant" disabled={isTyping}/><button type="submit" aria-label="Send message" disabled={isTyping}><Send size={15}/></button></form>
    </div>}
    <button type="button" className="portfolio-bot-launcher" onClick={() => setOpen((value) => !value)} aria-label={open ? "Close AI assistant" : "Open AI assistant"}>
      <span ref={botFace} className="portfolio-bot-face" style={{ "--gaze-x": "0px", "--gaze-y": "0px" }}><span className="portfolio-bot-antenna"/><span className="portfolio-bot-ear portfolio-bot-ear-left"/><span className="portfolio-bot-ear portfolio-bot-ear-right"/><span className="portfolio-bot-screen"><i/><i/><b/></span></span>
      <span className="portfolio-bot-label">AI ASSISTANT</span>
    </button>
  </aside>;
}

function App() {
  const [filter, setFilter] = useState("All");
  const [certificateFilter, setCertificateFilter] = useState("All");
  const [certificateQuery, setCertificateQuery] = useState("");
  const [page, setPage] = useState(currentPage);
  useEffect(() => {
    const syncPage = () => setPage(currentPage());
    window.addEventListener("popstate", syncPage);
    return () => window.removeEventListener("popstate", syncPage);
  }, []);
  const cursorLight = useRef(null);
  useEffect(() => {
    const light = cursorLight.current;
    if (!light || !window.matchMedia("(hover: hover) and (pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let animationFrame = 0;
    let pointerX = 0;
    let pointerY = 0;
    const moveLight = (event) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (animationFrame) return;
      animationFrame = window.requestAnimationFrame(() => {
        light.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0) translate(-50%, -50%)`;
        light.style.opacity = "";
        animationFrame = 0;
      });
    };
    window.addEventListener("pointermove", moveLight, { passive: true });
    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("pointermove", moveLight);
    };
  }, []);
  useEffect(() => {
    const title = page === "home" ? "Home" : page.charAt(0).toUpperCase() + page.slice(1);
    document.title = page === "home" ? "MD. Mueid Shahriar | Frontend Developer & Designer" : `${title} | MD. Mueid Shahriar`;
    const anchor = document.getElementById(window.location.hash.slice(1));
    if (anchor) anchor.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [page]);
  const navigateTo = (path) => {
    if (window.location.pathname + window.location.hash !== path) window.history.pushState({}, "", path);
    const nextPage = currentPage();
    if (nextPage !== page) {
      setPage(nextPage);
      return;
    }
    const anchor = document.getElementById(window.location.hash.slice(1));
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
    if (anchor) anchor.scrollIntoView({ behavior });
    else window.scrollTo({ top: 0, behavior });
  };
  const handleNavigation = (event, path) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigateTo(path);
  };
  const handleContactSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(data.get("subject"));
    const body = encodeURIComponent(`Hi Mueid,\n\n${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}`);
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  };

  return <div className={`site-shell page-${page} min-h-screen bg-white text-portfolio-ink`}>
    <div ref={cursorLight} className="cursor-light" aria-hidden="true"/>
    <Navbar page={page} onNavigate={handleNavigation}/>
    <main>
      {page === "home" && <>
      <section id="home" className="relative overflow-hidden">
        <div className="hero-glow absolute inset-0 -z-10"/>
        <div className="hero-graphic" aria-hidden="true"><svg viewBox="0 0 600 600" fill="none"><path className="hero-chart-grid" d="M70 120h470M70 220h470M70 320h470M70 420h470M170 70v400M270 70v400M370 70v400M470 70v400"/><path className="hero-chart-area" d="M76 407 158 360l72 22 83-115 77 54 87-142 77 34v257H76Z"/><path className="hero-chart-line" pathLength="1" d="m76 407 82-47 72 22 83-115 77 54 87-142 77 34"/><path className="hero-chart-bars" d="M117 470V430M207 470v-58M297 470v-78M387 470v-99M477 470V235"/><circle className="hero-chart-point" cx="477" cy="213" r="9"/><circle className="hero-chart-point" cx="313" cy="267" r="6"/><circle className="hero-chart-point" cx="230" cy="382" r="5"/></svg></div>
        <div className="hero-layout relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 pb-12 lg:pb-16">
          <div className="order-1 min-w-0 animate-rise">
            <p className="hero-eyebrow">FRONTEND DEVELOPER &amp; DESIGNER</p>
            <h1 className="hero-title max-w-4xl text-5xl font-semibold leading-[.96] tracking-[-.05em] sm:text-6xl">I design and build apps that make <span>everyday work easier.</span></h1>
            <p className="hero-intro mt-7 max-w-2xl text-base leading-7 text-portfolio-copy">Hi, I’m <strong>MD. Mueid Shahriar</strong>, a frontend developer and designer. I study CSE at BAUET and I love turning messy, real-life problems into simple web and mobile apps. I mostly work with React, Firebase and Node.js and I care a lot about how things look and feel.</p>
            <div className="hero-stack" aria-label="Core technology stack"><span>React</span><span>JavaScript</span><span>Firebase</span><span>Node.js</span><span>Tailwind CSS</span></div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={routeFor("Projects")} onClick={(event) => handleNavigation(event, routeFor("Projects"))} className="hero-primary-action inline-flex items-center gap-2 rounded-full bg-violet-800 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-950/15 transition hover:scale-[1.02] hover:bg-violet-700"><Code2 size={16}/> See my work</a>
              <a href={routeFor("Contact")} onClick={(event) => handleNavigation(event, routeFor("Contact"))} className="hero-secondary-action inline-flex items-center gap-2 rounded-full border border-portfolio-line px-5 py-3 text-sm font-medium transition hover:border-portfolio-purple/40 hover:bg-portfolio-tint"><Mail size={16}/> Say hello</a>
              <a href={cvUrl} target="_blank" rel="noreferrer" className="hero-secondary-action inline-flex items-center gap-2 rounded-full border border-portfolio-line px-5 py-3 text-sm font-medium transition hover:border-portfolio-purple/40 hover:bg-portfolio-tint">
                <FileText size={16} aria-hidden="true"/> View CV
              </a>
            </div>
            <div className="mt-9 flex gap-4">
              <a href="https://github.com/MueidShahriar" target="_blank" rel="noreferrer" aria-label="GitHub profile" className="hero-social-link"><GitHubIcon size={17}/><span>GitHub</span></a>
              <a href="https://www.linkedin.com/in/mueid16" target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="hero-social-link"><LinkedInIcon size={17}/><span>LinkedIn</span></a>
              <a href={`mailto:${contactEmail}`} aria-label="Send email" className="hero-social-link"><Mail size={19} aria-hidden="true"/><span>Email</span></a>
            </div>
          </div>
          <div className="order-2 min-w-0 animate-float">
            <div className="hero-panel professional-profile-card rounded-3xl border border-portfolio-line bg-portfolio-tint p-4 shadow-2xl">
              <div className="profile-card-top">
                <span className="profile-card-name">MD. MUEID SHAHRIAR</span>
                <span className="profile-card-role">Frontend developer &amp; designer</span>
                <span className="profile-card-availability"><i aria-hidden="true"/>OPEN TO WORK</span>
              </div>
              <div className="hero-photo professional-photo"><img src={profileImage} alt="MD. Mueid Shahriar" decoding="async" fetchPriority="high" className="aspect-[4/5] w-full object-cover object-top"/><div className="profile-photo-caption"><span>BASED IN</span><strong>Bangladesh</strong></div></div>
              <div className="profile-specialisms" aria-label="Professional specialisms"><span><PanelsTopLeft size={15} aria-hidden="true"/> Frontend</span><span><Database size={15} aria-hidden="true"/> Systems</span><span><PenTool size={15} aria-hidden="true"/> UI/UX</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="credibility-strip" aria-label="Professional highlights">
        <div><strong>{String(projects.length + additionalProjects.length).padStart(2, "0")}</strong><span>Software projects</span></div>
        <div><strong>200+</strong><span>Blood donations</span></div>
        <div><strong>{__CERTIFICATE_COUNT__}+</strong><span>Certificates</span></div>
        <div><strong>09</strong><span>Clubs &amp; teams</span></div>
      </section>

      <section className="home-overview" aria-labelledby="home-overview-title">
        <div className="home-overview-heading">
          <div><p className="home-kicker">SELECTED WORK</p><h2 id="home-overview-title">Built for real people, solving real problems.</h2></div>
          <a href={routeFor("About")} onClick={(event) => handleNavigation(event, routeFor("About"))} className="home-about-link">More about me <ArrowUpRight size={15}/></a>
        </div>
        <div className="home-overview-grid">
          <a href={featuredProjectPath} onClick={(event) => handleNavigation(event, featuredProjectPath)} className="home-featured-card">
            <div className="home-featured-preview" aria-hidden="true">
              <div className="featured-preview-bar"><span><i/><i/><i/></span><small>{new URL(featuredProject.live).hostname}</small></div>
              <img src={featuredProject.previewImage} width="1280" height="648" alt="" loading="lazy" decoding="async"/>
            </div>
            <div className="home-featured-content"><span className="home-kicker">FEATURED PROJECT · LIVE</span><h3>{featuredProject.title}</h3><p>{featuredProject.description}</p><div className="home-featured-footer"><span>Read the case study</span><ArrowUpRight size={16}/></div></div>
          </a>
          <div className="home-side-cards">
            <a href={routeFor("Leadership")} onClick={(event) => handleNavigation(event, routeFor("Leadership"))} className="home-impact-card"><svg className="home-impact-wave" viewBox="0 0 190 130" fill="none" aria-hidden="true"><path d="M8 68h29l15-29 18 59 22-42 17 27h20l13-19 14 4 19-30"/><path d="M15 108h160"/><circle cx="52" cy="39" r="4"/><circle cx="92" cy="56" r="4"/><circle cx="143" cy="64" r="4"/></svg><div><span className="home-kicker">COMMUNITY IMPACT</span><strong>200<span>+</span></strong><p>Blood donations completed through BAUET Blood Donation Club.</p></div><Activity className="home-impact-icon" size={44}/><ArrowUpRight className="home-card-arrow" size={17}/></a>
            <a href={routeFor("Skills")} onClick={(event) => handleNavigation(event, routeFor("Skills"))} className="home-skills-card"><span className="home-skills-icon"><Layers3 size={18}/></span><div><span className="home-kicker">WHAT I USE</span><h3>React · Firebase · Node.js</h3><p>I focus on the frontend, with enough backend skills to ship the whole thing.</p></div><ArrowUpRight className="home-card-arrow" size={17}/></a>
          </div>
        </div>
      </section>

      <section className="home-expertise" aria-labelledby="home-expertise-title">
        <div className="home-expertise-heading">
          <div><p className="home-kicker">WHAT I DO</p><h2 id="home-expertise-title">Code, product sense and design.</h2></div>
          <p>I like being part of the whole journey: figuring out what people need, building it and then refining the small details until everything feels right.</p>
        </div>
        <div className="home-expertise-grid">
          <article><span className="expertise-index">01</span><span className="expertise-icon"><Code2 size={19}/></span><h3>Frontend Development</h3><p>I build clean, responsive interfaces from reusable components, so every button and state behaves the way you expect.</p><span className="expertise-stack">React · JavaScript · Tailwind CSS</span></article>
          <article><span className="expertise-index">02</span><span className="expertise-icon"><Database size={19}/></span><h3>Complete Features</h3><p>I handle login, real-time data, APIs and admin panels, which are the parts that make an app actually work.</p><span className="expertise-stack">Firebase · Node.js · REST APIs</span></article>
          <article><span className="expertise-index">03</span><span className="expertise-icon"><Palette size={19}/></span><h3>UI &amp; Visual Design</h3><p>I design layouts and visuals that are easy to read, consistent and pleasant to use.</p><span className="expertise-stack">UI/UX · Visual systems · Content design</span></article>
        </div>
      </section>

      <section className="home-profile" aria-labelledby="home-profile-title">
        <div className="home-profile-copy">
          <p className="home-kicker">A BIT ABOUT ME</p>
          <h2 id="home-profile-title">I think about more than just the code.</h2>
          <p>Design work and leading campus clubs taught me to look at the whole picture: who is using the product, what they are trying to get done and what has to happen behind the scenes. That shapes everything I build.</p>
          <a href={routeFor("About")} onClick={(event) => handleNavigation(event, routeFor("About"))} className="home-profile-link">Read my story</a>
        </div>
        <div className="home-process" aria-label="How I approach product work">
          <article><span>01</span><div><h3>Understand</h3><p>Figure out who it is for and what problem we are really solving before writing any code.</p></div></article>
          <article><span>02</span><div><h3>Build</h3><p>Make it responsive, reliable and easy to maintain later.</p></div></article>
          <article><span>03</span><div><h3>Polish</h3><p>Test it on real devices, smooth out the rough edges and keep improving.</p></div></article>
        </div>
      </section>
      </>}

      {page === "about" && <section id="about" className="section-wrap">
        <SectionHeading number="01" title="ABOUT"><h2 className="section-title">Developer, designer and team player.</h2></SectionHeading>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_.9fr]">
          <div className="space-y-5 text-base leading-7 text-portfolio-copy"><p>I’m a Computer Science and Engineering student at Bangladesh Army University of Engineering &amp; Technology (BAUET), now in my 8th semester.</p><p>Most of what I do is frontend development. I’ve built web and mobile apps with login systems, real-time databases, admin dashboards, charts, PDF generation and AI features.</p><p>I also do graphic and UI design, so while I’m building something, I’m usually thinking about how it should look and feel, too.</p><p>Outside of code, I’ve held roles in several university clubs and community groups. That’s where I learned to communicate clearly, work well with a team and get things done on time.</p></div>
          <div className="grid grid-cols-2 gap-3">{[[Code2,"Software Development"],[Smartphone,"Web & Mobile Development"],[Palette,"Graphics Design"],[Users,"Leadership"]].map(([I,t])=><div key={t} className="about-capability-card rounded-2xl border border-portfolio-line bg-portfolio-tint p-5 transition hover:-translate-y-1 hover:bg-portfolio-tint"><span className="about-capability-icon"><I size={18}/></span><h3 className="mt-8 text-sm font-medium">{t}</h3><span className="about-capability-line" aria-hidden="true"/></div>)}</div>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={cvUrl} target="_blank" rel="noreferrer" className="hero-secondary-action inline-flex items-center gap-2 rounded-full border border-portfolio-line px-5 py-3 text-sm font-medium transition hover:border-portfolio-purple/40 hover:bg-portfolio-tint">
            <FileText size={16} aria-hidden="true"/> View CV (PDF)
          </a>
          <a href={cvUrl} download className="hero-secondary-action inline-flex items-center gap-2 rounded-full border border-portfolio-line px-5 py-3 text-sm font-medium transition hover:border-portfolio-purple/40 hover:bg-portfolio-tint">
            <Download size={16} aria-hidden="true"/> Download CV
          </a>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-4">{[["3.30 / 4.00","CGPA"],["8th","Semester"],["2026","Graduating"],["200+","Blood donations"]].map(([v,l])=><div key={l} className="border-t border-portfolio-line pt-5"><div className="text-2xl font-semibold">{v}</div><div className="mt-1 text-xs text-portfolio-muted">{l}</div></div>)}</div>
      </section>}

      {page === "projects" && <section id="projects" className="section-wrap">
        <SectionHeading number="02" title="PROJECTS"><h2 className="section-title">Things I’ve built.</h2><p className="mt-5 max-w-2xl text-sm leading-6 text-portfolio-copy">Explore my web, mobile and desktop projects, including what I built, the decisions behind the work, and links to live sites and source code.</p></SectionHeading>
        <nav className="mb-8 flex flex-wrap gap-2" aria-label="Project sections">
          <a className="project-action" href="#case-studies">Case studies</a>
          <a className="project-action" href="#more-projects">More projects</a>
        </nav>
        <h3 id="case-studies" className="mb-5 text-2xl font-semibold tracking-tight">Case studies</h3>
        <nav className="project-study-links mb-5 flex flex-wrap gap-2" aria-label="Featured case studies">
          {flagshipProjects.map((project) => <a key={projectAnchor(project)} className="project-action" href={`#${projectAnchor(project)}`}>
            {project.shortTitle || project.title}<ArrowUpRight size={13} aria-hidden="true"/>
          </a>)}
        </nav>
        <div className="space-y-6">
          {projects.map((p) => <article id={projectAnchor(p)} key={p.number} className="project-card overflow-hidden rounded-3xl border border-portfolio-line bg-portfolio-tint">
            <div className="project-layout grid">
              <div className="project-preview-cell order-1 lg:order-2"><ProjectPreview project={p}/></div>
              <div className="project-details order-2 p-5 sm:p-6 lg:order-1 lg:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3"><span className="project-case-number">PROJECT {p.number}</span><span className="project-category">{p.category}</span></div>
                <h4 className="mt-4 text-xl font-semibold tracking-tight sm:text-2xl">{p.title}</h4>
                <p className="mt-3 text-sm leading-6 text-portfolio-copy">{p.description}</p>
                <dl className="project-case-grid">
                  <div><dt>MY ROLE</dt><dd>{p.role}</dd></div>
                  <div><dt>FOCUS</dt><dd>{p.focus}</dd></div>
                  <div><dt>STATUS</dt><dd>{p.delivery}</dd></div>
                </dl>
                {p.highlight && <div className="mt-4 rounded-xl border border-portfolio-purple/20 bg-portfolio-tint px-4 py-3"><span className="text-sm font-semibold text-portfolio-purple">{p.highlight}</span></div>}
                <div className="project-tags mt-4 flex flex-wrap gap-1.5">{p.technologies.slice(0, 6).map((technology) => <span key={technology} className="rounded-full border border-portfolio-line px-2.5 py-1 text-portfolio-copy">{technology}</span>)}{p.technologies.length > 6 && <span className="project-tag-more rounded-full border border-portfolio-line px-2.5 py-1 text-portfolio-copy" title={p.technologies.slice(6).join(", ")}>+{p.technologies.length - 6} more</span>}</div>
                <div className="project-actions mt-5 flex flex-wrap gap-2.5">
                  {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="project-action project-action-primary">Open live site <ExternalLink size={13}/></a>}
                  {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="project-action">View code <GitHubIcon size={14}/></a>}
                </div>
              </div>
            </div>
            {p.caseStudy && <CaseStudyDetails study={p.caseStudy}/>}
          </article>)}
        </div>
        <h3 id="more-projects" className="mb-5 mt-14 text-2xl font-semibold tracking-tight">More projects</h3>
        <RepositoryGrid items={additionalProjects}/>
        <a className="project-action mt-6" href="https://github.com/MueidShahriar" target="_blank" rel="noreferrer">More on my GitHub <GitHubIcon size={14}/></a>
      </section>}

      {page === "creative" && (
        <LazyPage key="creative" label="creative works">
          <CreativePage filter={filter} setFilter={setFilter}/>
        </LazyPage>
      )}
      {page === "certificates" && (
        <LazyPage key="certificates" label="certificates">
          <CertificatesPage
            certificateFilter={certificateFilter}
            setCertificateFilter={setCertificateFilter}
            certificateQuery={certificateQuery}
            setCertificateQuery={setCertificateQuery}
          />
        </LazyPage>
      )}

      {page === "skills" && <section id="skills" className="section-wrap">
        <SectionHeading number="04" title="TECHNOLOGY"><h2 className="section-title">Tools I work with.</h2><p className="mt-5 max-w-2xl text-sm leading-6 text-portfolio-copy">These are the languages, frameworks and apps I use to build, design and ship my work.</p></SectionHeading>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map(({ title, items }, index) => {
            const GroupIcon = skillGroupIcons[title] ?? Layers3;
            return <div key={title} className="skill-group-card rounded-2xl border border-portfolio-line p-6">
              <div className="skill-group-heading"><span className="skill-group-icon"><GroupIcon size={23} aria-hidden="true"/></span><span className="skill-group-index">0{index + 1}</span></div>
              <h3 className="mt-5 text-sm font-medium">{title}</h3>
              <div className="mt-5 flex flex-wrap gap-2">{items.map((skill) => <span key={skill} className="rounded-lg bg-portfolio-tint px-3 py-2 text-xs text-portfolio-copy">{skill}</span>)}</div>
            </div>;
          })}
        </div>
      </section>}
      {page === "experience" && <section id="experience" className="section-wrap">
        <SectionHeading number="05" title="EXPERIENCE"><h2 className="section-title">Where I’ve worked.</h2><p className="mt-5 max-w-2xl text-sm leading-6 text-portfolio-copy">I’ve gained hands-on industry experience in web development, e-commerce and digital content.</p></SectionHeading>
        <article className="experience-feature">
          <div className="experience-feature-art" aria-hidden="true"><svg viewBox="0 0 300 220" fill="none"><path d="M24 175h252M51 175V99h50v76M126 175V55h50v120M201 175V83h50v92"/><path className="experience-route" d="m38 76 68-38 56 29 93-44"/><circle cx="38" cy="76" r="6"/><circle cx="106" cy="38" r="6"/><circle cx="162" cy="67" r="6"/><circle cx="255" cy="23" r="7"/><path d="M64 118h23M64 132h23M139 81h24M139 96h24M214 106h24M214 121h24"/></svg></div>
          <div className="experience-feature-content"><div className="experience-feature-meta"><span><i aria-hidden="true"/> DEC 2025 - JAN 2026</span><span>INDUSTRIAL ATTACHMENT</span></div><h3>Intern <span>at</span> Ontek Horizon</h3><p>During this two-month industrial attachment, I worked on web development, e-commerce operations, digital marketing and content creation.</p><a href="https://ontek-horizon.vercel.app/" target="_blank" rel="noreferrer">Visit Ontek Horizon <ExternalLink size={14}/></a><div className="experience-toolset">{["Amazon EBS","Amazon FBA","Canva","Creative Content Creation","Digital Marketing","Web Development","E-commerce"].map((s)=><span key={s}>{s}</span>)}</div></div>
        </article>
      </section>}

      {page === "leadership" && <section id="leadership" className="section-wrap">
        <SectionHeading number="06" title="LEADERSHIP">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="section-title">Clubs, teams and community work.</h2>
            <div className="max-w-md">
              <p className="text-sm leading-6 text-portfolio-copy">I’ve taken on roles in campus clubs and community groups, mostly organizing people, running the digital side and helping wherever I’m needed.</p>
              <a className="leadership-profile-link mt-4" href="https://www.linkedin.com/in/mueid16" target="_blank" rel="noreferrer">See it on LinkedIn <ExternalLink size={14}/></a>
            </div>
          </div>
        </SectionHeading>
        <div className="leadership-overview">
          <div className="leadership-overview-copy"><span className="home-kicker">COMMUNITY IMPACT · BAUET BDC</span><p>Our club has arranged more than <strong>200 blood donations</strong> so far.</p><a href={routeFor("Projects")} onClick={(event) => handleNavigation(event, routeFor("Projects"))}>See the donor platform <ArrowUpRight size={14}/></a></div>
          <div className="leadership-overview-art" aria-hidden="true"><svg viewBox="0 0 340 130" fill="none"><path d="M4 102h55l28-52 30 64 40-80 36 58 38-24 36 34h68"/><path d="M6 119h328M45 86v33M88 50v69M157 34v85M229 58v61M267 92v27"/><circle cx="87" cy="50" r="5"/><circle cx="157" cy="34" r="6"/><circle cx="231" cy="58" r="5"/><circle cx="267" cy="92" r="4"/><path d="M157 43c-11-10-25 6 0 25 25-19 11-35 0-25Z"/></svg></div>
          <div className="leadership-overview-stats"><span><strong>09</strong> organizations</span><span><strong>16</strong> roles</span><span><strong>200+</strong> donations</span></div>
        </div>

        <div className="leadership-list-heading"><div><span className="home-kicker">WHERE I’VE BEEN INVOLVED</span><h3>Roles by organization</h3></div><span className="leadership-list-count">09 ORGANIZATIONS</span></div>
        <div className="linkedin-experience-list">
          {leadershipColumns.map((organizations, columnIndex) => <div className="linkedin-experience-column" key={columnIndex}>
            {organizations.map((organization, index) => (
              <LeadershipOrganizationCard key={organization.name} organization={organization} number={columnIndex * leadershipColumnSize + index + 1}/>
            ))}
          </div>)}
        </div>

        <div className="leadership-list-heading additional-service-heading"><div><span className="home-kicker">VOLUNTEERING · SERVICE</span><h3>Volunteering and more</h3></div><span className="leadership-list-count">04 ENTRIES</span></div>
        <div className="additional-service-list">
          {additionalService.map((entry, index) => <article className="additional-service-entry" key={entry.organization}>
            <span className="additional-service-number">{String(index + 1).padStart(2, "0")}</span><div><p className="additional-service-period">{entry.period}</p><h4>{entry.role}</h4><p className="additional-service-org">{entry.organization}</p><p className="additional-service-description">{entry.description}</p>{entry.media?.length > 0 && <LeadershipMedia items={entry.media}/>}</div>
          </article>)}
        </div>
      </section>}

      {page === "education" && <section id="education" className="section-wrap">
        <SectionHeading number="07" title="EDUCATION"><h2 className="section-title">Education.</h2><p className="mt-5 max-w-2xl text-sm leading-6 text-portfolio-copy">I studied science throughout school and now I’m studying Computer Science and Engineering at university.</p></SectionHeading>
        <div className="education-timeline space-y-0 border-l border-portfolio-line pl-6">{[
          ["B.Sc. in Computer Science & Engineering","Bangladesh Army University of Engineering & Technology (BAUET)","CGPA: 3.30 / 4.00 · 8th Semester · Expected Graduation: 31 December 2026"],
          ["Higher Secondary Certificate","Kurigram Government College","Science · Dinajpur Board · GPA: 5.00 · 2020"],
          ["Secondary School Certificate","Kurigram Government High School","Science · Dinajpur Board · GPA: 5.00 · 2018"]
        ].map(([d,i,m],index)=><div key={d} className="education-entry relative pb-10"><span className="absolute -left-[29px] top-1 h-3 w-3 rounded-full border-2 border-white bg-violet-300"/><span className="education-index">0{index+1}</span><h3 className="text-xl font-semibold">{d}</h3><p className="mt-2 text-sm text-portfolio-ink">{i}</p><p className="mt-1 text-sm text-portfolio-muted">{m}</p></div>)}</div>
      </section>}

      {page === "skills" && <section className="section-wrap pt-0"><div className="flex flex-wrap gap-x-8 gap-y-4 border-y border-portfolio-line py-8 text-sm text-portfolio-copy">{["Software Engineering","Web Development","Mobile Development","Artificial Intelligence","UI/UX","Graphics Design","Digital Products","Creative Technology"].map(x=><span key={x}>{x}</span>)}</div></section>}

      {(page === "contact" || page === "home") && <section id="contact" className="section-wrap pb-20"><div className="contact-panel rounded-3xl border border-portfolio-line bg-portfolio-tint p-7 sm:p-12"><div className="contact-graphic-wrap" aria-hidden="true"><svg className="contact-graphic" viewBox="0 0 220 160" fill="none"><path className="contact-flight" d="m8 122 61-12M65 106l38-57 80-31-34 83-57 38 11-34-38-2Z"/><path className="contact-fold" d="m65 106 70 23 14-46M103 49l31 80"/><path className="contact-flight" d="M26 38h34M14 56h28M33 74h21"/></svg></div><div className="contact-content grid gap-12 lg:grid-cols-[.9fr_1.1fr]"><div><p className="text-xs tracking-[.2em] text-portfolio-purple">CONTACT</p><h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">Let’s build something together.</h2><p className="mt-5 max-w-md text-sm leading-6 text-portfolio-copy">Have a project, an internship or just an idea? I’d love to hear about it. Drop me a message, or reach me on WhatsApp or LinkedIn.</p><div className="contact-details mt-8 grid gap-4 text-sm"><ContactEmail/><a className="contact-detail" href="tel:+8801712460423"><Phone size={17} aria-hidden="true"/><span>+8801712-460423</span></a><p className="contact-detail"><MapPin size={17} aria-hidden="true"/><span>Kurigram, Bangladesh</span></p></div><div className="contact-socials mt-6 flex flex-wrap gap-3"><a className="contact-social" href="https://wa.me/8801712460423" target="_blank" rel="noreferrer"><MessageCircle size={16} aria-hidden="true"/><span>WhatsApp</span><ArrowUpRight size={14} aria-hidden="true"/></a><a className="contact-social" href="https://www.linkedin.com/in/mueid16" target="_blank" rel="noreferrer"><LinkedInIcon size={16}/><span>LinkedIn</span><ArrowUpRight size={14} aria-hidden="true"/></a></div></div>
        <form onSubmit={handleContactSubmit} className="space-y-4"><label className="sr-only" htmlFor="contact-name">Name</label><input id="contact-name" name="name" autoComplete="name" required placeholder="Your name" className="field"/><label className="sr-only" htmlFor="contact-email">Email</label><input id="contact-email" name="email" autoComplete="email" required type="email" placeholder="Your email" className="field"/><label className="sr-only" htmlFor="contact-subject">Subject</label><input id="contact-subject" name="subject" required placeholder="What’s it about?" className="field"/><label className="sr-only" htmlFor="contact-message">Message</label><textarea id="contact-message" name="message" required placeholder="Tell me a bit about it" rows="6" className="field resize-none"/><button type="submit" className="inline-flex items-center gap-2 rounded-full bg-violet-800 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-950/15 transition hover:scale-[1.01] hover:bg-violet-700">Write email <Mail size={16}/></button><p className="text-xs text-portfolio-muted">This opens your email app with everything filled in.</p></form>
      </div></div></section>}
    </main>
    {page === "home" && <PortfolioChatbot />}
    <BackToTop page={page}/>
    <VisitorStats page={page}/>
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-cta">
          <div><span className="site-footer-eyebrow">SAY HELLO</span><h2>Let’s build something useful.</h2><p>I’m open to frontend work, software projects, internships and collaborations.</p></div>
          <a href="mailto:mueidshahriar_cse1616@std.bauet.ac.bd" className="site-footer-email"><Mail size={18} aria-hidden="true"/> Send me an email</a>
        </div>
        <div className="site-footer-main">
          <div className="site-footer-intro">
            <a href="/" onClick={(event) => handleNavigation(event, "/")} className="site-footer-brand"><span className="site-footer-mark"><Code2 size={19} aria-hidden="true"/></span><span>MD. Mueid Shahriar<small>Frontend Developer &amp; Designer</small></span></a>
            <p>I design and build web and mobile apps that make everyday work a little easier.</p>
            <span className="site-footer-location"><MapPin size={15} aria-hidden="true"/> Kurigram, Bangladesh</span>
          </div>
          <nav className="site-footer-links" aria-label="Explore portfolio"><h3>Explore</h3>{["About", "Projects", "Skills", "Experience", "Creative", "Leadership", "Education", "Certificates"].map((item) => <a key={item} href={routeFor(item)} onClick={(event) => handleNavigation(event, routeFor(item))}>{item}</a>)}</nav>
          <nav className="site-footer-links site-footer-connect" aria-label="Connect with me"><h3>Connect</h3><a href={routeFor("Contact")} onClick={(event) => handleNavigation(event, routeFor("Contact"))}>Contact page</a><a href="mailto:mueidshahriar_cse1616@std.bauet.ac.bd">Email</a><a href="https://github.com/MueidShahriar" target="_blank" rel="noreferrer">GitHub</a><a href="https://www.linkedin.com/in/mueid16" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://wa.me/8801712460423" target="_blank" rel="noreferrer">WhatsApp</a></nav>
        </div>
        <div className="site-footer-bottom"><span>© {new Date().getFullYear()} MD. Mueid Shahriar. All rights reserved.</span></div>
      </div>
    </footer>
  </div>
}
export default App;
