export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface SkillItem {
  name: string;
  iconKey:
    | "html5"
    | "css3"
    | "javascript"
    | "typescript"
    | "react"
    | "nextjs"
    | "tailwind"
    | "python"
    | "nodejs"
    | "express"
    | "restapi"
    | "mysql"
    | "postgresql"
    | "mongodb"
    | "git"
    | "github"
    | "vscode"
    | "docker"
    | "postman";
}

export interface SkillCategory {
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: "Full-Stack" | "Frontend" | "Dashboard" | "CMS";
  shortDescription: string;
  highlights: string[];
  technologies: string[];
  thumbnail: string;
  githubUrl: string;
  liveDemoUrl: string;
  isPlaceholder: boolean;
}

export interface ServiceItem {
  title: string;
  description: string;
  iconName:
    | "layers"
    | "layout"
    | "server"
    | "webhook"
    | "database"
    | "gauge";
  deliverables: string[];
}

export interface JourneyItem {
  period: string;
  title: string;
  context: string;
  description: string;
  tags: string[];
  isEditableSample: boolean;
}

export const SITE_CONFIG = {
  name: "Shimelis",
  initials: "S.",
  brandLabel: "Shimelis.dev",
  role: "Full-Stack Developer",
  greeting: "Hi, I'm Shimelis.",
  headline: "Full-Stack Developer Building Modern Web Experiences.",
  intro:
    "I design and engineer responsive interfaces, reliable backend APIs, and scalable data models—turning complex requirements into clean, maintainable web software.",
  availabilityText: "Available for Opportunities",
  location: "Addis Ababa, Ethiopia · Open to Remote (Placeholder)",
  email: "hello@shimelis-dev.example",
  cvPath: "/cv/Shimelis-FullStack-Developer-CV-Sample.pdf",
  cvFileName: "Shimelis-FullStack-Developer-CV-Sample.pdf",
  profileImage: "/images/profile-placeholder.svg",
  socials: {
    github: "https://github.com/shimelis-placeholder",
    linkedin: "https://www.linkedin.com/in/shimelis-placeholder",
    email: "mailto:hello@shimelis-dev.example",
  },
  seo: {
    title: "Shimelis — Full-Stack Developer Portfolio",
    description:
      "Modern full-stack developer portfolio showcasing web applications, frontend & backend architecture, API design, and database engineering.",
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Services", href: "#services", id: "services" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export const ABOUT_CONTENT = {
  eyebrow: "About Me",
  heading: "Focused on building thoughtful, reliable products across the stack.",
  paragraphs: [
    "I'm a Full-Stack Developer passionate about crafting digital products that balance crisp user experience with clean, resilient architecture. Whether shaping an accessible component library on the frontend or modeling relational schemas on the backend, I care deeply about code clarity and real-world usability.",
    "My journey into software development grew out of curiosity for how interactive web systems work end to end—from browser rendering and state synchronization to RESTful service design, authentication flows, and database performance.",
    "I approach engineering with a structured problem-solving mindset: breaking ambiguous challenges into testable steps, writing readable TypeScript and Python, and continuously refining my craft as modern web ecosystems evolve.",
    "Right now, I am seeking internships, freelance collaborations, and remote full-stack engineering roles where I can contribute to meaningful products, learn alongside experienced teams, and grow as a software architect.",
  ],
  principles: [
    {
      title: "Product-Minded Engineering",
      description:
        "Every technical choice starts with the user—fast load times, intuitive flows, and accessible interfaces.",
    },
    {
      title: "Clean, Maintainable Architecture",
      description:
        "Strongly typed boundaries, modular components, and predictable API contracts built for long-term iteration.",
    },
    {
      title: "Continuous Learning",
      description:
        "Actively exploring modern TypeScript patterns, cloud-ready container workflows, and database optimization.",
    },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Frontend",
    subtitle: "Accessible interfaces, responsive layouts & state architecture",
    items: [
      { name: "HTML5", iconKey: "html5" },
      { name: "CSS3", iconKey: "css3" },
      { name: "JavaScript", iconKey: "javascript" },
      { name: "TypeScript", iconKey: "typescript" },
      { name: "React.js", iconKey: "react" },
      { name: "Next.js", iconKey: "nextjs" },
      { name: "Tailwind CSS", iconKey: "tailwind" },
    ],
  },
  {
    title: "Backend",
    subtitle: "Server logic, authentication & structured API services",
    items: [
      { name: "Python", iconKey: "python" },
      { name: "Node.js", iconKey: "nodejs" },
      { name: "Express.js", iconKey: "express" },
      { name: "REST APIs", iconKey: "restapi" },
    ],
  },
  {
    title: "Database",
    subtitle: "Relational schema design, querying & document modeling",
    items: [
      { name: "MySQL", iconKey: "mysql" },
      { name: "PostgreSQL", iconKey: "postgresql" },
      { name: "MongoDB", iconKey: "mongodb" },
    ],
  },
  {
    title: "Tools",
    subtitle: "Version control, API testing, containers & daily workflow",
    items: [
      { name: "Git", iconKey: "git" },
      { name: "GitHub", iconKey: "github" },
      { name: "VS Code", iconKey: "vscode" },
      { name: "Docker", iconKey: "docker" },
      { name: "Postman", iconKey: "postman" },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "ecommerce-platform",
    title: "E-Commerce Platform",
    category: "Full-Stack",
    shortDescription:
      "A modern storefront and inventory platform featuring product filtering, persistent cart state, checkout workflows, and an admin order dashboard.",
    highlights: [
      "Server-rendered catalog pages with category & price filtering",
      "REST API endpoints for cart persistence and order lifecycle",
      "Normalized PostgreSQL product, user, and order schema",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
    thumbnail: "/images/projects/ecommerce-platform.svg",
    githubUrl: "https://github.com/shimelis-placeholder/ecommerce-platform",
    liveDemoUrl: "https://ecommerce-demo.shimelis-placeholder.example",
    isPlaceholder: true,
  },
  {
    id: "task-management-app",
    title: "Task Management Application",
    category: "Full-Stack",
    shortDescription:
      "A collaborative workspace for organizing sprints and daily tasks with Kanban columns, priority tagging, due-date tracking, and role-based boards.",
    highlights: [
      "Interactive board views with optimistic UI updates",
      "Express.js REST API with JWT session protection",
      "Flexible MongoDB document models for nested task lists",
    ],
    technologies: ["React.js", "TypeScript", "Express.js", "MongoDB", "Tailwind CSS"],
    thumbnail: "/images/projects/task-manager.svg",
    githubUrl: "https://github.com/shimelis-placeholder/task-management-app",
    liveDemoUrl: "https://tasks-demo.shimelis-placeholder.example",
    isPlaceholder: true,
  },
  {
    id: "personal-finance-dashboard",
    title: "Personal Finance Dashboard",
    category: "Dashboard",
    shortDescription:
      "An analytics-focused budgeting app for monitoring monthly cash flow, categorizing expenses, setting savings targets, and visualizing spending trends.",
    highlights: [
      "Interactive cash-flow visualizations and category breakdowns",
      "CSV import pipeline and Python-backed aggregation service",
      "Clean, responsive layout tailored for desktop and mobile review",
    ],
    technologies: ["Next.js", "TypeScript", "Python", "PostgreSQL", "Tailwind CSS"],
    thumbnail: "/images/projects/finance-dashboard.svg",
    githubUrl: "https://github.com/shimelis-placeholder/personal-finance-dashboard",
    liveDemoUrl: "https://finance-demo.shimelis-placeholder.example",
    isPlaceholder: true,
  },
  {
    id: "blog-management-system",
    title: "Blog Management System",
    category: "CMS",
    shortDescription:
      "An editorial publishing platform with a split-pane Markdown writer, draft/publish states, tag taxonomy, SEO metadata controls, and reader-friendly typography.",
    highlights: [
      "Live Markdown preview with syntax-highlighted code blocks",
      "Structured MySQL schema for authors, posts, and tags",
      "Clean REST endpoints with pagination and full-text search",
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MySQL", "Tailwind CSS"],
    thumbnail: "/images/projects/blog-cms.svg",
    githubUrl: "https://github.com/shimelis-placeholder/blog-management-system",
    liveDemoUrl: "https://blogcms-demo.shimelis-placeholder.example",
    isPlaceholder: true,
  },
];

export const SERVICES: ServiceItem[] = [
  {
    title: "Full-Stack Web Development",
    description:
      "End-to-end delivery of modern web applications from database architecture and server APIs to polished, responsive frontend experiences.",
    iconName: "layers",
    deliverables: ["Next.js & React Apps", "Auth & Data Persistence", "Production Deployment"],
  },
  {
    title: "Frontend Development",
    description:
      "Pixel-accurate, accessible user interfaces built with semantic HTML, TypeScript, React, and scalable Tailwind CSS component systems.",
    iconName: "layout",
    deliverables: ["Design Systems", "Responsive UI", "Smooth Micro-Interactions"],
  },
  {
    title: "Backend Development",
    description:
      "Reliable server-side applications with Node.js, Express.js, or Python—structured for security, input validation, and clean maintainability.",
    iconName: "server",
    deliverables: ["Business Logic", "Validation & Error Handling", "Dockerized Services"],
  },
  {
    title: "REST API Development",
    description:
      "Well-documented, predictable RESTful APIs with consistent status codes, pagination, filtering, and thorough Postman verification.",
    iconName: "webhook",
    deliverables: ["Resource Modeling", "Request Validation", "API Documentation"],
  },
  {
    title: "Database Design",
    description:
      "Thoughtful relational and document data modeling across PostgreSQL, MySQL, and MongoDB to keep queries fast and data consistent.",
    iconName: "database",
    deliverables: ["Schema Normalization", "Indexing Strategy", "Query Optimization"],
  },
  {
    title: "Website Optimization",
    description:
      "Auditing and improving Core Web Vitals, bundle sizes, semantic SEO structure, and accessibility so sites feel fast on every device.",
    iconName: "gauge",
    deliverables: ["Performance Audits", "SEO Metadata", "Accessibility Polish"],
  },
];

export const JOURNEY_TIMELINE: JourneyItem[] = [
  {
    period: "Phase 04 · Current Focus (Sample)",
    title: "Full-Stack Architecture & Production Readiness",
    context: "Independent Practice & Portfolio Engineering",
    description:
      "Building end-to-end TypeScript applications with Next.js, Node.js, PostgreSQL, and Docker—focusing on clean API contracts, accessibility, and deployment workflows.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Docker"],
    isEditableSample: true,
  },
  {
    period: "Phase 03 · Backend & Data Modeling (Sample)",
    title: "APIs, Databases & Server-Side Engineering",
    context: "Personal Projects & Technical Deep Dives",
    description:
      "Designed RESTful backends in Node.js, Express.js, and Python. Practiced relational schema design in MySQL/PostgreSQL, document modeling in MongoDB, and API testing with Postman.",
    tags: ["Node.js", "Express.js", "Python", "MySQL", "MongoDB"],
    isEditableSample: true,
  },
  {
    period: "Phase 02 · Modern Frontend (Sample)",
    title: "Component Systems & Interactive UI",
    context: "Project-Based Learning",
    description:
      "Transitioned from vanilla JavaScript into modular React and TypeScript applications, applying Tailwind CSS design tokens, responsive grids, and subtle motion.",
    tags: ["React.js", "TypeScript", "Tailwind CSS", "Git"],
    isEditableSample: true,
  },
  {
    period: "Phase 01 · Foundations (Sample)",
    title: "Web Fundamentals & Programming Core",
    context: "Early Programming Journey",
    description:
      "Started with semantic HTML5, modern CSS3 layout systems, JavaScript fundamentals, and core problem-solving habits using Git and VS Code.",
    tags: ["HTML5", "CSS3", "JavaScript", "VS Code"],
    isEditableSample: true,
  },
];
