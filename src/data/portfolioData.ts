export const navItems: [string, string][] = [
  ["home", "Home"],
  ["about", "About"],
  ["experience", "Experience"],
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

export interface ProjectItem {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  stack: string[];
  labels: string[];
  visual: "chat" | "bank" | "ai";
}

export const projects: ProjectItem[] = [
  {
    number: "01",
    title: "RizzChat",
    subtitle: "Real-Time Chat Application",
    description:
      "Built a MERN chat application where authenticated users exchange text messages and images instantly over Socket.IO WebSockets, with messages and user data stored in MongoDB.",
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "Socket.IO"],
    labels: ["Frontend", "Backend", "Real-Time Communication"],
    visual: "chat",
  },
  {
    number: "02",
    title: "Virtual Banking System",
    subtitle: "Secure Transaction Management",
    description:
      "Created a Java banking application for opening accounts and performing transactions such as deposits, withdrawals, and transfers, with account and transaction records stored in MySQL through JDBC.",
    stack: ["Java", "MySQL", "JDBC"],
    labels: ["Java", "Database Management", "Backend"],
    visual: "bank",
  },
  {
    number: "03",
    title: "VidyaSetu",
    subtitle: "Scholarship Recommendation Platform",
    description:
      "Designed a platform where students enter profile details such as income, category, and marks and receive scholarship matches based on eligibility, using Python-based matching logic with a React.js interface.",
    stack: ["Python", "Machine Learning", "React.js"],
    labels: ["Machine Learning", "Python", "Full Stack"],
    visual: "ai",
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
    date: "2020 — 2022",
    title: "Secondary School Certificate (10th)",
    institution: "Model English School",
    status: "Completed",
    grade: "86.60%",
  },
  {
    date: "2022 — 2024",
    title: "Higher Secondary Certificate (12th)",
    institution: "R.V. Nerulkar College",
    status: "Completed",
    grade: "80.87%",
  },
  {
    date: "2024 — 2028",
    title: "Bachelor of Engineering – Information Technology",
    institution: "Datta Meghe College of Engineering",
    university: "University of Mumbai",
    status: "Pursuing",
    grade: "CGPA 8.52",
    current: true,
  },
];
