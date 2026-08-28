"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Theme = "maroon" | "maroon-deep" | "cream";

export default function Section({
  id,
  stage,
  label,
  theme,
  accent,
  children,
}: {
  id: string;
  stage: string;
  label: string;
  theme: Theme;
  accent: string;
  children: React.ReactNode;
}) {
  const rootRef = useRef<HTMLElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = rootRef.current;
    const body = bodyRef.current;
    if (!root || !body) return;

    const ctx = gsap.context(() => {
      gsap.set(body, { opacity: 0, y: 32 });

      gsap.to(body, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power2.out",
        scrollTrigger: {
          trigger: root,
          start: "top 78%",
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="stage"
      id={id}
      ref={rootRef}
      data-theme={theme}
      style={{ "--stage-accent": accent } as React.CSSProperties}
    >
      <div className="stage-inner" ref={bodyRef}>
        <div className="stage-eyebrow mono">
          <span>{stage}</span>
          <span className="stage-eyebrow-dot">·</span>
          <span>{label}</span>
        </div>
        {children}
      </div>
    </section>
  );
}
