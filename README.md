# Sanath Chinthamalla — Portfolio

A modern, responsive personal portfolio built with Next.js and GSAP, showcasing my projects, technical skills, education, certifications, and development experience.

## 🌐 Live Demo

**Portfolio:** https://sanath-dev.vercel.app

## ✨ Features

- Responsive design for desktop and mobile
- Scroll-based animations powered by GSAP and ScrollTrigger
- Custom workflow-pipeline inspired UI
- Projects section with technology stacks and links
- Skills and education sections
- Certifications showcase
- Contact section with LinkedIn and GitHub links
- Centralized portfolio content management

## 🎨 Design Concept

The portfolio is built around a visual metaphor inspired by ERP/CRM workflow pipelines.

A vertical line runs through the page, connecting each section as a numbered stage. Status nodes change as the user scrolls through the page, creating an interactive workflow-like experience.

This concept is inspired by the ERP/CRM projects I have worked on, including FlowOps and Fundsroom.

## 🛠️ Tech Stack

- **Next.js 16** — App Router
- **TypeScript** — Type-safe development
- **GSAP** — Animations
- **GSAP ScrollTrigger** — Scroll-based interactions
- **CSS** — Custom styling and design tokens
- **Space Grotesk** — Display typography
- **IBM Plex Sans** — Body typography
- **IBM Plex Mono** — Labels and tags

## 📸 Preview

Visit the live portfolio to explore the complete design and animations:

**https://sanath-dev.vercel.app**

## 📁 Project Structure

```text
app/
├── layout.tsx
├── page.tsx
└── globals.css

components/
├── Nav.tsx
├── Hero.tsx
├── Pipeline.tsx
├── Section.tsx
├── About.tsx
├── Skills.tsx
├── Education.tsx
├── Projects.tsx
└── Contact.tsx

content/
└── data.ts

public/
└── sanath.jpg
