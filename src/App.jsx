import { useState, useEffect, useRef, lazy, Suspense } from "react";
import { CONTENT, SHOWCASE_URL, SHOWCASE_LIVE, HERO_PHOTO } from "./content";
import "./App.css";
import logo from '/umn_logo.jpeg';

// The 3D background loads after the page, so text shows up right away.
const Background = lazy(() => import('./Background'));

const DBASE = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/";

const TAG_ICON = {
  "Unreal Engine 5": { src: "unrealengine/unrealengine-original.svg", invert: true },
  "Blueprints":      { src: "unrealengine/unrealengine-original.svg", invert: true },
  "MetaHuman":       { src: "unrealengine/unrealengine-original.svg", invert: true },
  "Unity":           { src: "unity/unity-original.svg", invert: true },
  "Python":          { src: "python/python-original.svg", invert: false },
  "C++":             { src: "cplusplus/cplusplus-original.svg", invert: false },
  "C#":              { src: "csharp/csharp-original.svg", invert: false },
  "React":           { src: "react/react-original.svg", invert: false },
  "TypeScript":      { src: "typescript/typescript-original.svg", invert: false },
  "JavaScript":      { src: "javascript/javascript-original.svg", invert: false },
  "SvelteKit":       { src: "svelte/svelte-original.svg", invert: false },
  "Svelte / SvelteKit": { src: "svelte/svelte-original.svg", invert: false },
  "D3.js":           { src: "d3js/d3js-original.svg", invert: false },
  "Git":             { src: "git/git-original.svg", invert: false },
  "OpenGL":          { src: "opengl/opengl-original.svg", invert: false },
  "Azure OpenAI":    { src: "azure/azure-original.svg", invert: false },
};

const UMNLogo = () => (
  <div style={{
    width: 42, height: 42,
    borderRadius: 8, display: "flex", alignItems: "center",
    justifyContent: "center", flexShrink: 0,
  }}><img
      src={logo}
      alt=""
      style={{ width: 42, height: 42 }}
    />
  </div>
);

const UnityBadge = () => (
  <div style={{
    width: 42, height: 42, background: "#1b1b1b",
    borderRadius: 8, display: "flex", alignItems: "center",
    justifyContent: "center", flexShrink: 0,
  }}>
    <img
      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/unity/unity-original.svg"
      alt=""
      style={{ width: 24, height: 24, filter: "invert(1)" }}
    />
  </div>
);

const AZTUBadge = () => (
  <div style={{
    width: 42, height: 42, background: "#0c1f4a",
    borderRadius: 8, display: "flex", alignItems: "center",
    justifyContent: "center", flexShrink: 0,
    fontFamily: "'Space Mono', monospace", fontWeight: 700,
    fontSize: 10, color: "#fff", letterSpacing: "0.02em",
  }}>AZTU</div>
);

const OrgBadge = ({ logo }) => {
  if (logo === "unity") return <UnityBadge />;
  if (logo === "aztu") return <AZTUBadge />;
  if (logo === "ipmd" || logo === "abb") return <div className={`org-badge ${logo}`}>{logo.toUpperCase()}</div>;
  return <UMNLogo />;
};

const IconGH = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
  </svg>
);

const IconPlay = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <polygon points="10 8 16 12 10 16 10 8" fill="currentColor" stroke="none"/>
  </svg>
);

const LIIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const MailIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2"/>
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>
);

const NAV_IDS = ["about", "research", "projects", "experience", "education", "skills"];

const Para = ({ parts }) => (
  <p className="about-p">
    {parts.map((seg, i) => {
      if (seg.s === "b") return <strong key={i}>{seg.t}</strong>;
      if (seg.s === "h") return <span key={i} className="about-hi">{seg.t}</span>;
      return <span key={i}>{seg.t}</span>;
    })}
  </p>
);


const GHIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
  </svg>
);

const SkillBadge = ({ label }) => {
  const icon = TAG_ICON[label];
  return (
    <span className="skill">
      {icon && (
        <img
          src={DBASE + icon.src}
          alt=""
          style={{ width: 16, height: 16, objectFit: "contain", marginRight: 7, verticalAlign: "middle", filter: icon.invert ? "var(--icon-invert)" : "none", opacity: 0.85 }}
        />
      )}
      {label}
    </span>
  );
};

const ProjectCard = ({ p, c }) => {
  const [open, setOpen] = useState(false);
  const detailsId = `details-${p.id}`;
  return (
    <article className={`proj-card${open ? " open" : ""}`}>
      {p.cover === "dimension" && (
        <div className="dimension-cover" aria-hidden="true">
          <span className="dimension-name">Dimension<span>.</span></span>
          <div className="dimension-metrics">{["100,000", "943", "1,682"].map((value, j) => <span key={value}><strong>{value}</strong>{c.coverLabels[j]}</span>)}</div>
        </div>
      )}
      {p.image && (
        <div className="proj-image-wrap">
          <img className="proj-image" src={p.image} alt={p.title} loading="lazy" />
        </div>
      )}
      <div className="proj-content">
        <p className="meta-line">{p.sub.split(' · ').join(', ')}</p>
        <h3 className="proj-title">{p.title}</h3>
        <p className="proj-summary">{p.short}</p>
        <div className="proj-details" id={detailsId} hidden={!open}>
          <p className="proj-desc">{p.desc}</p>
          {p.points && (
            <div className="proj-points">
              <h4 className="col-title">{c.contribution}</h4>
              <ul className="bullets">{p.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
            </div>
          )}
        </div>
        <p className="proj-tags">{p.tags.join(', ')}</p>
        <div className="proj-links">
          {p.github && (
            <a href={p.github} target="_blank" rel="noreferrer" className="proj-link">
              <IconGH /> {c.linkLabels.code}
            </a>
          )}
          {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="proj-link">{c.linkLabels.live} <span aria-hidden="true">↗</span></a>}
          {p.demo && (
            <a href={p.demo} target="_blank" rel="noreferrer" className="proj-link">
              <IconPlay /> {c.linkLabels.demo}
            </a>
          )}
          <button type="button" className="details-btn" aria-expanded={open} aria-controls={detailsId} onClick={() => setOpen(!open)}>
            {open ? c.details.hide : c.details.show}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
          </button>
        </div>
      </div>
    </article>
  );
};

const PALETTES = [
  { id: "graphite", name: "Graphite (new default)", bg: "#0b0d10", acc: "#6cb8ec" },
  { id: "navy", name: "Navy (before)", bg: "#07101f", acc: "#6cb8ec" },
  { id: "teal", name: "Graphite & Teal", bg: "#0a1214", acc: "#4fd1bd" },
  { id: "violet", name: "Midnight & Violet", bg: "#0d0b1d", acc: "#a99cf6" },
  { id: "gold", name: "Ocean & Gold", bg: "#061a24", acc: "#e8b44c" },
  { id: "paper", name: "Paper (light)", bg: "#f4f6f9", acc: "#1d5fd1" },
];
const PICKER_ON = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("palettes");

const PalettePicker = () => {
  const [palette, setPalette] = useState(() => {
    try { return localStorage.getItem("palette") || "graphite"; } catch { return "graphite"; }
  });
  useEffect(() => {
    document.documentElement.dataset.palette = palette;
    try { localStorage.setItem("palette", palette); } catch { /* storage blocked */ }
  }, [palette]);
  return (
    <div className="palette-picker" role="group" aria-label="Palette">
      <strong>Palette</strong>
      {PALETTES.map((pal) => (
        <button key={pal.id} type="button" className={palette === pal.id ? "on" : ""} aria-pressed={palette === pal.id} onClick={() => setPalette(pal.id)}>
          <span className="swatch" style={{ background: `linear-gradient(90deg, ${pal.bg} 55%, ${pal.acc} 55%)` }} />
          {pal.name}
        </button>
      ))}
    </div>
  );
};

const CompareSlider = ({ left, right, leftLabel, rightLabel, hint, aria }) => {
  const [pos, setPos] = useState(50);
  const [touched, setTouched] = useState(false);
  return (
    <div className={`compare${touched ? " touched" : ""}`} style={{ "--pos": `${pos}%` }}>
      <img className="compare-img" src={right} alt={rightLabel} draggable="false" />
      <img className="compare-img compare-top" src={left} alt={leftLabel} draggable="false" />
      <div className="compare-handle" aria-hidden="true">
        <span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 7l-5 5 5 5M15 7l5 5-5 5" /></svg>
        </span>
      </div>
      <span className="compare-label left">{leftLabel}</span>
      <span className="compare-label right">{rightLabel}</span>
      <span className="compare-hint" aria-hidden="true">{hint}</span>
      <input
        className="compare-range" type="range" min="0" max="100" value={pos} aria-label={aria}
        onChange={(event) => { setPos(Number(event.target.value)); setTouched(true); }}
      />
    </div>
  );
};

export default function Portfolio() {
  const [active, setActive] = useState("about");
  const [lang, setLang] = useState("en");
  const wrapRef = useRef(null);
  const barRef = useRef(null);
  const c = CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = `Ehtiram (Ezra) Shukurov | ${CONTENT[lang].role}`;
  }, [lang]);

  useEffect(() => {
    const updateActive = () => {
      const offset = (barRef.current?.offsetHeight || 64) + 70;
      let current = NAV_IDS[0];
      for (const id of NAV_IDS) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= offset) current = id;
      }
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 20;
      setActive(atBottom ? "skills" : current);
    };
    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  const handleMouseMove = (event) => {
    const wrap = wrapRef.current;
    wrap.style.setProperty("--mx", `${event.clientX}px`);
    wrap.style.setProperty("--my", `${event.clientY}px`);
  };

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
    const offset = (barRef.current?.offsetHeight || 64) + 16;
    window.scrollTo({ top: window.scrollY + element.getBoundingClientRect().top - offset, behavior });
  };

  return (
    <>
      <a className="skip-link" href="#main-content">{lang === "en" ? "Skip to content" : "Məzmuna keç"}</a>
      <Suspense fallback={null}><Background /></Suspense>
      {PICKER_ON && <PalettePicker />}
      <div className="portfolio" ref={wrapRef} onMouseMove={handleMouseMove}>

        <header className="topbar" ref={barRef}>
          <div className="topbar-in">
            <a className="brand" href="#about" onClick={(event) => { event.preventDefault(); scrollTo("about"); }}>Ehtiram <span className="brand-nick">(Ezra)</span> Shukurov</a>
            <nav className="topnav" aria-label={lang === "en" ? "Sections" : "Bölmələr"}>
              {NAV_IDS.map((id, i) => (
                <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} className={`nav-item${active === id ? " active" : ""}`} onClick={(event) => { event.preventDefault(); scrollTo(id); }}>
                  {c.navLabels[i]}
                </a>
              ))}
            </nav>
            <div className="lang-toggle" aria-label={lang === "en" ? "Language" : "Dil"}>
              <button className={`lang-btn${lang === "en" ? " on" : ""}`} aria-label="English" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
              <span className="lang-sep">|</span>
              <button className={`lang-btn${lang === "az" ? " on" : ""}`} aria-label="Azərbaycan dili" aria-pressed={lang === "az"} onClick={() => setLang("az")}>AZ</button>
            </div>
          </div>
        </header>

        <main id="main-content" tabIndex={-1} className="page">

          <section id="about" className="p-section">
            <div className="hero">
              <div className="hero-text">
                <h1 className="p-name">Ehtiram <span className="p-nick">(Ezra)</span> Shukurov</h1>
                <div className="p-role">{c.role}</div>
                <div className="p-affil">{c.affiliation}</div>
                {c.about.slice(0, 2).map((parts, i) => <Para key={i} parts={parts} />)}
                <div className="hero-actions">
                  <a href="#research" className="btn-primary" onClick={(event) => { event.preventDefault(); scrollTo("research"); }}>{c.heroThesis}</a>
                  <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-secondary">{c.resume} <span aria-hidden="true">↗</span></a>
                  <a href="https://github.com/Ehtiram-Shukurov" target="_blank" rel="noreferrer" aria-label={c.socialLabels.github} className="icon-btn"><GHIcon /></a>
                  <a href="https://www.linkedin.com/in/ehtiram-shukurov/" target="_blank" rel="noreferrer" aria-label={c.socialLabels.linkedin} className="icon-btn"><LIIcon /></a>
                  <a href="mailto:shukurovehtiram29@gmail.com" aria-label={c.socialLabels.email} className="icon-btn"><MailIcon /></a>
                </div>
                <div className="status-badge"><span className="pulse-ring" />{c.status}</div>
              </div>
              <aside className="hero-side">
                {HERO_PHOTO && <img className="hero-photo" src={HERO_PHOTO} alt="Ehtiram (Ezra) Shukurov" />}
                <div className="updates">
                  <h2 className="block-title">{c.updatesTitle}</h2>
                  <ul className="updates-list">
                    {c.updates.map(([date, text]) => (
                      <li key={date + text}><span className="upd-date">{date}</span><span className="upd-text">{text}</span></li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>
          </section>

          <section id="research" className="p-section">
            <h2 className="section-title">{c.navLabels[NAV_IDS.indexOf("research")]}</h2>
            <article className="research-card">
              <figure className="research-figure">
                <CompareSlider left="/images/eval-metahuman.jpg" right="/images/eval-rocketbox.jpg" leftLabel={c.compare.left} rightLabel={c.compare.right} hint={c.compare.hint} aria={c.compare.aria} />
                <figcaption className="research-caption">{c.research.caption}</figcaption>
              </figure>
              <div className="research-body">
                <p className="meta-line">{c.research.sub.split(' · ').join(', ')}</p>
                <h3 className="research-title">
                  {c.research.title}
                  <span className="badge-progress">{c.research.badge}</span>
                </h3>
                <p className="research-desc">{c.research.desc}</p>
                <div className="research-cols">
                  <div>
                    <h4 className="col-title">{c.research.designLabel}</h4>
                    <dl className="research-facts">
                      {c.research.facts.map(([k, v]) => (
                        <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                      ))}
                    </dl>
                  </div>
                  <div>
                    <h4 className="col-title">{c.research.builtLabel}</h4>
                    <ul className="bullets">
                      {c.research.builtItems.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </div>
                </div>
                <p className="research-status"><strong>{c.research.statusLabel}</strong>{c.research.status}</p>
                {SHOWCASE_LIVE && (
                  <div className="proj-links">
                    <a href={SHOWCASE_URL} target="_blank" rel="noreferrer" className="proj-link">{c.research.link} <span aria-hidden="true">↗</span></a>
                  </div>
                )}
              </div>
            </article>

            <h3 className="block-title interests-title">{c.interestsTitle}</h3>
            <div className="interests">
              {c.interests.map(([title, desc]) => (
                <div className="interest-card" key={title}>
                  <h4>{title}</h4>
                  <p>{desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="projects" className="p-section">
            <h2 className="section-title">{c.navLabels[NAV_IDS.indexOf("projects")]}</h2>
            <p className="project-intro">{c.projectIntro}</p>
            <div className="proj-list">
              {c.projects.map((p) => <ProjectCard key={p.id} p={p} c={c} />)}
            </div>
          </section>

          <section id="experience" className="p-section">
            <h2 className="section-title">{c.navLabels[NAV_IDS.indexOf("experience")]}</h2>
            <div className="exp-list">
              {c.experience.map((e, i) => (
                <div key={i} className="exp-item">
                  <div className="exp-logo"><OrgBadge logo={e.logo} /></div>
                  <div className="exp-period">{e.period}</div>
                  <div>
                    <h3 className="exp-role">{e.role}</h3>
                    <div className="exp-org">{e.org}</div>
                    <div className="exp-desc">{e.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="education" className="p-section">
            <h2 className="section-title">{c.navLabels[NAV_IDS.indexOf("education")]}</h2>
            <div className="exp-list">
              {c.education.map((e, i) => (
                <div key={i} className="exp-item">
                  <div className="exp-logo"><OrgBadge logo={e.logo} /></div>
                  <div className="exp-period">{e.period}</div>
                  <div>
                    <h3 className="exp-role">{e.role}</h3>
                    <div className="exp-org">{e.org}</div>
                    <div className="exp-desc">{e.desc}</div>
                  </div>
                </div>
              ))}
            </div>
            <h3 className="block-title honors-title">{c.honorsTitle}</h3>
            <ul className="honors">
              {c.honors.map(([title, detail]) => (
                <li key={title}><span className="honor-t">{title}</span><span className="honor-d">{detail}</span></li>
              ))}
            </ul>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="resume-link">
              {c.resume} <span>↗</span>
            </a>
          </section>

          <section id="skills" className="p-section">
            <h2 className="section-title">{c.navLabels[NAV_IDS.indexOf("skills")]}</h2>
            <div className="skill-rows">
              {c.skillGroups.map(([label, items]) => (
                <div className="skill-row" key={label}>
                  <h3 className="skill-cat-label">{label}</h3>
                  <div className="skills-grid">{items.map(item => <SkillBadge key={item} label={item} />)}</div>
                </div>
              ))}
            </div>
            <div className="contact-box">
              <h3 className="contact-title">{c.contact.title}</h3>
              <div className="contact-sub">{c.contact.sub}</div>
              <a href="mailto:shukurovehtiram29@gmail.com" className="contact-btn">{c.contact.btn}</a>
            </div>
          </section>

        </main>

        <footer className="site-footer">
          <span>© {new Date().getFullYear()} Ehtiram (Ezra) Shukurov</span>
          <span>{c.footer}</span>
        </footer>
      </div>
    </>
  );
}
