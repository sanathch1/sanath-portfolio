export const profile = {
  name: "Sanath Chinthamalla",
  tagline: "Full-Stack Developer",
  summary:
    "I build the systems businesses run on underneath — ERP and CRM tools that track inventory, work orders, and customers as they move from queued to done. Comfortable across the stack: React and TypeScript on the front end, Node.js and PostgreSQL underneath, Docker to ship it.",
  email: "sanathch14@gmail.com",
  linkedin: "https://www.linkedin.com/in/sanath-chinthamalla-86b850335/",
  github: "https://github.com/sanathch1",
};

export const skills = [
  "React",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "Express.js",
  "PostgreSQL",
  "REST APIs",
  "JWT Auth",
  "Docker",
  "Python",
  "Java",
];

export const stats = [
  { value: "2", label: "Systems shipped" },
  { value: "100+", label: "LeetCode problems solved" },
  { value: "11", label: "Core tools in the stack" },
];

export const certifications = {
  status: "in-progress" as const,
  note: "Currently working through a few certifications — this section will fill in soon.",
};

export const education = {
  degree: "B.Tech, Computer Science & Engineering",
  school: "Parul University, Vadodara",
  period: "2022 — 2027",
};

export type Project = {
  id: string;
  status: "in-progress" | "done";
  name: string;
  description: string;
  stack: string[];
  link: string;
};

export const projects: Project[] = [
  {
    id: "FR-01",
    status: "done",
    name: "Fundsroom — Mini ERP + CRM",
    description:
      "A full-stack business management application for handling customers, inventory, sales, work orders, and internal transfers — a centralized system for day-to-day operations.",
    stack: ["React", "TypeScript", "Node.js", "Express.js", "PostgreSQL", "Docker", "JWT"],
    link: "https://github.com/sanathch1/fundsroom-mini-erp-crm",
  },
  {
    id: "FO-02",
    status: "done",
    name: "FlowOps — Operations ERP",
    description:
      "An operations management system covering inventory, work orders, internal transfers, customer orders, and stock movements — built around role-based access and workflow-driven operations.",
    stack: ["React", "TypeScript", "Node.js", "Express.js", "PostgreSQL", "Docker", "JWT"],
    link: "https://github.com/sanathch1/flowops-operations-erp",
  },
];
