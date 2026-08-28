import Section from "./Section";
import TypeReveal from "./TypeReveal";
import { skills } from "@/content/data";

const palette = [
  "var(--c-rust)",
  "var(--c-teal)",
  "var(--c-wine)",
  "var(--c-amber)",
  "var(--c-olive)",
];

export default function Skills() {
  return (
    <Section id="skills" stage="STAGE 02" label="STACK" theme="cream" accent="var(--c-rust)">
      <TypeReveal as="h2" className="stage-title" text="Stack" />
      <p className="stage-text">The tools that show up across most of what I build.</p>
      <ul className="skills-grid">
        {skills.map((s, i) => (
          <li
            key={s}
            className="tag skills-tag"
            style={{ "--tag-color": palette[i % palette.length] } as React.CSSProperties}
          >
            {s}
          </li>
        ))}
      </ul>
    </Section>
  );
}
