"use client";

import { usePortfolioViewModel, type ProjectFilter } from "./view-model/usePortfolioViewModel";

const filters: { id: ProjectFilter; label: string }[] = [
  { id: "all", label: "All work" },
  { id: "systems", label: "Systems" },
  { id: "data", label: "Data & ML" },
  { id: "web", label: "Web" },
];

const targetRoles = [
  "IT Support Technician",
  "Website Maintenance",
  "E-commerce Support",
  "IT Operations Specialist",
  "Junior Systems & Network Support",
];

const capabilities = [
  {
    number: "01",
    title: "Support systems",
    text: "Configure, troubleshoot, document, and support technology in the context of the people and workflow around it.",
    skills: ["Technical support", "POS systems", "User guidance", "Troubleshooting", "Documentation"],
  },
  {
    number: "02",
    title: "Maintain websites",
    text: "Build and maintain responsive sites, organise content, and apply page metadata and reliable data loading.",
    skills: ["Website maintenance", "Responsive web", "HTML / CSS", "React", "REST / HTTP / JSON"],
  },
  {
    number: "03",
    title: "Improve operations",
    text: "Connect accurate stock records, clear processes, order support, and practical communication across teams.",
    skills: ["Excel inventory tracking", "Stocktakes", "Order support", "Inbound checks", "Coordination"],
  },
];

export default function Home() {
  const {
    data,
    filter,
    setFilter,
    filteredProjects,
    activeProject,
    setActiveProjectId,
    syncState,
  } = usePortfolioViewModel();

  return (
    <main id="top">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Guozhi Chen portfolio home">
          <span className="brand-mark">GC</span>
          <span>
            <strong>Guozhi “Sam” Chen</strong>
            <small>IT · Web · Business Operations</small>
          </span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#profile">Profile</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
        </nav>
        <a className="header-cta" href="mailto:gchen.sam@gmail.com">
          Contact <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-signal" aria-hidden="true">
          <span>SYS</span>
          <span>NET</span>
          <span>OPS</span>
        </div>
        <div className="hero-copy">
          <div className="availability">
            <span className="availability-dot" aria-hidden="true" />
            Auckland · Open to full-time opportunities
          </div>
          <p className="eyebrow">People supported · Systems understood · Work improved</p>
          <h1 id="hero-title">
            IT support.
            <span>Web & operations.</span>
          </h1>
          <p className="hero-intro">
            I’m Guozhi “Sam” Chen. I bring together practical POS technical support,
            business website maintenance, multilingual communication, and inventory operations.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              View technical projects <span aria-hidden="true">↓</span>
            </a>
            <a
              className="button button-secondary"
              href="https://www.linkedin.com/in/gchen-sam"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <aside className="hero-console" aria-label="Professional profile summary">
          <div className="console-bar">
            <span />
            <span />
            <span />
            <p>profile.status</p>
          </div>
          <div className="console-content">
            <p><span>location</span> Auckland, New Zealand</p>
            <p><span>focus</span> IT Support · Websites · Operations</p>
            <p><span>education</span> PGDip Computing · BIT</p>
            <p><span>languages</span> English · Japanese (JLPT N1) · Mandarin · Cantonese</p>
            <p><span>availability</span> Full-time · Start date by arrangement</p>
            <div className="console-rule" />
            <p className="console-ready">
              <span className={`sync-indicator ${syncState}`} aria-hidden="true" />
              {syncState === "loading" ? "Loading project evidence…" : "Portfolio evidence ready"}
            </p>
          </div>
        </aside>
      </section>

      <section className="proof-strip" aria-label="Qualification highlights">
        <div><strong>120</strong><span>Level 8 credits</span></div>
        <div><strong>8</strong><span>Computing courses</span></div>
        <div><strong>A+</strong><span>Data Science</span></div>
        <div><strong>A-</strong><span>Internet of Things</span></div>
      </section>

      <section className="section profile-section" id="profile">
        <div className="section-label"><span>01</span> Profile</div>
        <div className="section-content profile-grid">
          <div>
            <p className="eyebrow">Technical thinking grounded in real operations</p>
            <h2>I connect the system, the user, and the work around them.</h2>
          </div>
          <div className="profile-copy">
            <p>
              My background spans POS troubleshooting, customer-specific interface setup, business website maintenance,
              responsive web work, Excel stock tracking, and order support.
              That mix helps me troubleshoot with context instead of treating technology as an isolated box.
            </p>
            <p>
              I’m interested in IT support, website maintenance and e-commerce support, and remain open to systems and IT operations roles.
              My Level 8 computing study covers networks, cloud, cyber security, IoT, data science, business intelligence and project management.
            </p>
            <div className="language-row" aria-label="Languages">
              <span>English</span><span>Japanese · N1</span><span>Mandarin</span><span>Cantonese</span>
            </div>
          </div>
          <div className="role-targets">
            <p>Target roles</p>
            <ul>
              {targetRoles.map((role) => <li key={role}>{role}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="section capability-section" aria-labelledby="capability-title">
        <div className="section-label"><span>02</span> Capability</div>
        <div className="section-content">
          <p className="eyebrow">Three connected strengths</p>
          <h2 id="capability-title">Support that makes sense from screen to workflow.</h2>
          <div className="capability-grid">
            {capabilities.map((capability) => (
              <article key={capability.number}>
                <span className="capability-number">{capability.number}</span>
                <h3>{capability.title}</h3>
                <p>{capability.text}</p>
                <ul>
                  {capability.skills.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section projects-section" id="projects">
        <div className="section-label"><span>03</span> Evidence</div>
        <div className="section-content">
          <div className="section-heading-row">
            <div>
              <p className="eyebrow">Selected technical work</p>
              <h2>Projects with systems behind them.</h2>
            </div>
            <div className="filter-group" aria-label="Filter projects">
              {filters.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={filter === item.id ? "active" : ""}
                  aria-pressed={filter === item.id}
                  onClick={() => setFilter(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          <div className="project-layout">
            <div className="project-list">
              {filteredProjects.map((project, index) => (
                <button
                  className={`project-row ${activeProject.id === project.id ? "active" : ""}`}
                  key={project.id}
                  type="button"
                  onClick={() => setActiveProjectId(project.id)}
                  aria-pressed={activeProject.id === project.id}
                >
                  <span className="project-index">{String(index + 1).padStart(2, "0")}</span>
                  <span>
                    <small>{project.label}</small>
                    <strong>{project.title}</strong>
                  </span>
                  <span aria-hidden="true">↗</span>
                </button>
              ))}
            </div>
            <article className="project-detail" aria-live="polite">
              <p className="project-evidence">{activeProject.evidence}</p>
              <h3>{activeProject.title}</h3>
              <p>{activeProject.summary}</p>
              <p>{activeProject.outcome}</p>
              {activeProject.links?.length ? (
                <div className="project-links" aria-label={`${activeProject.title} links`}>
                  {activeProject.links.map((link) => (
                    <a key={link.url} href={link.url} target="_blank" rel="noreferrer">
                      {link.label} <span aria-hidden="true">↗</span>
                    </a>
                  ))}
                </div>
              ) : null}
              <div className="tag-row">
                {activeProject.skills.map((skill) => <span key={skill}>{skill}</span>)}
              </div>
            </article>
          </div>
          <p className="ajax-note">
            <span className={`sync-indicator ${syncState}`} aria-hidden="true" />
            Project evidence is loaded asynchronously from this site’s JSON endpoint, with a built-in local fallback.
          </p>
        </div>
      </section>

      <section className="section experience-section" id="experience">
        <div className="section-label"><span>04</span> Experience</div>
        <div className="section-content">
          <p className="eyebrow">Practical delivery</p>
          <h2>Technology support informed by the real work.</h2>
          <div className="timeline">
            {data.roles.map((role, index) => (
              <article className="timeline-row" key={`${role.company}-${role.period}`}>
                <span className="timeline-index">{String(index + 1).padStart(2, "0")}</span>
                <p className="timeline-period">{role.period}</p>
                <div>
                  <p className="timeline-company">{role.company}</p>
                  <h3>{role.title}</h3>
                  <p>{role.summary}</p>
                  <div className="tag-row">
                    {role.skills.map((skill) => <span key={skill}>{skill}</span>)}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section education-section" id="education">
        <div className="section-label"><span>05</span> Education</div>
        <div className="section-content">
          <p className="eyebrow">Verified computing foundation</p>
          <h2>Level 8 study, applied through real projects.</h2>
          <div className="education-list">
            {data.education.map((item) => (
              <article key={item.institution}>
                <p>{item.period}</p>
                <div>
                  <p className="education-institution">{item.institution}</p>
                  <h3>{item.qualification}</h3>
                  <p>{item.detail}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="architecture-card" aria-labelledby="architecture-title">
            <div>
              <p className="eyebrow">Built into this portfolio</p>
              <h3 id="architecture-title">Responsive · MVVM · SPA · AJAX</h3>
            </div>
            <div className="architecture-grid">
              <p><strong>Responsive</strong><span>Layouts adapt from wide screens to phones.</span></p>
              <p><strong>MVVM</strong><span>Portfolio data, interface state, and views are separated.</span></p>
              <p><strong>SPA</strong><span>Navigation and project filtering happen without page reloads.</span></p>
              <p><strong>AJAX</strong><span>Project evidence is fetched asynchronously as JSON.</span></p>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <p className="eyebrow">Auckland · New Zealand</p>
        <h2>Need someone who can keep systems and work moving?</h2>
        <p>
          I’m open to IT support, website maintenance, e-commerce support, business operations
          and junior systems or network support roles.
        </p>
        <div className="contact-actions">
          <a href="mailto:gchen.sam@gmail.com">Email me <span aria-hidden="true">↗</span></a>
          <a href="https://www.linkedin.com/in/gchen-sam" target="_blank" rel="noreferrer">
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <footer>
        <p>Guozhi “Sam” Chen</p>
        <p>IT Support · Website Maintenance · Business Operations · Multilingual Support</p>
        <a href="#top" aria-label="Back to top">↑</a>
      </footer>
    </main>
  );
}
