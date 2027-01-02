export const siteConfig = {
  name: "Sakthi B",
  shortName: "SAKTHI B",
  role: "Software Engineering · Cloud & DevOps · Applied AI",
  availability: "Open to Software Engineering Internships — 2027",
  cgpa: "8.1",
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

export interface AchievementStat {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export const achievementStats: AchievementStat[] = [
  {
    id: "github-contributions",
    value: "936+",
    label: "GitHub Contributions",
    detail: "Consistent open-source & engineering activity",
  },
  {
    id: "merged-prs",
    value: "9",
    label: "Merged Open-Source PRs",
    detail: "Kubernetes SIGs, pyinfra, Enterprise RAG Engine, HTTP Release Gate, gitea-mq, BondFoundry, Enforra & Foundry",
  },
  {
    id: "engineering-projects",
    value: "6+",
    label: "Engineering Projects",
    detail: "Cloud, DevOps, AI & Full-Stack systems",
  },
  {
    id: "cgpa",
    value: "8.1",
    label: "CGPA",
    detail: "B.Tech CSE (Cloud), Alliance University",
  },
];

export interface SkillGroup {
  id: string;
  category: string;
  summary: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "programming",
    category: "Programming",
    summary: "Core languages for backend services, algorithms, and systems engineering.",
    items: ["Python", "JavaScript", "TypeScript", "Java", "C++"],
  },
  {
    id: "frontend",
    category: "Frontend",
    summary: "Accessible, responsive interfaces built with modern React and Next.js.",
    items: ["React", "Next.js", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    id: "backend",
    category: "Backend",
    summary: "Async APIs, relational data modeling, and scalable server architectures.",
    items: ["FastAPI", "Node.js", "REST APIs", "SQLAlchemy"],
  },
  {
    id: "databases",
    category: "Databases",
    summary: "Relational and document stores with atomic concurrency and real-time sync.",
    items: ["PostgreSQL", "MongoDB", "MySQL", "Supabase"],
  },
  {
    id: "cloud-devops",
    category: "Cloud and DevOps",
    summary: "Containerized workloads, orchestration, IaC, and automated CI/CD pipelines.",
    items: ["Docker", "Kubernetes", "GitHub Actions", "GCP", "AWS", "Terraform"],
  },
  {
    id: "ai-cv",
    category: "AI and Computer Vision",
    summary: "Real-time object detection, video analytics, and guarded LLM integrations.",
    items: ["OpenCV", "YOLO", "LLM APIs"],
  },
];

export interface CredentialItem {
  index: string;
  type: "Education" | "Certification" | "Internship";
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
    highlight: "CGPA: 8.1 / 10",
    details:
      "Undergraduate specialization in cloud computing, distributed systems, full-stack software engineering, and applied AI.",
  },
  {
    index: "02",
    type: "Internship",
    title: "Quantum Computing Virtual Internship",
    institution: "1M1B (Supported by AICTE · IBM SkillsBuild)",
    period: "Nov – Dec 2026 (6 weeks)",
    location: "Virtual",
    highlight: "Completed · Dec 30, 2026",
    details:
      "6-week virtual internship program in Quantum Computing organized by 1M1B and supported by AICTE in collaboration with IBM SkillsBuild.",
  },
  {
    index: "03",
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
    index: "04",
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
    index: "05",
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
