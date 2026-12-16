export const navItems: [string, string][] = [
  ["home", "Home"],
  ["about", "About"],
  ["experience", "Engineering Journey"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["education", "Education"],
  ["certifications", "Certifications"],
];

export interface SkillGroup {
  title: string;
  items: [string, string][];
}

export const skills: SkillGroup[] = [
  {
    title: "Languages & Frameworks",
    items: [
      ["HTML5", "html5"],
      ["CSS3", "css3"],
      ["JavaScript", "javascript"],
      ["React", "react"],
      ["Tailwind CSS", "tailwindcss"],
      ["Bootstrap", "bootstrap"],
      ["Framer Motion", "framermotion"],
      ["Python", "python"],
      ["C", "c"],
      ["Java", "java"],
    ],
  },
  {
    title: "Backend & DevOps",
    items: [
      ["Node.js", "nodejs"],
      ["Express.js", "express"],
      ["REST API", "fastapi"],
      ["MongoDB", "mongodb"],
      ["MySQL", "mysql"],
      ["PostgreSQL", "postgresql"],
      ["Docker", "docker"],
      ["Git", "git"],
      ["GitHub", "github"],
      ["Postman", "postman"],
      ["Vercel", "vercel"],
      ["Netlify", "netlify"],
      ["Render", "render"],
      ["Hostinger", "hostinger"],
      ["Cloud Computing", "googlecloud"],
    ],
  },
  {
    title: "Tools & Platforms",
    items: [
      ["VS Code", "vscode"],
      ["Figma", "figma"],
      ["Linux", "linux"],
      ["PyCharm", "pycharm"],
      ["IntelliJ IDEA", "intellijidea"],
      ["Data Analysis & Visualization", "pandas"],
      ["WordPress", "wordpress"],
    ],
  },
  {
    title: "Emerging Technologies",
    items: [
      ["Machine Learning / Deep Learning", "tensorflow"],
      ["Blockchain", "blockchain"],
      ["Web3", "web3js"],
      ["Solidity", "solidity"],
      ["MetaMask", "metamask"],
      ["Ganache", "truffle"],
      ["ICP (Internet Computer)", "internetcomputer"],
    ],
  },
];

export interface ProjectRepoLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  stack: string[];
  labels: string[];
  visual: "chat" | "bank" | "ai" | "lms";
  image?: string;
  liveUrl?: string;
  featured?: boolean;
  repoLinks: ProjectRepoLink[];
}

export const projects: ProjectItem[] = [
  {
    number: "01",
    title: "UpSkillR",
    subtitle: "Learning Management System (LMS)",
    description:
      "UpSkillR is a full-stack Learning Management System (LMS) that provides a centralized platform for online learning and course management. It enables learners to explore courses, enroll, attend video lessons, and complete assessments, while instructors can create courses and track learner progress. Administrators manage users, courses, and overall platform activities through a dedicated dashboard.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT Authentication"],
    labels: ["Full Stack", "LMS", "Role-Based Access"],
    visual: "lms",
    image: "/projects/Screenshot%202026-12-15%20230931.png",
    liveUrl: "https://upskillr-learn-build-level-up.vercel.app/",
    featured: true,
    repoLinks: [
      { label: "Source Code", url: "https://github.com/tshetty1706/UpSkillR" },
    ],
  },
  {
    number: "02",
    title: "VidyaSetu",
    subtitle: "Scholarship Recommendation Platform",
    description:
      "Designed a platform where students enter profile details such as income, category, and marks and receive scholarship matches based on eligibility, using Python-based matching logic with a React.js interface.",
    stack: ["Python", "Machine Learning", "React.js"],
    labels: ["Machine Learning", "Python", "Full Stack"],
    visual: "ai",
    image: "/projects/Gemini_Generated_Image_kgwil6kgwil6kgwi.png",
    liveUrl: "https://vidyasetu-lilac.vercel.app/",
    repoLinks: [
      { label: "Source Code", url: "https://github.com/vaishnavi-naik07/VidyaSetu" },
    ],
  },
  {
    number: "03",
    title: "RizzChat – Real-Time Chat Application",
    subtitle: "Real-Time Messaging Platform",
    description:
      "Built a MERN chat application where authenticated users exchange text messages and images instantly over Socket.IO WebSockets, with messages and user data stored in MongoDB.",
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "Socket.IO"],
    labels: ["Frontend", "Backend", "Real-Time Communication"],
    visual: "chat",
    image: "/projects/Gemini_Generated_Image_fj13kafj13kafj13.png",
    liveUrl: "https://rizzchat-2307.web.app/",
    repoLinks: [
      { label: "Frontend Source Code", url: "https://github.com/vaishnavi-naik07/RizzChat-FE" },
      { label: "Backend Source Code", url: "https://github.com/vaishnavi-naik07/Rizzchat-BE" },
    ],
  },
  {
    number: "04",
    title: "VBS",
    subtitle: "Virtual Banking System",
    description:
      "Created a Java banking application for opening accounts and performing transactions such as deposits, withdrawals, and transfers, with account and transaction records stored in MySQL through JDBC.",
    stack: ["Java", "MySQL", "JDBC"],
    labels: ["Java", "Database Management", "Backend"],
    visual: "bank",
    image: "/projects/Gemini_Generated_Image_ljcm0ljcm0ljcm0l.png",
    repoLinks: [
      { label: "Source Code", url: "https://github.com/vaishnavi-naik07/VBS" },
    ],
  },
];

export interface EducationItem {
  date: string;
  title: string;
  institution: string;
  university?: string;
  status: string;
  grade: string;
  current?: boolean;
}

export const education: EducationItem[] = [
  {
    date: "2024 — 2028",
    title: "Bachelor of Engineering in Information Technology",
    institution: "Datta Meghe College of Engineering",
    university: "University of Mumbai",
    status: "Pursuing",
    grade: "CGPA 8.47",
    current: true,
  },
  {
    date: "2022 — 2024",
    title: "Higher Secondary Certificate (12th)",
    institution: "R.V. Nerulkar College",
    status: "Completed",
    grade: "80.87%",
  },
  {
    date: "2020 — 2022",
    title: "Secondary School Certificate (10th)",
    institution: "Model English School",
    status: "Completed",
    grade: "86.60%",
  },
];

export interface CertificationItem {
  eyebrow: string;
  title: string;
  issuer: string;
  year: string;
  skills?: string[];
  certificateUrl?: string;
}

export const certifications: CertificationItem[] = [
  {
    eyebrow: "CERTIFICATE OF COMPLETION",
    title: "Java Programming",
    issuer: "Success Classes of Engineering",
    year: "2025",
    skills: ["Java Core", "REST APIs", "Database Design", "Web Development"],
    certificateUrl: "/certificates/Java_Full_Stack_Development_Certificate.pdf",
  },
  {
    eyebrow: "CERTIFICATE OF ACCOMPLISHMENT",
    title: "JavaScript (Intermediate)",
    issuer: "HackerRank",
    year: "Sept 2026",
    skills: ["JavaScript ES6+", "Async/Await", "Event Loop", "Promises"],
    certificateUrl: "/certificates/javascript_intermediate%20certificate.pdf",
  },
];
