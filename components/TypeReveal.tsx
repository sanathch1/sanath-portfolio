"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function TypeReveal({
  text,
  as: Tag = "span",
  className,
}: {
  text: string;
  as?: "h2" | "h3" | "span" | "p";
  className?: string;
}) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = ref.current;
    if (!el) return;

    el.textContent = "";
    const cursor = document.createElement("span");
    cursor.className = "type-cursor";
    cursor.setAttribute("aria-hidden", "true");
    el.appendChild(cursor);

    let typed = 0;
    let timer: ReturnType<typeof setInterval> | null = null;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top 82%",
      once: true,
      onEnter: () => {
        timer = setInterval(() => {
          typed += 1;
          el.textContent = text.slice(0, typed);
          el.appendChild(cursor);
          if (typed >= text.length) {
            if (timer) clearInterval(timer);
            setTimeout(() => cursor.remove(), 900);
          }
        }, 28);
      },
    });

    return () => {
      trigger.kill();
      if (timer) clearInterval(timer);
    };
  }, [text]);

  return (
    <Tag ref={ref as never} className={className}>
      {text}
    </Tag>
  );
}
