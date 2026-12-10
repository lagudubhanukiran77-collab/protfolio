export interface SkillItem {
  name: string;
  level: string;
  note: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  group: "analytics" | "engineering";
  subtitle: string;
  skills: SkillItem[];
}

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  category: string;
  tagline: string;
  image: string;
  imageFallback: string;
  statusLabel: string;
  technologies: string[];
  summary: string;
  overview: string;
  roleAndContributions: string[];
  workflowOrArchitecture: {
    title: string;
    detail: string;
  }[];
  verificationDetails: {
    dataset: string;
    preprocessing: string;
    algorithm: string;
    evaluationMetrics: string;
  };
  githubUrl: string;
  githubNote: string;
  isRepoPlaceholder: boolean;
}

export interface InnovationEntry {
  id: string;
  title: string;
  event: string;
  focus: string;
  status: string;
  image: string;
  problemStatement: string;
  contribution: string[];
  tags: string[];
}

export const PERSONAL_INFO = {
  name: "Bhanu Kiran",
  shortMark: "BK",
  title: "Aspiring Data Analyst | Data Science Student",
  college: "Visakha Institute of Engineering and Technology (VIET)",
  degree: "B.Tech – Data Science",
  period: "2024–2028",
  expectedGraduation: "2028",
  careerGoal: "Data Engineer",
  email: "lagudubhanukiran77@gmail.com",
  phone: "+91 9502116787",
  phoneDisplay: "+91 9502116787",
  linkedin: "https://www.linkedin.com/in/bhanu-kiran-lagudu-1999b4330/",
  github: "https://github.com/lagudubhanukiran77-collab",
  portraitWebp: "/images/bhanu-kiran-portrait.webp",
  portraitJpg: "/images/bhanu-kiran-portrait.jpg",
  heroVideo: "/media/hero-loop.mp4",
  heroPosterWebp: "/images/hero-poster.webp",
  heroPosterJpg: "/images/hero-poster.jpg",
  heroTagline:
    "I enjoy transforming raw information into meaningful insights and building technology-driven solutions to real-world problems.",
};

export const VERIFIED_METRICS = [
  { value: "2024–2028", label: "B.Tech Data Science Track", detail: "VIET Undergraduate" },
  { value: "03", label: "Core Portfolio Projects", detail: "Analytics & Full-Stack" },
  { value: "09", label: "Technical Stack Tools", detail: "Honest Skill Scope" },
  { value: "Data Eng.", label: "Long-Term Trajectory", detail: "Analytics -> Engineering" },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming & Querying",
    group: "analytics",
    subtitle: "Core data manipulation & query logic",
    skills: [
      {
        name: "Python",
        level: "Basic",
        note: "Foundational syntax, data structures, and exploratory analysis scripts",
      },
      {
        name: "SQL",
        level: "Foundational",
        note: "Structured queries, filtering, aggregations, and relational table basics",
      },
    ],
  },
  {
    id: "data-analytics",
    title: "Data Analytics & BI",
    group: "analytics",
    subtitle: "Visual storytelling & reporting",
    skills: [
      {
        name: "Power BI",
        level: "Basic",
        note: "Introductory dashboard building, data cleaning, and visual reporting",
      },
    ],
  },
  {
    id: "web-technologies",
    title: "Web Technologies",
    group: "engineering",
    subtitle: "Semantic markup & responsive interfaces",
    skills: [
      {
        name: "HTML",
        level: "Practical Exposure",
        note: "Semantic document structure and accessible layouts",
      },
      {
        name: "CSS",
        level: "Practical Exposure",
        note: "Responsive styling, modern layout grids, and UI polish",
      },
      {
        name: "JavaScript",
        level: "Practical Exposure",
        note: "Interactive DOM behaviors and client-side application logic",
      },
    ],
  },
  {
    id: "development",
    title: "Application Development",
    group: "engineering",
    subtitle: "Modern full-stack frameworks",
    skills: [
      {
        name: "React.js",
        level: "Project Exposure",
        note: "Component-driven UI interfaces built during academic platform work",
      },
      {
        name: "Node.js",
        level: "Project Exposure",
        note: "Server-side REST routing and application logic integration",
      },
    ],
  },
  {
    id: "database",
    title: "Database Systems",
    group: "engineering",
    subtitle: "Document & cloud persistence",
    skills: [
      {
        name: "MongoDB",
        level: "Project Exposure",
        note: "Document modeling and cloud database integration with MongoDB Atlas",
      },
    ],
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "cancer-prediction",
    title: "Cancer Prediction",
    category: "Healthcare Analytics / Machine Learning",
    tagline:
      "Exploring how structured data analysis and predictive modeling can support healthcare problem investigation.",
    image: "/images/project-cancer.webp",
    imageFallback: "/images/project-cancer.jpg",
    statusLabel: "Case Study · Verification in Progress",
    technologies: ["Python (Basic)", "Data Preprocessing", "Analytical Workflow Design"],
    summary:
      "A cancer-related prediction project exploring how data-driven techniques can support healthcare problem analysis, structured around clean preprocessing and honest evaluation criteria.",
    overview:
      "Healthcare datasets require rigorous discipline before any model metric can be trusted. This exploration focused on structuring a cancer-prediction problem workflow: understanding feature types, preparing data cleanly for modeling, and designing an analytical pipeline that prioritizes transparency over unverified claims.",
    roleAndContributions: [
      "Framed the healthcare prediction problem from an exploratory data science perspective.",
      "Outlined the data cleaning, feature inspection, and train/test validation workflow.",
      "Documented open verification checkpoints so dataset citations, algorithm parameters, and exact metrics are published only after code verification.",
    ],
    workflowOrArchitecture: [
      {
        title: "01. Problem Framing",
        detail:
          "Defined the binary/diagnostic prediction scope and identified why healthcare contexts demand traceable inputs and false-negative awareness.",
      },
      {
        title: "02. Data Preprocessing Plan",
        detail:
          "Structured missing-value inspection, numeric scaling considerations, and class-balance checks prior to model fitting.",
      },
      {
        title: "03. Model & Evaluation Framework",
        detail:
          "Prepared evaluation template around confusion matrix, precision/recall, and classification consistency without fabricating baseline numbers.",
      },
    ],
    verificationDetails: {
      dataset: "Dataset source & exact sample count to be added after repository verification.",
      preprocessing:
        "Missing-value checks, feature formatting, and target-variable alignment structured in workflow.",
      algorithm: "Algorithm selection & tuned parameters pending final source verification.",
      evaluationMetrics:
        "Evaluation metrics intentionally withheld until verified notebook outputs are published.",
    },
    githubUrl: "https://github.com/lagudubhanukiran77-collab",
    githubNote: "GitHub Repository Placeholder — links to Bhanu's GitHub profile until project repo is published.",
    isRepoPlaceholder: true,
  },
  {
    slug: "datasphere",
    title: "DataSphere",
    category: "College Management / Full-Stack Development",
    tagline:
      "An AI-powered college department management platform built to organize academic information and student-facing services.",
    image: "/images/project-datasphere.webp",
    imageFallback: "/images/project-datasphere.jpg",
    statusLabel: "Academic Platform · Full-Stack",
    technologies: ["React.js", "Node.js", "MongoDB Atlas"],
    summary:
      "An AI-powered college department management platform designed to centralize academic schedules, departmental records, and student-facing services under one cohesive interface.",
    overview:
      "Academic departments often juggle fragmented spreadsheets, notice boards, and student queries across disconnected channels. DataSphere was conceptualized and developed as a unified department portal connecting a responsive React.js interface with Node.js APIs and MongoDB Atlas cloud storage.",
    roleAndContributions: [
      "Contributed to planning and structuring core department modules for organizing academic information and student-facing workflows.",
      "Collaborated on the full-stack architecture connecting React.js UI components with Node.js service routes and MongoDB Atlas collections.",
      "Focused on clarity of data organization so students and faculty can locate departmental resources quickly.",
    ],
    workflowOrArchitecture: [
      {
        title: "01. React.js Interface Layer",
        detail:
          "Component-based views tailored to department announcements, student resources, and structured academic navigation.",
      },
      {
        title: "02. Node.js Service Layer",
        detail:
          "API endpoints designed to route student-facing service requests and synchronize departmental data updates.",
      },
      {
        title: "03. MongoDB Atlas Persistence",
        detail:
          "Cloud-hosted document collections organizing student records, notices, and AI-assisted departmental query structures.",
      },
    ],
    verificationDetails: {
      dataset: "Structured departmental academic records and student service schemas.",
      preprocessing: "Input validation and document schema normalization across Node.js routes.",
      algorithm: "Full-stack request handling with AI-assisted academic information workflows.",
      evaluationMetrics: "Evaluated through functional module planning and student-facing usability.",
    },
    githubUrl: "https://github.com/lagudubhanukiran77-collab",
    githubNote: "GitHub Repository Placeholder — connects to Bhanu's GitHub profile.",
    isRepoPlaceholder: true,
  },
  {
    slug: "course-hub",
    title: "Course Hub",
    category: "Web Development / Learning Platform",
    tagline:
      "A clean educational platform concept organizing learning resources, mentor guidance, subscriptions, certificates, and career roles.",
    image: "/images/project-coursehub.webp",
    imageFallback: "/images/project-coursehub.jpg",
    statusLabel: "MSME Training Project · Web Foundations",
    technologies: ["HTML", "CSS", "JavaScript"],
    summary:
      "A learning-resource platform concept built during MSME Web Development Training to structure courses, mentor guidance, subscription tiers, certification details, and target job roles.",
    overview:
      "Early-stage learners frequently struggle to connect what they study with real career roles and mentorship paths. Course Hub brings curated study tracks, mentor overview sections, subscription clarity, certificate pathways, and role mapping together in a fast, responsive web experience built with foundational web standards.",
    roleAndContributions: [
      "Designed and implemented multi-section semantic HTML layouts and responsive CSS styling.",
      "Added interactive JavaScript navigation and structured content views for mentor guidance, subscriptions, certificates, and career roles.",
      "Built as a practical hands-on deliverable during MSME Web Development Training.",
    ],
    workflowOrArchitecture: [
      {
        title: "01. Resource & Track Organization",
        detail:
          "Categorized learning pathways clearly mapped to practical skills and target industry roles.",
      },
      {
        title: "02. Mentor & Certificate Clarity",
        detail:
          "Dedicated informational architecture explaining mentor guidance touchpoints, subscription options, and certificate criteria.",
      },
      {
        title: "03. Responsive Front-End Standards",
        detail:
          "Pure HTML, CSS, and vanilla JavaScript ensuring lightweight loading and clean mobile adaptation.",
      },
    ],
    verificationDetails: {
      dataset: "Structured curriculum catalog, career role mappings, and resource metadata.",
      preprocessing: "Semantic content grouping and responsive grid structuring.",
      algorithm: "Client-side JavaScript DOM interactions without external runtime bloat.",
      evaluationMetrics: "Completed as an MSME Web Development Training practical project.",
    },
    githubUrl: "https://github.com/lagudubhanukiran77-collab",
    githubNote: "GitHub Repository Placeholder — connects to Bhanu's GitHub profile.",
    isRepoPlaceholder: true,
  },
];

export const INNOVATIONS: InnovationEntry[] = [
  {
    id: "agri-mind",
    title: "AGRI-MIND — Multilingual AI Agriculture Concept",
    event: "HackWithAditya · Agriculture Hackathon Involvement",
    focus: "AI-Enabled Multi-Crop & Regional Indian Language Support",
    status: "Hackathon Concept & Team Exposure",
    image: "/images/innovation-agrimind.webp",
    problemStatement:
      "Many agricultural decision tools overlook regional linguistic diversity and varied crop requirements faced by Indian farmers. AGRI-MIND explored how AI-assisted workflows could deliver accessible crop guidance across multiple crops and Indian languages.",
    contribution: [
      "Participated in hackathon problem framing and collaborative solution design around real-world agricultural accessibility.",
      "Contributed to structuring multi-crop context and regional Indian language considerations within the team concept.",
      "Focused on practical clarity and user-centered presentation during HackWithAditya hackathon participation.",
    ],
    tags: ["AGRI-MIND", "HackWithAditya", "Multi-Crop Concept", "Indian Languages", "Team Collaboration"],
  },
];

export const LEADERSHIP_DSPIRE = {
  clubName: "DSPIRE",
  subtitle: "Data Science Branch Club · VIET",
  headline: "Building Beyond Myself.",
  description:
    "Contributing actively to DSPIRE, our Data Science branch technical community at VIET — helping foster peer learning, structured team coordination, collaborative problem-solving, and student-led innovation initiatives.",
  pillars: [
    {
      title: "Technical Community Participation",
      detail: "Engaging peers around foundational data science concepts, analytics tooling, and practical project exploration.",
    },
    {
      title: "Team Coordination",
      detail: "Coordinating student groups, aligning responsibilities, and supporting smooth execution of departmental technical activities.",
    },
    {
      title: "Collaborative Problem-Solving",
      detail: "Working alongside fellow students to break down technical challenges and iterate on shared ideas.",
    },
    {
      title: "Student Engagement & Innovation",
      detail: "Encouraging participation in hackathons, peer workshops, and curiosity-driven engineering projects.",
    },
  ],
};

export const EDUCATION_AND_TRAINING = {
  education: {
    degree: "B.Tech – Data Science",
    institution: "Visakha Institute of Engineering and Technology (VIET)",
    period: "2024–2028",
    graduation: "Expected Graduation: 2028",
    focusAreas: [
      "Data Science Foundations & Statistical Thinking",
      "Python Programming & Structured Querying (SQL)",
      "Data Visualization & Analytical Problem Solving",
      "Full-Stack Application Engineering Fundamentals",
    ],
  },
  training: {
    program: "MSME Web Development Training",
    summary:
      "Practical hands-on exposure to core web technologies (HTML, CSS, JavaScript) and modern AI tools, culminating in the Course Hub learning-resource platform concept.",
    highlights: [
      "Semantic HTML, CSS layout systems, and JavaScript interactivity",
      "Practical exploration of AI-assisted developer workflows",
      "Built the Course Hub structured web project concept",
    ],
  },
};
