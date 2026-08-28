import Section from "./Section";
import TypeReveal from "./TypeReveal";
import { stats } from "@/content/data";

const statColors = ["var(--c-amber)", "var(--c-rust)", "var(--c-teal)"];

export default function About() {
  return (
    <Section id="about" stage="STAGE 01" label="ABOUT" theme="maroon" accent="var(--c-amber)">
      <TypeReveal as="h2" className="stage-title" text="How I work" />
      <p className="stage-text">
        I like software that has a job to do — tracking a customer, moving a work
        order along, keeping inventory honest. Most of what I&apos;ve built has been
        ERP and CRM tooling: systems with real state, real permissions, and real
        consequences when something breaks. I care about getting the data model
        right first, then building an interface that doesn&apos;t get in the way of
        the people using it every day.
      </p>
      <p className="stage-text">
        Currently finishing a B.Tech in Computer Science &amp; Engineering, and
        looking for a software engineering role where I can keep building systems
        like this at a larger scale.
      </p>
      <div className="stats-row">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className="stat-card"
            style={{ "--stat-color": statColors[i % statColors.length] } as React.CSSProperties}
          >
            <span className="stat-value">{s.value}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}
