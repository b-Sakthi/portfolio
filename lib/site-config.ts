export const siteConfig = {
  name: "Sakthi B",
  shortName: "SAKTHI B",
  role: "Cloud & DevOps Systems | Applied AI & Distributed Infrastructure",
  location: "Bengaluru, India",
  email: "sakthibalamurugan06@gmail.com",
  phone: "+91 6362163738",
  githubUrl: "https://github.com/b-Sakthi",
  githubHandle: "b-Sakthi",
  linkedinUrl: "https://www.linkedin.com/in/sakthi-b-5298aa356/",
  linkedinConfigured: true,
  /**
   * Canonical URL placeholder for static export metadata, sitemap, and robots.txt.
   * Override via NEXT_PUBLIC_SITE_URL in Cloudflare Pages environment variables.
   */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://sakthib.pages.dev",
  /**
   * Static resume PDF served from public/Sakthi_B_Resume.pdf.
   * /resume/ also remains available as a web view.
   */
  resumeUrl: "/Sakthi_B_Resume.pdf",
  /**
   * Cloudflare Worker base URL for contact submissions and admin inbox APIs.
   * Defaults to the production Worker (https://sakthi-portfolio-contact-worker.sakthib.workers.dev);
   * override via NEXT_PUBLIC_WORKER_URL (e.g. http://127.0.0.1:8787 during local wrangler dev).
   */
  workerUrl: (
    process.env.NEXT_PUBLIC_WORKER_URL ||
    process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ||
    "https://sakthi-portfolio-contact-worker.sakthib.workers.dev"
  ).replace(/\/+$/, ""),
  contactFormEndpoint: (
    process.env.NEXT_PUBLIC_WORKER_URL ||
    process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ||
    "https://sakthi-portfolio-contact-worker.sakthib.workers.dev"
  ).replace(/\/+$/, ""),
} as const;

export interface SkillGroup {
  id: string;
  category: string;
  summary: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "programming",
    category: "Programming Languages",
    summary: "Core languages for backend services, algorithms, and systems problem-solving.",
    items: ["Python", "Java", "C++"],
  },
  {
    id: "webdev",
    category: "Web Development",
    summary: "Accessible, responsive web applications with modern JavaScript, TypeScript, React, and Next.js.",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    id: "backend",
    category: "Backend & Databases",
    summary: "Async APIs, relational schemas, atomic concurrency, and real-time persistence.",
    items: [
      "FastAPI",
      "Node.js",
      "MongoDB",
      "PostgreSQL",
      "SQLAlchemy",
      "Alembic",
      "Supabase",
      "MySQL",
      "REST APIs",
    ],
  },
  {
    id: "cloud",
    category: "Cloud & DevOps",
    summary: "Containerized workloads, serverless cloud runtimes, IaC, and automated CI/CD.",
    items: [
      "Docker",
      "Docker Compose",
      "Kubernetes",
      "GitHub Actions",
      "CI/CD",
      "GCP Cloud Run",
      "Azure",
      "AWS",
      "Terraform",
      "Vercel",
    ],
  },
  {
    id: "ai-tools",
    category: "AI/ML & Tools",
    summary: "Computer vision pipelines, LLM orchestration, caching, and automated testing.",
    items: [
      "YOLO",
      "Ultralytics",
      "OpenCV",
      "Groq LLM APIs",
      "Pytest",
      "Git",
      "GitHub",
      "Linux",
      "Redis",
    ],
  },
];

export interface CredentialItem {
  index: string;
  type: "Education" | "Certification";
  title: string;
  institution: string;
  period: string;
  location: string;
  highlight: string;
  details: string;
}

export const educationAndCertifications: CredentialItem[] = [
  {
    index: "01",
    type: "Education",
    title: "B.Tech Computer Science and Engineering (Cloud Computing)",
    institution: "Alliance University",
    period: "2023 – 2027",
    location: "Bengaluru, India",
    highlight: "CGPA: 7.9 / 10",
    details:
      "Undergraduate specialization in cloud computing, distributed systems, full-stack software engineering, and applied AI.",
  },
  {
    index: "02",
    type: "Certification",
    title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    institution: "Oracle",
    period: "2026",
    location: "Cloud & AI",
    highlight: "Certified",
    details:
      "Industry certification covering foundational AI/ML concepts, large language models, generative AI workflows, and Oracle Cloud Infrastructure AI services (2025 exam edition, awarded 2026).",
  },
  {
    index: "03",
    type: "Certification",
    title: "Microsoft Azure Fundamentals (AZ-900)",
    institution: "Microsoft",
    period: "June 2025",
    location: "Cloud Computing",
    highlight: "AZ-900",
    details:
      "Validated understanding of cloud architecture concepts, Azure core services, security, governance, and pricing models.",
  },
  {
    index: "04",
    type: "Certification",
    title: "Introduction to HTML5",
    institution: "Coursera",
    period: "August 2024",
    location: "Web Foundations",
    highlight: "Completed",
    details:
      "Semantic HTML5 document structure, accessibility fundamentals, and standards-compliant web markup.",
  },
];
