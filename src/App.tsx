
import {
  ArrowUpRight,
  GitBranch,
  BriefcaseBusiness,
  Mail,
  Code2,
  Sparkles,
  ExternalLink,
} from "lucide-react";

import "./App.css";

const skills = [
  "JavaScript",
  "TypeScript",
  "Python",
  "Go",
  "HTML",
  "CSS",
  "React",
  "Git",
  "GitHub",
];

const projects = [
  {
    name: "ENTRYX",
    category: "PRODUCT DEVELOPMENT",
    description:
      "An event ticketing platform focused on making event discovery and ticket purchasing easier.",
    technologies: ["JavaScript", "TypeScript", "Frontend", "Backend"],
    status: "In development",
    githubUrl: "https://github.com/buckid/entryx",
    demoUrl: "",
  },
  {
    name: "Open Source",
    category: "COMMUNITY CONTRIBUTIONS",
    description:
      "Contributing to open-source software by exploring codebases, solving development issues and collaborating with other developers.",
    technologies: ["Go", "TypeScript", "Git", "GitHub"],
    status: "Ongoing",
    githubUrl: "https://github.com/buckid",
    demoUrl: "",
  },
];

function App() {
  return (
    <main>
      {/* Navigation */}
      <nav className="navbar">
        <a href="#" className="logo">
          buck<span>.dev</span>
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's talk <ArrowUpRight size={16} />
        </a>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="availability">
          <span className="status-dot" />
          Open to opportunities
        </div>

        <p className="eyebrow">HELLO, I'M A DEVELOPER</p>

        <h1>
          Turning ideas into
          <br />
          <span>digital experiences.</span>
        </h1>

        <p className="hero-description">
          I'm a software developer interested in building
          useful applications, solving problems and creating
          experiences that make a difference.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="primary-button">
            Explore my work <ArrowUpRight size={18} />
          </a>

          <a
            href="https://github.com/buckid"
            target="_blank"
            rel="noopener noreferrer"
            className="secondary-button"
          >
            <GitBranch size={18} /> GitHub
          </a>
        </div>

        <div className="hero-bottom">
          <span>FULL-STACK DEVELOPMENT</span>
          <Sparkles size={18} />
          <span>ALWAYS LEARNING. ALWAYS BUILDING.</span>
        </div>
      </section>

      {/* About */}
      <section id="about" className="section">
        <p className="eyebrow">01 / ABOUT ME</p>

        <h2>
          Curious mind.
          <br />
          <span>Builder's mindset.</span>
        </h2>

        <p className="section-description">
          I'm an aspiring full-stack software developer
          passionate about creating web applications and
          exploring new technologies. I'm continuously
          improving my programming skills through practical
          projects, learning and open-source exploration.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" className="section">
        <p className="eyebrow">02 / MY TOOLKIT</p>

        <h2>Technologies I work with.</h2>

        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="skill-card" key={skill}>
              <Code2 size={18} />
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section">
        <p className="eyebrow">03 / SELECTED WORK</p>

        <h2>Things I'm building.</h2>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.name}>
              <div className="project-top">
                <span>{project.category}</span>
                <ArrowUpRight size={20} />
              </div>

              <h3>{project.name}</h3>

              <p>{project.description}</p>

              <div className="project-tags">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-status">
                {project.status}
              </div>

              {(project.githubUrl || project.demoUrl) && (
                <div className="project-links">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      <GitBranch size={16} />
                      GitHub
                      <ExternalLink size={14} />
                    </a>
                  )}

                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      Live Demo
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section contact">
        <p className="eyebrow">04 / GET IN TOUCH</p>

        <h2>
          Have an idea?
          <br />
          <span>Let's build something.</span>
        </h2>

        <p>
          I'm open to software development internship
          opportunities, collaborations and connecting
          with other developers.
        </p>

        <div className="social-links">
          <a
            href="https://github.com/buckid"
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitBranch size={18} /> GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/david-edukpe-656261268"
            target="_blank"
            rel="noopener noreferrer"
          >
            <BriefcaseBusiness size={18} /> LinkedIn
          </a>

          <a href="mailto:vjfamzy@gmail.com">
            <Mail size={18} /> Email Me
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <a href="#" className="logo">
          buck<span>.dev</span>
        </a>

        <p>Designed & built with curiosity. © 2026</p>

        <a
          href="mailto:vjfamzy@gmail.com"
          aria-label="Send email"
        >
          <Mail size={17} />
        </a>
      </footer>
    </main>
  );
}

export default App;
