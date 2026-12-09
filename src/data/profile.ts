/**
 * Single source of truth for all portfolio content.
 * Edit this file to update the site — no component changes needed.
 */

export const profile = {
  name: "Durga Phukan",
  role: "Full-Stack Developer",
  specialty: "Frontend Architecture Specialist",
  current: "Software Engineer II at Weir Group",
  yearsOfExperience: "5+",
  location: "Bengaluru, India",
  headline:
    "I design and build scalable web products — architecture-first React frontends, robust Node.js APIs and well-modelled PostgreSQL databases.",
  summary:
    "Full-Stack Developer with 5+ years of experience shipping production software, from healthcare platforms to enterprise customer portals. I specialise in frontend architecture — component systems, performance, accessibility and maintainable code at scale — and I'm equally comfortable owning the backend services and database layer behind it.",
  email: "durgaphukan99@gmail.com",
  // Put your resume PDF in /public and set e.g. "/Durga_Phukan_Resume.pdf" to show Download buttons.
  resumeUrl: "",
  links: {
    linkedin: "https://www.linkedin.com/in/durga-phukan-1b125a1a1/",
    github: "https://github.com/DurgaPhukan",
    instagram: "https://www.instagram.com/explorer_404_",
  },
};

export const highlights = [
  { value: "5+ yrs", label: "Full-stack engineering experience" },
  { value: "40%", label: "Faster load times on a healthcare platform redesign" },
  { value: "Enterprise", label: "Frontend lead on global.weir, a global client platform" },
  { value: "Live", label: "Kaziranga Flavours marketplace — built & shipped solo" },
];

export const experience = [
  {
    company: "Weir Group PLC",
    role: "Software Engineer II (Senior Full-Stack Developer)",
    period: "Apr 2025 – Present",
    location: "Bengaluru, India",
    points: [
      "Leading full-stack development for global.weir, the primary digital experience platform for Weir's global clients — focused on performance, scalability, accessibility and responsiveness.",
      "Contributing to the organisation-wide component library and backend services, enabling consistent UI/UX and reuse across multiple business applications.",
      "Building enterprise applications including Identity & Access Management (IAM) and Customer Portal platforms.",
      "Reviewing code and guiding junior developers on performance, security and maintainability across frontend and backend.",
      "Refactoring legacy code and optimising frontend and backend performance, improving load times and engagement.",
    ],
    tech: ["React", "TypeScript", "Node.js", "PostgreSQL", "Component library"],
  },
  {
    company: "TechVariable",
    role: "Senior Frontend / Full-Stack Engineer",
    period: "Aug 2022 – Mar 2025",
    location: "Guwahati, India",
    points: [
      "Led the full-stack redesign of a complex healthcare platform, improving load times by 40% through optimised React components and backend caching.",
      "Designed and implemented a Role-Based Access Control (RBAC) system across frontend and backend, improving data security and access management by 20%.",
      "Championed analytics integration (Amplitude, Sisense), enabling data-driven personalisation and lifting user engagement by 30% within six months.",
      "Designed GraphQL endpoints and built real-time patient-monitoring and approval-workflow dashboards.",
      "Contributed to architecture of two data-engineering products (Datasteroid, Neptune-Connect) and mentored junior developers.",
    ],
    tech: ["React", "MUI", "GraphQL", "PostgreSQL", "RBAC", "Amplitude", "Sisense"],
  },
  {
    company: "Torry Harris Integration Solutions",
    role: "Associate Software Engineer (Frontend)",
    period: "Nov 2021 – Aug 2022",
    location: "Bengaluru, India",
    points: [
      "Built a React single-page application that improved user-interaction speed by 50% and customer-satisfaction scores by 15%.",
      "Developed pixel-perfect, reusable UI components in React and Material UI from Figma designs.",
      "Integrated RESTful APIs end to end, reducing server response times by 20%.",
    ],
    tech: ["React", "Material UI", "REST APIs", "Figma"],
  },
];

export const flagshipProject = {
  name: "Kaziranga Flavours",
  tagline: "A full-stack e-commerce marketplace for authentic Assamese products.",
  url: "https://kazirangaflavours.trade/",
  displayUrl: "kazirangaflavours.trade",
  status: "Live · Beta",
  role: "Full-Stack Developer & Founder (personal project)",
  description:
    "Kaziranga Flavours connects sellers of Assamese food, handloom and traditional products with customers across India. I'm independently designing, building and running it end to end — from requirements and UI/UX through backend, database, security and cloud deployment.",
  columns: [
    {
      title: "What I'm building",
      items: [
        "Two-sided marketplace: sellers list products, customers shop across India",
        "Full product lifecycle: requirements, UI/UX design, testing, deployment, iteration on user feedback",
        "Independent ownership of frontend, backend, database and infrastructure",
      ],
    },
    {
      title: "Engineering focus",
      items: [
        "Maintainable architecture designed for growth in users, sellers and transactions",
        "Database design and optimisation, API integration, authentication and security",
        "Cost-conscious cloud infrastructure during beta, with a plan for monitoring and scale",
      ],
    },
    {
      title: "Roadmap",
      items: [
        "Expanded seller onboarding",
        "Improved user and order management",
        "Online payment gateway integration",
        "Stronger platform security and production-grade hosting",
      ],
    },
  ],
  tags: ["E-commerce", "Marketplace", "Full-Stack", "Database design", "Auth & security", "Cloud deployment"],
};

export const otherProjects = [
  {
    name: "Health Point",
    year: "2025",
    description:
      "Appointment-booking product connecting patients with medical professionals. Google, phone and email sign-in with OTP, location-based doctor availability, and WebSocket chat and notifications.",
    tech: ["Next.js", "NestJS", "TypeScript", "PostgreSQL", "Tailwind", "WebSocket", "Twilio", "SendGrid"],
  },
  {
    name: "Chatify",
    year: "2024",
    description:
      "Real-time chat application where users create, schedule and join chat rooms. JWT and Google authentication with Socket.IO messaging.",
    tech: ["Next.js", "NestJS", "TypeScript", "MongoDB", "Socket.IO", "Tailwind"],
  },
  {
    name: "Train Ticket Reservation",
    year: "2022",
    description:
      "Ticket-booking system with a REST API, JWT authentication and an admin dashboard for managing train schedules.",
    tech: ["React", "Prisma", "SQLite", "Material UI"],
  },
];

export const skillGroups = [
  {
    title: "Frontend Architecture",
    accent: "primary",
    blurb: "My core strength — designing UIs that scale with the product and the team.",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "Redux",
      "Material UI",
      "Tailwind CSS",
      "HTML5 & CSS3",
      "Component libraries",
      "CMS",
      "Performance & accessibility",
    ],
  },
  {
    title: "Backend",
    accent: "secondary",
    blurb: "Clean, secure, well-structured services behind the interface.",
    skills: [
      "Node.js",
      "NestJS",
      "Express",
      "Fastify",
      "GraphQL",
      "REST APIs",
      "WebSocket / Socket.IO",
      "RBAC & authentication",
      "LLM integrations",
    ],
  },
  {
    title: "Databases",
    accent: "tertiary",
    blurb: "Data models that stay fast and consistent as products grow.",
    skills: ["PostgreSQL", "MongoDB", "SQL", "Prisma", "Schema design", "Query optimisation"],
  },
  {
    title: "Cloud, DevOps & Tools",
    accent: "quaternary",
    blurb: "Shipping reliably, collaborating cleanly.",
    skills: [
      "Docker",
      "Linux",
      "Azure (Fundamentals certified)",
      "Git, GitHub & Bitbucket",
      "Jira",
      "Postman",
      "Python · Java · Go",
      "GitHub Copilot & Cursor",
    ],
  },
];

export const certifications = [
  "Microsoft Certified: Azure Fundamentals",
  "Cutshort Certified: React.js",
  "Cutshort Certified: Node.js",
  "Cutshort Certified: HTML/CSS",
  "Developing an AI/ML Data Strategy: Data Analytics & Data Ethics",
];

export const strengths = [
  {
    title: "Frontend architecture",
    text: "Component boundaries, data flow and styling strategy decided up front — I contribute to an organisation-wide component library used across multiple business applications.",
  },
  {
    title: "Full-stack ownership",
    text: "I take features from idea to production — UI, API, database and deployment — and I run a live marketplace of my own, Kaziranga Flavours, end to end.",
  },
  {
    title: "Security & scale",
    text: "Designed RBAC across frontend and backend, and work on IAM and customer-portal platforms where access control and reliability matter.",
  },
  {
    title: "Mentorship & quality",
    text: "Rigorous code reviews and mentoring junior developers on performance, accessibility and maintainability.",
  },
];

export const education = [
  {
    title: "B.Eng. — Electronics & Telecommunication Engineering",
    institution: "BVEC, Assam (Assam Science and Technology University)",
    period: "2017 – 2021",
    detail: "79.36%",
  },
];

export const navItems = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "project", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];
