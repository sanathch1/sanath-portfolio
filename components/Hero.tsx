"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { profile } from "@/content/data";
import Stars from "./Stars";

export default function Hero() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.set(".hero-line", { opacity: 0, y: 24 })
        .set(".hero-photo-frame", { opacity: 0, y: 16 })
        .to(".hero-line", { opacity: 1, y: 0, duration: 0.8, stagger: 0.12 })
        .to(
          ".hero-photo-frame",
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.6"
        );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <header className="hero" ref={rootRef}>
      <div className="hero-blob hero-blob--1" aria-hidden="true" />
      <div className="hero-blob hero-blob--2" aria-hidden="true" />
      <div className="hero-blob hero-blob--3" aria-hidden="true" />
      <Stars />
      <div className="hero-content">
        <div className="hero-body">
          <p className="hero-line mono hero-status">
            <span className="status-dot status-dot--active" />
            RUN 001 &nbsp;/&nbsp; STATUS: ACTIVE
          </p>
          <h1 className="hero-line hero-name">{profile.name}</h1>
          <p className="hero-line hero-tagline">{profile.tagline}</p>
          <p className="hero-line hero-summary">{profile.summary}</p>
          <div className="hero-line hero-actions">
            <a className="btn btn-primary" href="#projects">
              View work
            </a>
            <a className="btn btn-ghost" href="#contact">
              Get in touch
            </a>
          </div>
        </div>
        <div className="hero-photo-frame">
          <div className="hero-photo-glow" aria-hidden="true" />
          <div className="hero-photo-inner">
            <Image
              src="/sanath.jpg"
              alt="Sanath Chinthamalla"
              width={1160}
              height={1182}
              className="hero-photo"
              priority
            />
          </div>
        </div>
      </div>
    </header>
  );
}
