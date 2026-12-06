import { useState } from "react";
import "./App.css";

const projects = [
  {
    number: "01",
    name: "Chirp",
    category: "Language site · Python · TypeScript",
    description:
      "A browser-based igbo language learning web app built with TypeScript, Next.js and Python.",
    status: "In Progress",
    link: "https://github.com/TreasureGabriel15/Chirp.git",
    linkLabel: "Project link",
  },
  {
    number: "02",
    name: "Pennywise",
    category: "Finance · Python",
    description:
      "An income and expenditure expense tracker.",
    status: "Completed",
    link: "https://github.com/TreasureGabriel15/Pennywise.git",
    linkLabel: "Project link",
  },
  {
    number: "03",
    name: "PRSentry",
    category: "Learning Journal",
    description:
      "PRSentry automatically analyzes GitHub pull requests.",
    status: "Completed",
    link: "https://github.com/AdahJerrie/prsentry.git",
    linkLabel: "Project link",
  },
  {
    number: "04",
    name: "Snaplink",
    category: "URL · Python",
    description:
      "A URL shortener.",
    status: "Completed",
    link: "https://github.com/TreasureGabriel15/Snaplink.git",
    linkLabel: "Add project link",
  },
  {
    number: "05",
    name: "AngelOS",
    category: "Linux · Systems exploration",
    description:
      "An exploration of building a customized Linux-based AI operating system and understanding its build layers.",
    status: "In progress",
    link: "https://github.com/TreasureGabriel15/Angelos.git",
    linkLabel: "Project link",
  },
  {
    number: "06",
    name: "AI Engineering Journey",
    category: "Learning Journal",
    description:
      "A learning journal",
    status: "In progress",
    link: "https://github.com/TreasureGabriel15/AI-engineering-journey.git",
    linkLabel: "Project link",
  },
];

const skills = [
  { group: "Programming", items: ["Python","Go", "JavaScript", "HTML", "CSS"] },
  { group: "Systems", items: ["Linux", "Networking", "Operating systems"] },
  { group: "Currently exploring", items: ["AI engineering", "Machine learning", "React", "Supabase", "Docker", "Vue"] },
];

function ArrowIcon() {
  return <span aria-hidden="true">↗</span>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="wordmark" href="#home" onClick={closeMenu}>
          TG<span>.</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>

        <nav className={menuOpen ? "navigation navigation-open" : "navigation"}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#work" onClick={closeMenu}>Projects</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <a className="nav-cta" href="/cv.html">View CV <ArrowIcon /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> PORTFOLIO / 2026</p>
            <h1>Building things.<br /><em>Understanding</em> how they work.</h1>
            <p className="hero-intro">
              I'm <strong>Treasure Gabriel</strong>, an AI engineer interested in
              intelligent systems, software engineering, and the foundations
              that make technology work.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">Explore my work <ArrowIcon /></a>
              <a className="text-link" href="#contact">Get in touch <span>↓</span></a>
            </div>
            <div className="hero-meta">
              <span>Based in Nigeria</span>
              <span>AI · Software · Systems</span>
            </div>
          </div>

          <div className="portrait-wrap">
            <div className="portrait-frame">
              <img
                src="/profile.jpg"
                alt="Portrait of Treasure Gabriel"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                  event.currentTarget.nextElementSibling.style.display = "grid";
                }}
              />
              <div className="portrait-placeholder">
                <span className="placeholder-mark">TG</span>
                <span>Add your photo</span>
                <small>public/profile.jpg</small>
              </div>
            </div>
            <div className="portrait-caption">
              <span>01 / THE ENGINEER</span>
              <span>Treasure Gabriel</span>
            </div>
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
          </div>
        </section>

        <section className="intro-strip">
          <div className="section-wrap intro-grid">
            <p className="eyebrow">A LITTLE ABOUT MY APPROACH</p>
            <p>
              I enjoy understanding technology from the foundations up —
              writing software, exploring systems, and learning how intelligent
              applications are designed and built.
            </p>
          </div>
        </section>

        <section className="content-section section-wrap" id="about">
          <div className="section-heading">
            <p className="eyebrow">01 — ABOUT</p>
            <h2>Curiosity, then<br /><em>implementation.</em></h2>
          </div>
          <div className="about-copy">
            <p className="large-copy">
              I’m developing my engineering practice across AI, software, and
              computer systems.
            </p>
            <p>
              My interests include machine learning, intelligent applications,
              programming, Linux, and the architecture behind the tools we use.
              I value clear thinking, practical experimentation, and being able
              to explain the decisions behind the things I build.
            </p>
            <a className="text-link" href="/cv.html">More about my background <ArrowIcon /></a>
          </div>
        </section>

        <section className="work-section" id="work">
          <div className="section-wrap">
            <div className="work-top">
              <div className="section-heading">
                <p className="eyebrow">02 — SELECTED WORK</p>
                <h2>Things I've<br /><em>worked on.</em></h2>
              </div>
              <p className="work-note">
                A selection of projects and explorations. I'll keep adding
                write-ups as each project develops.
              </p>
            </div>
            <div className="project-list">
              {projects.map((project) => (
                <article className="project-row" key={project.number}>
                  <span className="project-number">{project.number}</span>
                  <div className="project-main">
                    <p className="project-category">{project.category}</p>
                    <h3>
                    <a
                    href={project.link || "#"}
                    target="_blank"
                    rel="noreferrer"
                    className="project-title-link"
                    >
                      {project.name} <ArrowIcon />
                      </a>
                      </h3>
                    <p className="project-description">{project.description}</p>
                  </div>
                  <div className="project-end">
                    <span className="project-status">{project.status}</span>
                    {project.link ? (
                      <a className="round-link" href={project.link} target="_blank" rel="noreferrer" aria-label={project.linkLabel}>
                        <ArrowIcon />
                      </a>
                    ) : (
                      <span className="round-link muted-link" title="Add the project URL when available">↗</span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section section-wrap skills-section" id="skills">
          <div className="section-heading">
            <p className="eyebrow">03 — TOOLKIT</p>
            <h2>Tools I use<br />& <em>areas I explore.</em></h2>
          </div>
          <div className="skill-groups">
            {skills.map((skill) => (
              <div className="skill-group" key={skill.group}>
                <h3>{skill.group}</h3>
                <div className="skill-tags">
                  {skill.items.map((item) => <span key={item}>{item}</span>)}
                </div>
              </div>
            ))}
            <p className="skill-disclaimer">
              This list distinguishes tools I've worked with from areas I'm
              currently learning. It will change as my experience grows.
            </p>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <p className="eyebrow">04 — CONTACT</p>
            <h2>Have a good<br /><em>problem to solve?</em></h2>
            <p>I'm interested in connecting with people building and exploring technology.</p>
            <div className="contact-links">
              <a href="https://github.com/TreasureGabriel15" target="_blank" rel="noreferrer">GitHub <ArrowIcon /></a>
              <a href="https://www.linkedin.com/in/treasure-gabriel-b41850315/" target="_blank" rel="noreferrer">LinkedIn <ArrowIcon /></a>
              <a href="mailto:treasuregabriel76iel@gmail.com">Email <ArrowIcon /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="wordmark" href="#home">TG<span>.</span></a>
        <p>Designed & built by Treasure Gabriel · 2026</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}
