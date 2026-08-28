import Section from "./Section";
import TypeReveal from "./TypeReveal";
import { projects } from "@/content/data";

export default function Projects() {
  return (
    <Section
      id="projects"
      stage="STAGE 04"
      label="PROJECTS"
      theme="cream"
      accent="var(--c-olive)"
    >
      <TypeReveal as="h2" className="stage-title" text="Projects" />
      <div className="project-list">
        {projects.map((p) => (
          <a
            key={p.id}
            href={p.link}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card"
          >
            <div className="project-card-top">
              <span className="mono project-id">{p.id}</span>
              <span className="project-status">
                <span className="status-dot status-dot--done" />
                <span className="mono">SHIPPED</span>
              </span>
            </div>
            <h3 className="project-name">{p.name}</h3>
            <p className="project-desc">{p.description}</p>
            <ul className="project-stack">
              {p.stack.map((t) => (
                <li key={t} className="mono project-stack-item">
                  {t}
                </li>
              ))}
            </ul>
            <span className="project-link mono">View repository →</span>
          </a>
        ))}
      </div>
    </Section>
  );
}
