import Section from "./Section";
import TypeReveal from "./TypeReveal";
import { profile } from "@/content/data";

export default function Contact() {
  return (
    <Section
      id="contact"
      stage="STAGE 06"
      label="CONTACT"
      theme="maroon-deep"
      accent="var(--c-amber)"
    >
      <TypeReveal as="h2" className="stage-title" text="Let's talk" />
      <p className="stage-text">
        Open to full-stack and backend-leaning software engineering roles. The
        fastest way to reach me is email.
      </p>
      <div className="contact-list">
        <a className="contact-row" href={`mailto:${profile.email}`}>
          <span className="mono contact-label">EMAIL</span>
          <span className="contact-value">{profile.email}</span>
        </a>
        <a
          className="contact-row"
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="mono contact-label">LINKEDIN</span>
          <span className="contact-value">
            /in/sanath-chinthamalla
          </span>
        </a>
        <a
          className="contact-row"
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="mono contact-label">GITHUB</span>
          <span className="contact-value">/sanathch1</span>
        </a>
      </div>
    </Section>
  );
}
