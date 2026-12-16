import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUp, ArrowUpRight, Menu, X, Mail, Phone, MapPin, MessageCircle, Code2, Smartphone, Palette, Users, ExternalLink, Activity, Layers3, Search, Command, Award, Bot, Database, Sparkles, Eye, Globe, TrendingUp, Send, FileText, Download
} from "lucide-react";
import { additionalProjects, projects } from "./data/projects";
import { skillGroups } from "./data/skills";
import { creativeWorks } from "./data/creativeWorks";
import { certificates } from "./data/certificates";
import { additionalService, leadershipOrganizations } from "./data/leadership";
import profileImage from "../img/mueid.jpeg";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./BrandIcons";

const cvUrl = `${import.meta.env.BASE_URL}md-mueid-shahriar-cv.pdf`;
const nav = ["Home","About","Projects","Creative","Skills","Experience","Leadership","Education","Certificates","Contact"];
const desktopNav = nav.filter((item) => item !== "Contact");
const certificateCategories = ["All", "AI & Technology", "Development", "Data & Analytics", "Design", "Leadership & Recognition"];
const skillGroupIcons = [Code2, Layers3, Smartphone, Users, Activity, Palette, Command];
const routeFor = (label) => label === "Home" ? "/" : `/pages/${label.toLowerCase()}.html`;
const thumbFor = (path) => /^\/(designs|certificates)\/[^/]+\.(png|jpe?g|webp)$/i.test(path || "") ? path.replace(/^\/(designs|certificates)\/([^/]+)\.\w+$/, "/$1/thumbs/$2.webp") : path;
const projectAnchor = (project) => `project-${project.number || project.github.split("/").pop().toLowerCase()}`;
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
        <nav aria-label="Main navigation" className="desktop-nav hidden items-center gap-0 xl:flex">
          {desktopNav.map((item) => <a key={item} href={routeFor(item)} onClick={(event) => onNavigate(event, routeFor(item))} aria-current={page === item.toLowerCase() ? "page" : undefined} className={`nav-link ${page === item.toLowerCase() ? "is-active" : ""}`}>{item}</a>)}
        </nav>
        <div className="nav-actions hidden items-center gap-2 xl:flex">
          <a href={routeFor("Contact")} onClick={(event) => onNavigate(event, routeFor("Contact"))} className="nav-connect rounded-full border border-white/15 px-4 py-2 text-xs font-medium transition hover:border-white/30 hover:bg-white/5"><Mail size={14}/> Let's talk</a>
        </div>
        <div className="mobile-header-actions flex items-center gap-2 xl:hidden"><a href={routeFor("Contact")} onClick={(event) => onNavigate(event, routeFor("Contact"))} className="nav-connect-mobile" aria-label="Contact"><Mail size={16} aria-hidden="true"/><span className="nav-connect-label">Contact</span></a><button aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-navigation" className="menu-toggle" onClick={() => setOpen(!open)}>{open ? <X size={17}/> : <Menu size={17}/>}</button></div>
      </div>
      {open && <nav id="mobile-navigation" aria-label="Mobile navigation" className="mobile-nav grid grid-cols-1 gap-2 sm:grid-cols-2 xl:hidden">
        {nav.map((item) => <a key={item} onClick={(event) => { setOpen(false); onNavigate(event, routeFor(item)); }} href={routeFor(item)} aria-current={page === item.toLowerCase() ? "page" : undefined} className={`mobile-nav-link ${page === item.toLowerCase() ? "is-active" : ""}`}>{item}<ArrowUpRight size={13}/></a>)}
      </nav>}
    </header>
  );
}

function PageArtwork({ number }) {
  const artwork = {
    "01": <><rect className="art-panel" x="34" y="22" width="112" height="136" rx="15"/><path d="M49 43h30M49 52h22M49 137h25"/><circle className="art-soft-fill" cx="108" cy="70" r="20"/><path className="art-soft-fill" d="M72 130c3-22 16-34 36-34s33 12 36 34"/><path d="M100 68c4-5 11-5 16 0M104 77h8"/><path d="m30 35-8 8 8 8M150 125l8 8-8 8"/></>,
    "02": <><path className="art-soft-fill" d="m31 53 63-31 54 23-63 32z"/><path d="m31 53 54 24v62l-54-25zM85 77l63-32v61l-63 33z"/><path d="m43 59 42 19 49-25M49 76l26 12M49 87l26 12M98 88l38-19M98 101l38-19M98 114l25-13"/><path d="m124 128 18 9-20 8"/></>,
    "03": <><path className="art-soft-fill" d="M91 26c-35 0-63 25-63 57 0 30 22 53 48 53h10c7 0 11-8 7-14-5-7-2-14 7-14h14c21 0 37-15 37-36 0-25-27-46-60-46Z"/><circle className="art-cutout" cx="63" cy="64" r="7"/><circle className="art-cutout" cx="89" cy="51" r="7"/><circle className="art-cutout" cx="114" cy="62" r="7"/><circle className="art-cutout" cx="68" cy="91" r="7"/><path d="m111 126 30-48 10 7-30 48-16 8z"/><path d="m111 126 10 7"/></>,
    "04": <><path d="M28 145h126M35 145V93h17v52M63 145V69h17v76M91 145V84h17v61M119 145V46h17v99"/><path className="art-soft-fill" d="m34 76 33-27 30 12 35-35 16 9-46 43-32-12-29 24z"/><path d="m34 76 33-27 30 12 35-35 16 9-46 43-32-12-29 24z"/><circle className="art-node" cx="132" cy="26" r="4"/></>,
    "05": <><path d="M28 136h124M43 137V48M89 137V76M137 137V35"/><path className="art-route" d="M43 101c19 0 20-34 42-34s18 39 39 39 20-47 36-47"/><circle className="art-node" cx="43" cy="101" r="5"/><circle className="art-node" cx="85" cy="67" r="5"/><circle className="art-node" cx="124" cy="106" r="5"/><circle className="art-node" cx="160" cy="59" r="5"/><path d="M34 35h24v20H34zM80 62h18v18H80zM128 21h18v18h-18z"/></>,
    "06": <><path d="m90 80-45-36M90 80l48-41M90 80l-54 40M90 80l54 43M90 80V25"/><path className="art-soft-fill" d="M68 78c0-13 10-23 22-23s22 10 22 23-10 23-22 23-22-10-22-23Z"/><circle className="art-node" cx="45" cy="42" r="8"/><circle className="art-node" cx="140" cy="38" r="8"/><circle className="art-node" cx="33" cy="123" r="8"/><circle className="art-node" cx="151" cy="128" r="8"/><circle className="art-node" cx="90" cy="22" r="8"/><path d="M70 133h40M77 143h26"/></>,
    "07": <><path className="art-soft-fill" d="m22 56 66-26 69 26-67 28z"/><path d="m22 56 68 28v12L22 68zM157 56 90 84v12l67-28z"/><path d="m45 70 1 31c25 18 53 18 88 0V70M90 84v13"/><path d="M48 111c26 15 51 15 86 0M77 119l13 7 13-7"/><path d="M155 57v39M151 96h8"/></>,
    "08": <><path className="art-soft-fill" d="M54 24h55l28 28v98H54z"/><path d="M109 24v30h28M68 73h53M68 86h45M68 99h40"/><path className="art-panel" d="m117 119 9 9 17-20 9 8-25 29-18-18z"/><circle cx="76" cy="126" r="5"/><path d="m36 39-9 9 9 9M153 45l9 9-9 9"/></>
  }[number];

  return <svg viewBox="0 0 180 180" fill="none" aria-hidden="true">{artwork}</svg>;
}

function SectionHeading({number, title, children}) {
  return <div className="page-heading mb-12">
    <div className="page-heading-copy"><p className="mb-4 text-xs font-medium tracking-[0.25em] text-violet-300">{number} - {title}</p>{children}</div>
    <div className={`page-heading-art page-heading-art-${number}`} aria-hidden="true">
      <PageArtwork number={number}/>
    </div>
  </div>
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
    {items.map((project) => <article id={projectAnchor(project)} key={project.github} className="project-card flex min-w-0 scroll-mt-28 flex-col items-start rounded-2xl border border-white/10 bg-white/[0.025] p-4 sm:p-5">
      {project.category && <p className="mb-2 text-[10px] tracking-[.15em] text-violet-300">{project.category}</p>}
      <h4 className="text-lg font-semibold tracking-tight">{project.title}</h4>
      <p className="mb-4 mt-1.5 text-sm leading-6 text-zinc-400">{project.description}</p>
      {project.technologies && <div className="mb-4 flex flex-wrap gap-1.5">{project.technologies.map((technology) => <span key={technology} className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-zinc-400">{technology}</span>)}</div>}
      <div className="mt-auto flex flex-wrap gap-2.5">
        {project.live && <a href={project.live} target="_blank" rel="noreferrer" aria-label={`Open the live ${project.title}`} className="project-action project-action-primary">View live <ExternalLink size={13} aria-hidden="true"/></a>}
        <a href={project.github} target="_blank" rel="noreferrer" aria-label={`View ${project.title} on GitHub`} className="project-action">View on GitHub <GitHubIcon size={14}/></a>
      </div>
    </article>)}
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

function createPageViewId() {
  return window.crypto?.randomUUID?.() || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`;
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

  const count = (value) => Number.isFinite(Number(value)) ? new Intl.NumberFormat().format(Number(value)) : "-";

  return <section className="visitor-stats-wrap" aria-labelledby="visitor-stats-title">
    <div className="visitor-stats-panel">
      <div className="visitor-stats-heading">
        <h2 id="visitor-stats-title"><i aria-hidden="true"/>PAGE VISITS</h2>
        <div className="visitor-stats-meta">
          <span
            className={`visitor-stats-status is-${writeIssue || connection}`}
            aria-live="polite"
            title={writeIssue === "auth-setup" ? "Enable Anonymous sign-in and authorize this website domain in Firebase Authentication." : writeIssue ? "Firebase Realtime Database rejected the visitor counter write." : undefined}
          >
            <i aria-hidden="true"/>{writeIssue === "auth-setup" ? "AUTH SETUP" : writeIssue === "write-blocked" ? "WRITE BLOCKED" : connection === "connected" ? "LIVE" : connection === "connecting" ? "CONNECTING" : "UNAVAILABLE"}
          </span>
          <span><strong>{count(stats?.onlineNow)}</strong> online now</span>
          <span><strong>{count(stats?.currentPageOnline)}</strong> on this page</span>
        </div>
      </div>
      <div className="visitor-stats-summary">
        <article className="visitor-stat-card"><span className="visitor-stat-icon"><Eye size={17}/></span><div><span className="visitor-stat-label">THIS PAGE</span><strong>{count(stats?.pageViews)}</strong></div></article>
        <article className="visitor-stat-card"><span className="visitor-stat-icon"><Globe size={17}/></span><div><span className="visitor-stat-label">WEBSITE</span><strong>{count(stats?.totalViews)}</strong></div></article>
        <article className="visitor-stat-card"><span className="visitor-stat-icon"><TrendingUp size={17}/></span><div><span className="visitor-stat-label">TODAY</span><strong>{count(stats?.todayViews)}</strong></div></article>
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
    if (anchor) anchor.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: "auto" });
  }, [page]);
  const navigateTo = (path) => {
    if (window.location.pathname + window.location.hash !== path) window.history.pushState({}, "", path);
    setPage(currentPage());
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const handleNavigation = (event, path) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigateTo(path);
  };
  const categories = useMemo(() => ["All", ...new Set(creativeWorks.map(work => work.category))], []);
  const filtered = useMemo(() => filter === "All" ? creativeWorks : creativeWorks.filter(w => w.category === filter), [filter]);
  const visibleCertificates = useMemo(() => {
    const query = certificateQuery.trim().toLowerCase();
    return certificates.filter((certificate) => {
      const matchesCategory = certificateFilter === "All" || certificate.category === certificateFilter;
      const searchText = `${certificate.title} ${certificate.issuer} ${certificate.category} ${certificate.credentialId || ""}`.toLowerCase();
      return matchesCategory && searchText.includes(query);
    });
  }, [certificateFilter, certificateQuery]);
  const handleContactSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(data.get("subject"));
    const body = encodeURIComponent(`Hi Mueid,\n\n${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}`);
    window.location.href = `mailto:mueidshahriar_cse1616@std.bauet.ac.bd?subject=${subject}&body=${body}`;
  };

  return <div className={`site-shell page-${page} min-h-screen bg-[#0b0712] text-zinc-100`}>
    <div ref={cursorLight} className="cursor-light" aria-hidden="true"/>
    <Navbar page={page} onNavigate={handleNavigation}/>
    <main>
      {page === "home" && <>
      <section id="home" className="relative overflow-hidden">
        <div className="hero-grid absolute inset-0 -z-10"/>
        <div className="hero-glow absolute inset-0 -z-10"/>
        <div className="hero-graphic" aria-hidden="true"><svg viewBox="0 0 600 600" fill="none"><path className="hero-chart-grid" d="M70 120h470M70 220h470M70 320h470M70 420h470M170 70v400M270 70v400M370 70v400M470 70v400"/><path className="hero-chart-area" d="M76 407 158 360l72 22 83-115 77 54 87-142 77 34v257H76Z"/><path className="hero-chart-line" d="m76 407 82-47 72 22 83-115 77 54 87-142 77 34"/><path className="hero-chart-bars" d="M117 470V430M207 470v-58M297 470v-78M387 470v-99M477 470V235"/><circle className="hero-chart-point" cx="477" cy="213" r="9"/><circle className="hero-chart-point" cx="313" cy="267" r="6"/><circle className="hero-chart-point" cx="230" cy="382" r="5"/></svg></div>
        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 pb-12 lg:grid-cols-[1.08fr_.92fr] lg:gap-16 lg:px-8 lg:pb-16">
          <div className="order-1 min-w-0 animate-rise">
            <p className="hero-eyebrow">FRONTEND DEVELOPER &amp; DESIGNER</p>
            <h1 className="hero-title max-w-4xl text-5xl font-semibold leading-[.96] tracking-[-.05em] sm:text-6xl lg:text-[4.6rem]">I design and build apps that make <span>everyday work easier.</span></h1>
            <p className="hero-intro mt-7 max-w-2xl text-base leading-7 text-zinc-400">Hi, I’m <strong>MD. Mueid Shahriar</strong>, a frontend developer and designer. I study CSE at BAUET and I love turning messy, real-life problems into simple web and mobile apps. I mostly work with React, Firebase and Node.js and I care a lot about how things look and feel.</p>
            <div className="hero-stack" aria-label="Core technology stack"><span>React</span><span>JavaScript</span><span>Firebase</span><span>Node.js</span><span>Tailwind CSS</span></div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={routeFor("Projects")} onClick={(event) => handleNavigation(event, routeFor("Projects"))} className="hero-primary-action inline-flex items-center gap-2 rounded-full bg-violet-800 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-950/40 transition hover:scale-[1.02] hover:bg-violet-700"><Code2 size={16}/> See my work</a>
              <a href={routeFor("Contact")} onClick={(event) => handleNavigation(event, routeFor("Contact"))} className="hero-secondary-action inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-medium transition hover:border-white/30 hover:bg-white/5"><Mail size={16}/> Say hello</a>
              <a href={cvUrl} target="_blank" rel="noreferrer" className="hero-secondary-action inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-medium transition hover:border-white/30 hover:bg-white/5">
                <FileText size={16} aria-hidden="true"/> View CV
              </a>
            </div>
            <div className="mt-9 flex gap-4">
              <a href="https://github.com/MueidShahriar" target="_blank" rel="noreferrer" aria-label="GitHub profile" className="hero-social-link"><GitHubIcon size={17}/><span>GitHub</span></a>
              <a href="https://www.linkedin.com/in/mueid16" target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="hero-social-link"><LinkedInIcon size={17}/><span>LinkedIn</span></a>
              <a href="mailto:mueidshahriar_cse1616@std.bauet.ac.bd" aria-label="Send email" className="hero-social-link"><MailIcon size={17}/><span>Email</span></a>
            </div>
          </div>
          <div className="order-2 min-w-0 animate-float">
            <div className="hero-panel professional-profile-card rounded-3xl border border-white/10 bg-white/[0.025] p-4 shadow-2xl">
              <div className="profile-card-top"><div><span>MD. MUEID SHAHRIAR</span><p>Frontend developer &amp; designer</p></div><span className="profile-card-availability"><i/> OPEN TO WORK</span></div>
              <div className="hero-photo professional-photo"><img src={profileImage} alt="MD. Mueid Shahriar" decoding="async" fetchPriority="high" className="aspect-[4/5] w-full object-cover object-top"/><div className="profile-photo-caption"><span>BASED IN</span><strong>Bangladesh</strong></div></div>
              <div className="profile-specialisms" aria-label="Professional specialisms"><span><Code2 size={15}/> Frontend</span><span><Database size={15}/> Systems</span><span><Palette size={15}/> UI/UX</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="credibility-strip" aria-label="Professional highlights">
        <div><strong>{String(projects.length + additionalProjects.length).padStart(2, "0")}</strong><span>Software projects</span></div>
        <div><strong>200+</strong><span>Blood donations</span></div>
        <div><strong>{certificates.length}+</strong><span>Certificates</span></div>
        <div><strong>09</strong><span>Clubs &amp; teams</span></div>
      </section>

      <section className="home-overview" aria-labelledby="home-overview-title">
        <div className="home-overview-heading">
          <div><p className="home-kicker">SELECTED WORK</p><h2 id="home-overview-title">Built for real people, solving real problems.</h2></div>
          <a href={routeFor("About")} onClick={(event) => handleNavigation(event, routeFor("About"))} className="home-about-link">More about me <ArrowUpRight size={15}/></a>
        </div>
        <div className="home-overview-grid">
          <a href={routeFor("Projects")} onClick={(event) => handleNavigation(event, routeFor("Projects"))} className="home-featured-card">
            <div className="home-featured-preview" aria-hidden="true">
              <div className="featured-preview-bar"><span><i/><i/><i/></span><small>blood-donation-community.vercel.app</small></div>
              <div className="featured-preview-body">
                <div className="featured-preview-nav"><img src="/logos/bauet-bdc-compact.webp" alt="" loading="lazy" decoding="async"/><span>BAUET BDC</span><i/></div>
                <div className="featured-preview-heading"><div><small>COMMUNITY DASHBOARD</small><strong>Donor activity</strong></div><span>LIVE</span></div>
                <div className="featured-preview-stats"><span><strong>200+</strong><small>Donations</small></span><span><strong>24/7</strong><small>Access</small></span><span><strong>Live</strong><small>Firebase data</small></span></div>
                <div className="featured-preview-chart"><i/><i/><i/><i/><i/><i/><i/></div>
              </div>
            </div>
            <div className="home-featured-content"><span className="home-kicker">FEATURED PROJECT · LIVE</span><h3>{projects[0].title}</h3><p>{projects[0].description}</p><div className="home-featured-footer"><span>See how I built it</span><ArrowUpRight size={16}/></div></div>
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

      <section id="about" className={`section-wrap ${page === "about" ? "" : "hidden"}`}>
        <SectionHeading number="01" title="ABOUT"><h2 className="section-title">Developer, designer and team player.</h2></SectionHeading>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_.9fr]">
          <div className="space-y-5 text-base leading-7 text-zinc-400"><p>I’m a Computer Science and Engineering student at Bangladesh Army University of Engineering &amp; Technology (BAUET), now in my 8th semester.</p><p>Most of what I do is frontend development. I’ve built web and mobile apps with login systems, real-time databases, admin dashboards, charts, PDF generation and AI features.</p><p>I also do graphic and UI design, so while I’m building something, I’m usually thinking about how it should look and feel, too.</p><p>Outside of code, I’ve held roles in several university clubs and community groups. That’s where I learned to communicate clearly, work well with a team and get things done on time.</p></div>
          <div className="grid grid-cols-2 gap-3">{[[Code2,"Software Development"],[Smartphone,"Web & Mobile Development"],[Palette,"Graphics Design"],[Users,"Leadership"]].map(([I,t])=><div key={t} className="about-capability-card rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition hover:-translate-y-1 hover:bg-white/[0.04]"><span className="about-capability-icon"><I size={18}/></span><h3 className="mt-8 text-sm font-medium">{t}</h3><span className="about-capability-line" aria-hidden="true"/></div>)}</div>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={cvUrl} target="_blank" rel="noreferrer" className="hero-secondary-action inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-medium transition hover:border-white/30 hover:bg-white/5">
            <FileText size={16} aria-hidden="true"/> View CV (PDF)
          </a>
          <a href={cvUrl} download className="hero-secondary-action inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-medium transition hover:border-white/30 hover:bg-white/5">
            <Download size={16} aria-hidden="true"/> Download CV
          </a>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-4">{[["3.30 / 4.00","CGPA"],["8th","Semester"],["2026","Graduating"],["200+","Blood donations"]].map(([v,l])=><div key={l} className="border-t border-white/10 pt-5"><div className="text-2xl font-semibold">{v}</div><div className="mt-1 text-xs text-zinc-500">{l}</div></div>)}</div>
      </section>

      <section id="projects" className={`section-wrap ${page === "projects" ? "" : "hidden"}`}>
        <SectionHeading number="02" title="PROJECTS"><h2 className="section-title">Things I’ve built.</h2><p className="mt-5 max-w-2xl text-sm leading-6 text-zinc-400">These are the web, mobile and desktop apps I’ve made. Several of them are live, so you can try them right here on the page.</p></SectionHeading>
        <nav className="mb-8 flex flex-wrap gap-2" aria-label="Project sections">
          <a className="project-action" href="#case-studies">Case studies</a>
          <a className="project-action" href="#more-projects">More projects</a>
        </nav>
        <h3 id="case-studies" className="mb-5 scroll-mt-28 text-2xl font-semibold tracking-tight">Case studies</h3>
        <div className="space-y-6">
          {projects.map((p) => <article id={projectAnchor(p)} key={p.number} className="project-card scroll-mt-28 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02]">
            <div className="project-layout grid lg:grid-cols-[.82fr_1.18fr]">
              <div className="project-preview-cell order-1 lg:order-2"><ProjectPreview project={p}/></div>
              <div className="project-details order-2 p-5 sm:p-6 lg:order-1 lg:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3"><span className="project-case-number">PROJECT {p.number}</span><span className="text-[10px] tracking-[.15em] text-violet-300">{p.category}</span></div>
                <h4 className="mt-4 text-xl font-semibold tracking-tight sm:text-2xl">{p.title}</h4>
                <p className="mt-3 text-sm leading-6 text-zinc-400">{p.description}</p>
                <dl className="project-case-grid">
                  <div><dt>MY ROLE</dt><dd>{p.role}</dd></div>
                  <div><dt>FOCUS</dt><dd>{p.focus}</dd></div>
                  <div><dt>STATUS</dt><dd>{p.delivery}</dd></div>
                </dl>
                {p.highlight && <div className="mt-4 rounded-xl border border-violet-300/15 bg-violet-300/5 px-4 py-3"><span className="text-sm font-semibold text-violet-200">{p.highlight}</span></div>}
                <div className="project-tags mt-4 flex flex-wrap gap-1.5">{p.technologies.slice(0, 6).map((technology) => <span key={technology} className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-zinc-400">{technology}</span>)}{p.technologies.length > 6 && <span className="project-tag-more rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-zinc-400" title={p.technologies.slice(6).join(", ")}>+{p.technologies.length - 6} more</span>}</div>
                <div className="project-actions mt-5 flex flex-wrap gap-2.5">
                  {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="project-action project-action-primary">Open live site <ExternalLink size={13}/></a>}
                  {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="project-action">View code <GitHubIcon size={14}/></a>}
                </div>
              </div>
            </div>
          </article>)}
        </div>
        <h3 id="more-projects" className="mb-5 mt-14 scroll-mt-28 text-2xl font-semibold tracking-tight">More projects</h3>
        <RepositoryGrid items={additionalProjects}/>
        <a className="project-action mt-6" href="https://github.com/MueidShahriar" target="_blank" rel="noreferrer">More on my GitHub <GitHubIcon size={14}/></a>
      </section>

      <section id="creative" className={`section-wrap ${page === "creative" ? "" : "hidden"}`}>
        <SectionHeading number="03" title="CREATIVE WORKS"><h2 className="section-title">Design work for clubs, events and causes.</h2><p className="mt-5 max-w-2xl text-sm leading-6 text-zinc-400">Here are {creativeWorks.length} pieces I’ve designed, including logos, event posters, social media posts and frames. Click or tap any of them to see the full version.</p></SectionHeading>
        <div className="mb-7 flex flex-wrap gap-2" aria-label="Filter creative work">{categories.map(category=><button key={category} onClick={()=>setFilter(category)} aria-pressed={filter===category} className={`creative-filter rounded-full border px-4 py-2 text-xs transition ${filter===category?"is-active":""}`}>{category}</button>)}</div>
        <div className="creative-grid grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">{filtered.map((work,index)=><article key={work.driveId || work.title} className="creative-card group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025]"><a className="creative-preview-link" href={work.source} target="_blank" rel="noreferrer" aria-label={work.driveId ? `Open ${work.title} in Google Drive` : `Open original artwork: ${work.title}`}><div className="creative-preview"><img src={thumbFor(work.image)} alt={`${work.title} preview`} loading="lazy" decoding="async"/><span className="creative-format">{work.format}</span></div></a><div className="creative-card-body"><div className="creative-card-meta"><span>{work.category}</span><span>{String(index+1).padStart(2,"0")}</span></div><h3>{work.title}</h3><p>{work.description}</p><a className="creative-original-link" href={work.source} target="_blank" rel="noreferrer">{work.driveId ? "View full" : work.format.startsWith("PDF") ? "Open PDF" : "View full"} <ExternalLink size={14}/></a></div></article>)}</div>
      </section>

      <section id="certificates" className={`section-wrap ${page === "certificates" ? "" : "hidden"}`}>
        <SectionHeading number="08" title="CERTIFICATIONS">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div><h2 className="section-title">Courses and certificates.</h2><p className="mt-5 max-w-2xl text-sm leading-6 text-zinc-400">Here’s what I’ve been learning outside class, from web development and data to design and AI.</p></div>
            <div className="certificate-total"><Award size={18}/><span><strong>{certificates.length}</strong> certificates</span></div>
          </div>
        </SectionHeading>
        <div className="certificate-overview" aria-label="Certificate category totals">
          {certificateCategories.slice(1).map((category) => {
            const CategoryIcon = category === "AI & Technology" ? Bot : category === "Development" ? Code2 : category === "Design" ? Sparkles : category === "Leadership & Recognition" ? Award : Database;
            const count = certificates.filter((certificate) => certificate.category === category).length;
            return <div className="certificate-overview-item" key={category}><span className="certificate-overview-icon"><CategoryIcon size={16}/></span><span className="certificate-overview-count">{String(count).padStart(2, "0")}</span><span className="certificate-overview-label">{category}</span></div>;
          })}
        </div>
        <div className="certificate-controls">
          <div className="certificate-filters" aria-label="Filter certificates by category">
            {certificateCategories.map((category) => <button key={category} type="button" onClick={() => setCertificateFilter(category)} aria-pressed={certificateFilter === category} className={`creative-filter rounded-full border px-4 py-2 text-xs transition ${certificateFilter === category ? "is-active" : ""}`}>{category}</button>)}
          </div>
          <label className="certificate-search"><Search size={15} aria-hidden="true"/><span className="sr-only">Search certificates</span><input value={certificateQuery} onChange={(event) => setCertificateQuery(event.target.value)} placeholder="Search certificates"/></label>
        </div>
        <div className="certificate-grid">
          {visibleCertificates.map((certificate, index) => {
            const CategoryIcon = certificate.category === "AI & Technology" ? Bot : certificate.category === "Development" ? Code2 : certificate.category === "Design" ? Sparkles : certificate.category === "Leadership & Recognition" ? Award : Database;
            return <article className="certificate-card" key={certificate.credentialId || certificate.title}>
              <div className="certificate-card-top"><span className="certificate-card-icon"><CategoryIcon size={19}/></span><span className="certificate-card-number">{String(index + 1).padStart(2, "0")} / {String(visibleCertificates.length).padStart(2, "0")}</span></div>
              {certificate.preview ? <a className="certificate-preview" href={certificate.pdfUrl || certificate.preview} target="_blank" rel="noreferrer" aria-label={certificate.pdfUrl ? `Open the full ${certificate.title} PDF` : `Open the ${certificate.title} image`}><img src={thumbFor(certificate.preview)} alt={`${certificate.title} certificate`} loading="lazy" decoding="async"/><span className="certificate-preview-label">{certificate.pdfUrl ? "PDF" : "IMAGE"} <ExternalLink size={12}/></span></a> : <a className="certificate-preview certificate-preview-fallback" href={certificate.pdfUrl || certificate.credentialUrl || "#"} target={certificate.pdfUrl || certificate.credentialUrl ? "_blank" : undefined} rel={certificate.pdfUrl || certificate.credentialUrl ? "noreferrer" : undefined} aria-label={certificate.pdfUrl ? `Open the full ${certificate.title} PDF` : certificate.credentialUrl ? `Open the ${certificate.title} credential` : `${certificate.title} credential details`}><CategoryIcon size={34}/><span>{certificate.pdfUrl ? "CERTIFICATE PDF" : certificate.credentialUrl ? "ONLINE CREDENTIAL" : "CREDENTIAL DETAILS"} <ExternalLink size={12}/></span></a>}
              <div className="certificate-card-meta"><span>{certificate.category}</span><span>{certificate.issued}</span></div>
              <h3>{certificate.title}</h3>
              <p className="certificate-issuer">{certificate.issuer}</p>
              {certificate.credentialId && <div className="certificate-id"><span>ID</span><code title={certificate.credentialId}>{certificate.credentialId}</code></div>}
              {(certificate.pdfUrl || certificate.credentialUrl) && <div className="certificate-actions">
                {certificate.pdfUrl && <a className="certificate-pdf-action" href={certificate.pdfUrl} target="_blank" rel="noreferrer">Open certificate <ExternalLink size={13}/></a>}
                {certificate.credentialUrl && <a className="certificate-link" href={certificate.credentialUrl} target="_blank" rel="noreferrer">{certificate.pdfUrl ? "Verify online" : certificate.linkLabel}<ExternalLink size={13}/></a>}
              </div>}
            </article>;
          })}
          {!visibleCertificates.length && <div className="certificate-empty"><Award size={23}/><p>Nothing matches that search.</p><button type="button" onClick={() => { setCertificateQuery(""); setCertificateFilter("All"); }}>Clear filters</button></div>}
        </div>
        <p className="certificate-source-note">You can also find all of these on my <a href="https://www.linkedin.com/in/mueid16" target="_blank" rel="noreferrer">LinkedIn profile <ExternalLink size={12}/></a>.</p>
      </section>

      <section id="skills" className={`section-wrap ${page === "skills" ? "" : "hidden"}`}>
        <SectionHeading number="04" title="TECHNOLOGY"><h2 className="section-title">Tools I work with.</h2><p className="mt-5 max-w-2xl text-sm leading-6 text-zinc-400">These are the languages, frameworks and apps I use to build, design and ship my work.</p></SectionHeading>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">{skillGroups.map((g,index)=>{const GroupIcon=skillGroupIcons[index%skillGroupIcons.length];return <div key={g.title} className="skill-group-card rounded-2xl border border-white/10 p-6"><div className="skill-group-heading"><span className="skill-group-icon"><GroupIcon size={18}/></span><span className="skill-group-index">0{index+1}</span></div><h3 className="mt-5 text-sm font-medium">{g.title}</h3><div className="mt-5 flex flex-wrap gap-2">{g.items.map(s=><span key={s} className="rounded-lg bg-white/[0.04] px-3 py-2 text-xs text-zinc-400">{s}</span>)}</div></div>})}</div>
      </section>
      <section id="experience" className={`section-wrap ${page === "experience" ? "" : "hidden"}`}>
        <SectionHeading number="05" title="EXPERIENCE"><h2 className="section-title">Where I’ve worked.</h2><p className="mt-5 max-w-2xl text-sm leading-6 text-zinc-400">I’ve gained hands-on industry experience in web development, e-commerce and digital content.</p></SectionHeading>
        <article className="experience-feature">
          <div className="experience-feature-art" aria-hidden="true"><svg viewBox="0 0 300 220" fill="none"><path d="M24 175h252M51 175V99h50v76M126 175V55h50v120M201 175V83h50v92"/><path className="experience-route" d="m38 76 68-38 56 29 93-44"/><circle cx="38" cy="76" r="6"/><circle cx="106" cy="38" r="6"/><circle cx="162" cy="67" r="6"/><circle cx="255" cy="23" r="7"/><path d="M64 118h23M64 132h23M139 81h24M139 96h24M214 106h24M214 121h24"/></svg></div>
          <div className="experience-feature-content"><div className="experience-feature-meta"><span><i aria-hidden="true"/> DEC 2025 - JAN 2026</span><span>INDUSTRIAL ATTACHMENT</span></div><h3>Intern <span>at</span> Ontek Horizon</h3><p>During this two-month industrial attachment, I worked on web development, e-commerce operations, digital marketing and content creation.</p><a href="https://ontek-horizon.vercel.app/" target="_blank" rel="noreferrer">Visit Ontek Horizon <ExternalLink size={14}/></a><div className="experience-toolset">{["Amazon EBS","Amazon FBA","Canva","Creative Content Creation","Digital Marketing","Web Development","E-commerce"].map((s)=><span key={s}>{s}</span>)}</div></div>
        </article>
      </section>

      <section id="leadership" className={`section-wrap ${page === "leadership" ? "" : "hidden"}`}>
        <SectionHeading number="06" title="LEADERSHIP">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="section-title">Clubs, teams and community work.</h2>
            <div className="max-w-md">
              <p className="text-sm leading-6 text-zinc-400">I’ve taken on roles in campus clubs and community groups, mostly organizing people, running the digital side and helping wherever I’m needed.</p>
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
          {leadershipOrganizations.map((organization, organizationIndex) => <article className="linkedin-org" key={organization.name} style={{ "--org-accent": organization.accent }}>
            <header className="linkedin-org-header">
              <div className={`linkedin-org-logo ${organization.logo ? "has-logo" : organization.logoSheet ? "has-sheet-logo" : "has-monogram"} ${organization.logoClass || ""}`} aria-hidden="true">
                {organization.logo ? <img src={organization.logo} alt="" loading="lazy" decoding="async"/> : organization.logoSheet ? <img src={organization.logoSheet} alt="" loading="lazy" decoding="async" style={{ "--sheet-width": organization.logoCrop.width, "--sheet-left": organization.logoCrop.left, "--sheet-top": organization.logoCrop.top }}/> : <span>{organization.initials}</span>}
              </div>
              <div className="linkedin-org-summary"><h4>{organization.name}</h4><p>{organization.engagement}</p><p className="linkedin-org-location">{organization.location}</p></div>
              <span className="linkedin-org-role-count">{organization.roles.length} {organization.roles.length === 1 ? "role" : "roles"}</span>
              <span className="linkedin-org-index">{String(organizationIndex + 1).padStart(2, "0")}</span>
            </header>
            <div className="linkedin-roles">
              {organization.roles.map((role, roleIndex) => <section className="linkedin-role" key={`${role.title}-${role.period}`}>
                <span className="linkedin-role-node" aria-hidden="true"/>
                <div className="linkedin-role-content">
                  <h5>{role.title}</h5>
                  <p className="linkedin-role-period">{role.period}</p>
                  {role.location && role.location !== organization.location && <p className="linkedin-role-location">{role.location}</p>}
                  {role.description && <p className="linkedin-role-description">{role.description}</p>}
                  {role.media?.length > 0 && <div className="linkedin-media-grid">{role.media.map((media) => <a className="linkedin-media-card" key={media.image} href={media.image} target="_blank" rel="noreferrer"><div className="linkedin-media-preview"><img src={thumbFor(media.image)} alt={media.title} loading="lazy" decoding="async"/><span>{media.label}</span></div><strong>{media.title}</strong></a>)}</div>}
                  {role.skills?.length > 0 && <RoleSkills skills={role.skills}/>}
                </div>
                {roleIndex < organization.roles.length - 1 && <span className="linkedin-role-rail" aria-hidden="true"/>}
              </section>)}
            </div>
          </article>)}
        </div>

        <div className="leadership-list-heading additional-service-heading"><div><span className="home-kicker">VOLUNTEERING · SERVICE</span><h3>Volunteering and more</h3></div><span className="leadership-list-count">04 ENTRIES</span></div>
        <div className="additional-service-list">
          {additionalService.map((entry, index) => <article className="additional-service-entry" key={entry.organization}>
            <span className="additional-service-number">{String(index + 1).padStart(2, "0")}</span><div><p className="additional-service-period">{entry.period}</p><h4>{entry.role}</h4><p className="additional-service-org">{entry.organization}</p><p className="additional-service-description">{entry.description}</p>{entry.media?.length > 0 && <div className="linkedin-media-grid additional-service-media">{entry.media.map((media) => <a className="linkedin-media-card" key={media.image} href={media.image} target="_blank" rel="noreferrer"><div className="linkedin-media-preview"><img src={thumbFor(media.image)} alt={media.title} loading="lazy" decoding="async"/><span>{media.label}</span></div><strong>{media.title}</strong></a>)}</div>}</div>
          </article>)}
        </div>
      </section>

      <section id="education" className={`section-wrap ${page === "education" ? "" : "hidden"}`}>
        <SectionHeading number="07" title="EDUCATION"><h2 className="section-title">Education.</h2><p className="mt-5 max-w-2xl text-sm leading-6 text-zinc-400">I studied science throughout school and now I’m studying Computer Science and Engineering at university.</p></SectionHeading>
        <div className="education-timeline space-y-0 border-l border-white/10 pl-6">{[
          ["B.Sc. in Computer Science & Engineering","Bangladesh Army University of Engineering & Technology (BAUET)","CGPA: 3.30 / 4.00 · 8th Semester · Expected Graduation: 31 December 2026"],
          ["Higher Secondary Certificate","Kurigram Government College","Science · Dinajpur Board · GPA: 5.00 · 2020"],
          ["Secondary School Certificate","Kurigram Government High School","Science · Dinajpur Board · GPA: 5.00 · 2018"]
        ].map(([d,i,m],index)=><div key={d} className="education-entry relative pb-10"><span className="absolute -left-[29px] top-1 h-3 w-3 rounded-full border-2 border-[#0b0712] bg-violet-300"/><span className="education-index">0{index+1}</span><h3 className="text-xl font-semibold">{d}</h3><p className="mt-2 text-sm text-zinc-300">{i}</p><p className="mt-1 text-sm text-zinc-500">{m}</p></div>)}</div>
      </section>

      <section className={`section-wrap pt-0 ${page === "skills" ? "" : "hidden"}`}><div className="flex flex-wrap gap-x-8 gap-y-4 border-y border-white/10 py-8 text-sm text-zinc-400">{["Software Engineering","Web Development","Mobile Development","Artificial Intelligence","UI/UX","Graphics Design","Digital Products","Creative Technology"].map(x=><span key={x}>{x}</span>)}</div></section>

      <section id="contact" className={`section-wrap pb-20 ${page === "contact" || page === "home" ? "" : "hidden"}`}><div className="contact-panel rounded-3xl border border-white/10 bg-white/[0.025] p-7 sm:p-12"><div className="contact-graphic-wrap" aria-hidden="true"><svg className="contact-graphic" viewBox="0 0 220 160" fill="none"><path className="contact-flight" d="m8 122 61-12M65 106l38-57 80-31-34 83-57 38 11-34-38-2Z"/><path className="contact-fold" d="m65 106 70 23 14-46M103 49l31 80"/><path className="contact-flight" d="M26 38h34M14 56h28M33 74h21"/></svg></div><div className="contact-content grid gap-12 lg:grid-cols-[.9fr_1.1fr]"><div><p className="text-xs tracking-[.2em] text-violet-300">CONTACT</p><h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">Let’s build something together.</h2><p className="mt-5 max-w-md text-sm leading-6 text-zinc-400">Have a project, an internship or just an idea? I’d love to hear about it. Drop me a message, or reach me on WhatsApp or LinkedIn.</p><div className="contact-details mt-8 grid gap-4 text-sm"><a className="contact-detail" href="mailto:mueidshahriar_cse1616@std.bauet.ac.bd"><MailIcon size={17}/><span>mueidshahriar_cse1616@std.bauet.ac.bd</span></a><a className="contact-detail" href="tel:+8801712460423"><Phone size={17} aria-hidden="true"/><span>+8801712-460423</span></a><p className="contact-detail"><MapPin size={17} aria-hidden="true"/><span>Kurigram, Bangladesh</span></p></div><div className="contact-socials mt-6 flex flex-wrap gap-3"><a className="contact-social" href="https://wa.me/8801712460423" target="_blank" rel="noreferrer"><MessageCircle size={16} aria-hidden="true"/><span>WhatsApp</span><ArrowUpRight size={14} aria-hidden="true"/></a><a className="contact-social" href="https://www.linkedin.com/in/mueid16" target="_blank" rel="noreferrer"><LinkedInIcon size={16}/><span>LinkedIn</span><ArrowUpRight size={14} aria-hidden="true"/></a></div></div>
        <form onSubmit={handleContactSubmit} className="space-y-4"><label className="sr-only" htmlFor="contact-name">Name</label><input id="contact-name" name="name" autoComplete="name" required placeholder="Your name" className="field"/><label className="sr-only" htmlFor="contact-email">Email</label><input id="contact-email" name="email" autoComplete="email" required type="email" placeholder="Your email" className="field"/><label className="sr-only" htmlFor="contact-subject">Subject</label><input id="contact-subject" name="subject" required placeholder="What’s it about?" className="field"/><label className="sr-only" htmlFor="contact-message">Message</label><textarea id="contact-message" name="message" required placeholder="Tell me a bit about it" rows="6" className="field resize-none"/><button type="submit" className="inline-flex items-center gap-2 rounded-full bg-violet-800 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-950/40 transition hover:scale-[1.01] hover:bg-violet-700">Write email <Mail size={16}/></button><p className="text-xs text-zinc-500">This opens your email app with everything filled in.</p></form>
      </div></div></section>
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
