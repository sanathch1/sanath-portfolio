import Section from "./Section";
import TypeReveal from "./TypeReveal";
import { certifications } from "@/content/data";

export default function Certifications() {
  return (
    <Section
      id="certifications"
      stage="STAGE 05"
      label="CERTIFICATIONS"
      theme="maroon-deep"
      accent="var(--c-taupe)"
    >
      <TypeReveal as="h2" className="stage-title" text="Certifications" />
      <div className="cert-placeholder">
        <span className="status-dot status-dot--queued" />
        <div>
          <p className="cert-placeholder-title mono">IN PROGRESS</p>
          <p className="stage-text">{certifications.note}</p>
        </div>
      </div>
    </Section>
  );
}
