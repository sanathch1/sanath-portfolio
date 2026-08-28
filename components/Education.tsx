import Section from "./Section";
import TypeReveal from "./TypeReveal";
import { education } from "@/content/data";

export default function Education() {
  return (
    <Section
      id="education"
      stage="STAGE 03"
      label="EDUCATION"
      theme="maroon"
      accent="var(--c-teal)"
    >
      <TypeReveal as="h2" className="stage-title" text="Education" />
      <div className="edu-card">
        <div className="edu-card-icon" aria-hidden="true">
          BT
        </div>
        <div className="edu-card-main">
          <h3 className="edu-degree">{education.degree}</h3>
          <p className="edu-school">{education.school}</p>
          <ul className="edu-highlights">
            <li>Coursework spanning data structures, DBMS, and software engineering</li>
            <li>Built and shipped two full-stack ERP/CRM systems alongside coursework</li>
          </ul>
        </div>
        <p className="edu-period mono">{education.period}</p>
      </div>
    </Section>
  );
}
