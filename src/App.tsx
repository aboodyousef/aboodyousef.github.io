import { useEffect, useState, type ReactNode } from "react";

type Theme = "dark" | "light";
type IconName =
  | "arrowDown"
  | "arrowUpRight"
  | "check"
  | "close"
  | "github"
  | "linkedin"
  | "menu"
  | "moon"
  | "sun"
  | "spark";

const iconPaths: Record<IconName, ReactNode> = {
  arrowDown: <path d="M12 5v14m-7-7 7 7 7-7" />,
  arrowUpRight: <path d="M7 17 17 7M7 7h10v10" />,
  check: <path d="m5 12 4 4L19 6" />,
  close: <path d="m18 6-12 12M6 6l12 12" />,
  github: (
    <path
      fill="currentColor"
      stroke="none"
      d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.05c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.02-.7.08-.69.08-.69 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.63 1.21 3.27.93.1-.73.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.43-2.22 1.15-3.01-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.06 1.15a10.7 10.7 0 0 1 5.57 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.12 2.96.71.79 1.14 1.79 1.14 3.01 0 4.29-2.61 5.23-5.1 5.51.4.35.76 1.03.76 2.08V22c0 .29.2.63.77.52A11.1 11.1 0 0 0 12 .9Z"
    />
  ),
  linkedin: (
    <path
      fill="currentColor"
      stroke="none"
      d="M5.17 3.75a2.08 2.08 0 1 1-4.16 0 2.08 2.08 0 0 1 4.16 0ZM1.36 7.52h3.46v13.1H1.36V7.52Zm5.62 0h3.32v1.79h.05c.46-.88 1.59-2.15 3.27-2.15 3.49 0 4.14 2.3 4.14 5.29v8.17h-3.46v-7.24c0-1.73-.03-3.95-2.41-3.95-2.42 0-2.79 1.89-2.79 3.82v7.37H6.98V7.52Z"
    />
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  moon: (
    <path d="M20.8 13.1A8.5 8.5 0 0 1 10.9 3.2 8.5 8.5 0 1 0 20.8 13.1Z" />
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
    </>
  ),
  spark: (
    <>
      <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-2-5.8L4 11l6-2.2L12 3Z" />
      <path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" />
    </>
  ),
};

function Icon({
  name,
  className,
}: {
  name: IconName;
  className?: string;
}) {
  const filled = name === "github" || name === "linkedin";
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox={name === "linkedin" ? "0 0 18 22" : "0 0 24 24"}
      fill="none"
      stroke={filled ? "none" : "currentColor"}
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {iconPaths[name]}
    </svg>
  );
}

const navItems = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

const projects = [
  {
    id: "nutriai",
    name: "NutriAI",
    category: "Mobile product · Nutrition journal",
    logo: "/brand/nutriai-wordmark.svg",
    logoAlt: "NutriAI",
    logoClass: "nutriai-logo",
    description:
      "A Flutter nutrition journal built around meal capture, user review, and considered nutrition estimates.",
    sourceFeatures: [
      "Camera and gallery capture with local image validation",
      "Editable food and portion review before confirmed saves",
      "Nutrition calculations, meal history, and owner-scoped Firebase source integrations",
    ],
    status:
      "Live scanner AI analysis and the AI assistant provider are not connected or verified. Firebase deployment is not represented as live.",
    ciDetail: "Analysis · Flutter tests · Android-targeted bundle compile",
    ciNote:
      "The bundle check is not an APK package or Firebase runtime test.",
    repo: "https://github.com/aboodyousef/NutriAI",
    architecture:
      "https://github.com/aboodyousef/NutriAI/blob/main/docs/ARCHITECTURE.md",
    ci: "https://github.com/aboodyousef/NutriAI/actions/runs/51091108325",
    theme: "project-card--nutriai",
  },
  {
    id: "skillup",
    name: "SkillUp",
    category: "Mobile product · Learning platform",
    logo: "/brand/skillup-wordmark.png",
    logoAlt: "SkillUp",
    logoClass: "skillup-logo",
    description:
      "A Flutter learning-platform project for discovering courses, following lessons, and keeping learning progress together.",
    sourceFeatures: [
      "Course discovery, search, lesson playback, and saved courses",
      "Progress flows and teacher-facing lesson creation source",
      "English and Arabic translations with a screen-oriented GetX structure",
    ],
    status:
      "Mock data is enabled by default. Firebase behavior is not runtime-verified; the tracked test is a placeholder smoke test.",
    ciDetail: "Analysis · 1 placeholder widget smoke test · Flutter web compile",
    ciNote:
      "The web output is a compile check and is not deployed by the project CI.",
    repo: "https://github.com/aboodyousef/SkillUp",
    architecture:
      "https://github.com/aboodyousef/SkillUp/blob/main/docs/ARCHITECTURE.md",
    ci: "https://github.com/aboodyousef/SkillUp/actions/runs/51091228789",
    theme: "project-card--skillup",
  },
];

const skillGroups = [
  {
    number: "01",
    title: "Mobile development",
    detail: "Applied in public Flutter projects",
    tags: ["Flutter", "Dart", "GetX", "Android"],
    icon: "◇",
  },
  {
    number: "02",
    title: "Software architecture",
    detail: "Feature-first boundaries and maintainable flows",
    tags: ["Feature-first design", "Repository patterns", "Separation of concerns"],
    icon: "⌘",
  },
  {
    number: "03",
    title: "Cloud technologies",
    detail: "Firebase integrations represented in project source",
    tags: ["Firebase Auth", "Cloud Firestore", "Firebase Storage", "Secure storage"],
    icon: "↗",
  },
  {
    number: "04",
    title: "AI integration",
    detail: "Learning and source exploration—not a live product claim",
    tags: ["Gemini provider source", "USDA reference data", "User-reviewed estimates"],
    icon: "✳",
  },
];

const experienceItems = [
  {
    number: "01",
    title: "Shape product flows around user review",
    project: "NutriAI · Mobile product",
    description:
      "Built source flows for meal capture and editable recognition review, with an explicit confirmation step before nutrition estimates are saved.",
  },
  {
    number: "02",
    title: "Separate features from infrastructure",
    project: "NutriAI · Architecture",
    description:
      "Organized source around presentation, domain, data, and core service boundaries, using repository contracts where they make the feature easier to reason about.",
  },
  {
    number: "03",
    title: "Build learning journeys across screens",
    project: "SkillUp · Learning platform",
    description:
      "Connected course discovery, lessons, progress, saved courses, and bilingual UI in a GetX-based Flutter source project.",
  },
  {
    number: "04",
    title: "Make scope and verification visible",
    project: "Both projects · Quality",
    description:
      "Added CI checks and documentation that distinguish passing compile/test checks from live Firebase or AI runtime behavior.",
  },
];

function getInitialTheme(): Theme {
  if (typeof window === "undefined") return "dark";
  try {
    const stored = window.localStorage.getItem("portfolio-theme");
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    // The site remains usable when storage is unavailable.
  }
  return window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
}

function ExternalLink({
  href,
  children,
  className,
  label,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={label}
    >
      {children}
    </a>
  );
}

function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem("portfolio-theme", theme);
    } catch {
      // Theme switching still works for the current page.
    }
  }, [theme]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#top" aria-label="Abdallah Al-Nawaiseh, home">
            <span className="brand-mark" aria-hidden="true">
              AN
            </span>
            <span className="brand-name">
              Abdallah Al-Nawaiseh
              <small>Software Engineer</small>
            </span>
          </a>

          <nav
            id="mobile-navigation"
            className={`primary-nav${menuOpen ? " primary-nav--open" : ""}`}
            aria-label="Main navigation"
          >
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button
              className="theme-toggle"
              type="button"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              aria-pressed={theme === "light"}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              onClick={() =>
                setTheme((current) => (current === "dark" ? "light" : "dark"))
              }
            >
              <Icon name={theme === "dark" ? "sun" : "moon"} />
            </button>
            <a className="header-cta" href="#contact">
              Let’s talk <Icon name="arrowUpRight" />
            </a>
            <button
              className="menu-toggle"
              type="button"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <Icon name={menuOpen ? "close" : "menu"} />
            </button>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="hero section-wrap" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">
              <span className="status-dot" aria-hidden="true" />
              Software Engineer <span className="eyebrow-divider">/</span> Amman, Jordan
            </p>
            <h1 id="hero-title">
              Abdallah
              <br />
              <span>Al-Nawaiseh</span>
            </h1>
            <p className="hero-role">
              Mobile development <span>·</span> software architecture
              <br className="desktop-break" /> cloud technologies <span>·</span> AI integration
            </p>
            <p className="hero-description">
              Building thoughtful mobile products with clear foundations,
              considered workflows, and engineering choices that hold up as a
              product grows.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore selected work <Icon name="arrowDown" />
              </a>
              <a className="button button-quiet" href="#contact">
                Get in touch <Icon name="arrowUpRight" />
              </a>
            </div>
            <p className="availability">
              <span className="availability-mark" aria-hidden="true">
                <Icon name="spark" />
              </span>
              Open to local opportunities and remote roles
            </p>
          </div>

          <div
            className="hero-art"
            role="img"
            aria-label="Engineering focus areas: mobile development, software architecture, cloud technologies, and AI learning"
          >
            <div className="hero-art-top">
              <span className="art-overline">ENGINEERING FOCUS</span>
              <span className="art-index">01 — 04</span>
            </div>
            <div className="focus-orbit" aria-hidden="true">
              <div className="orbit orbit-outer" />
              <div className="orbit orbit-inner" />
              <span className="orbit-node node-mobile">MOBILE</span>
              <span className="orbit-node node-architecture">SYSTEMS</span>
              <span className="orbit-node node-cloud">CLOUD</span>
              <span className="orbit-node node-ai">AI / LEARNING</span>
              <span className="orbit-center">AN</span>
            </div>
            <div className="hero-art-caption">
              <span>Thoughtful by design.</span>
              <span className="caption-line" />
              <span>Grounded in real source.</span>
            </div>
            <div className="hero-art-glow" aria-hidden="true" />
          </div>

          <a className="scroll-cue" href="#about">
            <span>Scroll to explore</span>
            <span className="scroll-cue-line" aria-hidden="true" />
          </a>
        </section>

        <section className="about-section section-wrap section-block" id="about">
          <div className="section-heading">
            <p className="eyebrow section-kicker">01 <span>/</span> About me</p>
            <h2>
              Good engineering gives a product
              <em> room to grow.</em>
            </h2>
          </div>
          <div className="about-copy">
            <p className="about-lead">
              I’m a Software Engineer focused on mobile development, software
              architecture, cloud technologies, and AI integration.
            </p>
            <p>
              My public projects are hands-on work in Flutter and Dart—from
              user-reviewed nutrition flows to a bilingual learning platform.
              I care about separating responsibilities, making important states
              clear, and documenting exactly what the source and checks do—and
              do not—prove.
            </p>
            <p className="credential-line">
              <span aria-hidden="true">✳</span> Computer Science degree
            </p>
            <a className="text-link" href="#experience">
              How I approach engineering <Icon name="arrowUpRight" />
            </a>
          </div>
        </section>

        <section className="experience-section section-block" id="experience">
          <div className="section-wrap">
            <div className="section-title-row">
              <div className="section-heading">
                <p className="eyebrow section-kicker">02 <span>/</span> Experience</p>
                <h2>Applied engineering, <em>in the open.</em></h2>
              </div>
              <p className="section-side-note">
                Project-based engineering work
                <br />
                Public repositories · No employment timeline implied
              </p>
            </div>
            <div className="experience-list">
              {experienceItems.map((item) => (
                <article className="experience-item" key={item.number}>
                  <span className="experience-number">{item.number}</span>
                  <div className="experience-body">
                    <p className="experience-project">{item.project}</p>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                  <span className="experience-arrow" aria-hidden="true">
                    <Icon name="arrowUpRight" />
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="skills-section section-wrap section-block" id="skills">
          <div className="section-title-row skills-title-row">
            <div className="section-heading">
              <p className="eyebrow section-kicker">03 <span>/</span> Technical skills</p>
              <h2>Tools and ideas, <em>with context.</em></h2>
            </div>
            <p className="section-side-note">
              Skills shown here are grounded in
              <br />
              the linked public project source.
            </p>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group) => (
              <article
                className={`skill-card${group.number === "04" ? " skill-card--learning" : ""}`}
                key={group.number}
              >
                <div className="skill-card-head">
                  <span className="skill-symbol" aria-hidden="true">
                    {group.icon}
                  </span>
                  <span className="skill-number">{group.number}</span>
                </div>
                <h3>{group.title}</h3>
                <p>{group.detail}</p>
                <ul className="skill-tags" aria-label={`${group.title} technologies and practices`}>
                  {group.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="skills-footnote">
            Firebase and AI integrations are described as source work; live
            service behavior is not claimed as verified.
          </p>
        </section>

        <section className="projects-section section-block" id="projects">
          <div className="section-wrap">
            <div className="section-title-row projects-title-row">
              <div className="section-heading">
                <p className="eyebrow section-kicker">04 <span>/</span> Featured projects</p>
                <h2>Built to solve <em>real problems.</em></h2>
              </div>
              <p className="section-side-note">
                Two Flutter projects.
                <br />
                Capabilities and verification kept distinct.
              </p>
            </div>

            <div className="projects-grid">
              {projects.map((project) => (
                <article className={`project-card ${project.theme}`} key={project.id}>
                  <div className="project-card-top">
                    <div className="project-brand">
                      <img
                        src={project.logo}
                        alt={project.logoAlt}
                        className={project.logoClass}
                        loading="lazy"
                      />
                    </div>
                    <span className="project-category">{project.category}</span>
                  </div>
                  <div className="project-intro">
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                  </div>

                  <div className="project-details">
                    <div className="project-detail-block">
                      <p className="detail-label">
                        <span className="detail-dot detail-dot--source" />
                        In project source
                      </p>
                      <ul className="project-feature-list">
                        {project.sourceFeatures.map((feature) => (
                          <li key={feature}>
                            <Icon name="check" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="project-detail-block project-status-block">
                      <p className="detail-label">
                        <span className="detail-dot detail-dot--note" />
                        Verification context
                      </p>
                      <p className="project-status-text">{project.status}</p>
                    </div>
                  </div>

                  <div className="ci-panel">
                    <div className="ci-panel-heading">
                      <span className="ci-check"><Icon name="check" /></span>
                      <span>
                        <strong>GitHub Actions passed</strong>
                        <small>{project.ciDetail}</small>
                      </span>
                      <ExternalLink
                        href={project.ci}
                        className="ci-run-link"
                        label={`View the verified ${project.name} GitHub Actions run`}
                      >
                        <Icon name="arrowUpRight" />
                      </ExternalLink>
                    </div>
                    <p className="ci-note">{project.ciNote}</p>
                  </div>

                  <div className="project-links">
                    <ExternalLink href={project.repo} className="project-link project-link--primary">
                      View repository <Icon name="arrowUpRight" />
                    </ExternalLink>
                    <ExternalLink href={project.architecture} className="project-link">
                      Architecture <Icon name="arrowUpRight" />
                    </ExternalLink>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section section-wrap section-block" id="contact">
          <div className="contact-panel">
            <div className="contact-orb" aria-hidden="true">
              <span>AN</span>
            </div>
            <div className="contact-content">
              <p className="eyebrow section-kicker">05 <span>/</span> Contact</p>
              <h2>
                Let’s make the
                <br />
                <em>next thing matter.</em>
              </h2>
              <p>
                Open to software engineering opportunities in Amman and remote.
                For professional conversations, find me on GitHub or LinkedIn.
              </p>
              <div className="contact-actions">
                <ExternalLink
                  href="https://github.com/aboodyousef"
                  className="button button-primary"
                  label="Open Abdallah's GitHub profile"
                >
                  <Icon name="github" /> GitHub <Icon name="arrowUpRight" />
                </ExternalLink>
                <ExternalLink
                  href="https://www.linkedin.com/in/abdallah-alnawaiseh-/"
                  className="button button-outline"
                  label="Open Abdallah's LinkedIn profile"
                >
                  <Icon name="linkedin" /> LinkedIn <Icon name="arrowUpRight" />
                </ExternalLink>
              </div>
            </div>
            <div className="contact-index" aria-hidden="true">
              LET’S
              <br />
              CONNECT
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="footer-brand" href="#top">
          <span className="brand-mark" aria-hidden="true">AN</span>
          <span>Abdallah Al-Nawaiseh</span>
        </a>
        <p>Designed and built with React, TypeScript, and Vite.</p>
        <div className="footer-links">
          <ExternalLink href="https://github.com/aboodyousef" label="GitHub profile">
            <Icon name="github" />
          </ExternalLink>
          <ExternalLink
            href="https://www.linkedin.com/in/abdallah-alnawaiseh-/"
            label="LinkedIn profile"
          >
            <Icon name="linkedin" />
          </ExternalLink>
          <a href="#top" className="back-to-top">
            Back to top <Icon name="arrowUpRight" />
          </a>
        </div>
        <span className="footer-copy">© {new Date().getFullYear()} Abdallah Al-Nawaiseh</span>
      </footer>
    </div>
  );
}

export default App;
