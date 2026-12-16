import { useState } from "react";
import Icon, { type IconName } from "./Icon";
import SectionTitle from "./SectionTitle";

interface SkillTech {
  name: string;
  slug: string;
}

interface SkillCategory {
  id: string;
  filterLabel: string;
  title: string;
  icon: IconName;
  items: SkillTech[];
}

const CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    filterLabel: "Frontend",
    title: "Frontend Development",
    icon: "code",
    items: [
      { name: "HTML5", slug: "html5" },
      { name: "CSS3", slug: "css3" },
      { name: "JavaScript", slug: "javascript" },
      { name: "React", slug: "react" },
      { name: "Tailwind CSS", slug: "tailwindcss" },
      { name: "Bootstrap", slug: "bootstrap" },
      { name: "Framer Motion", slug: "framermotion" },
    ],
  },
  {
    id: "backend",
    filterLabel: "Backend",
    title: "Backend Development",
    icon: "briefcase",
    items: [
      { name: "Node.js", slug: "nodejs" },
      { name: "Express.js", slug: "express" },
      { name: "REST APIs", slug: "fastapi" },
      { name: "JWT Authentication", slug: "nodejs" },
      { name: "Socket.IO", slug: "socketio" },
    ],
  },
  {
    id: "programming",
    filterLabel: "Programming",
    title: "Programming Languages",
    icon: "fileText",
    items: [
      { name: "Java", slug: "java" },
      { name: "Python", slug: "python" },
      { name: "C", slug: "c" },
    ],
  },
  {
    id: "databases",
    filterLabel: "Databases",
    title: "Databases",
    icon: "folder",
    items: [
      { name: "MySQL", slug: "mysql" },
      { name: "MongoDB", slug: "mongodb" },
      { name: "PostgreSQL", slug: "postgresql" },
    ],
  },
  {
    id: "tools",
    filterLabel: "Tools",
    title: "Tools & Technologies",
    icon: "external",
    items: [
      { name: "Git", slug: "git" },
      { name: "GitHub", slug: "github" },
      { name: "VS Code", slug: "vscode" },
      { name: "Docker", slug: "docker" },
      { name: "Postman", slug: "postman" },
      { name: "Figma", slug: "figma" },
      { name: "Linux", slug: "linux" },
      { name: "PyCharm", slug: "pycharm" },
      { name: "IntelliJ IDEA", slug: "intellij" },
      { name: "Vercel", slug: "vercel" },
      { name: "Netlify", slug: "netlify" },
    ],
  },
  {
    id: "exploring",
    filterLabel: "Currently Exploring",
    title: "Currently Exploring",
    icon: "graduationCap",
    items: [
      { name: "Machine Learning", slug: "tensorflow" },
      { name: "NumPy", slug: "numpy" },
      { name: "Pandas", slug: "pandas" },
      { name: "AI/ML concepts", slug: "python" },
      { name: "Blockchain", slug: "solidity" },
      { name: "Web3", slug: "web3js" },
    ],
  },
];

export function Skills() {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [activeTech, setActiveTech] = useState<string | null>(null);

  const visibleCategories =
    selectedFilter === "all"
      ? CATEGORIES
      : CATEGORIES.filter((cat) => cat.id === selectedFilter);

  const handleCardMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    event.currentTarget.style.setProperty("--mx", `${x}px`);
    event.currentTarget.style.setProperty("--my", `${y}px`);
  };

  return (
    <section id="skills" className="section skills-section">
      <div className="skills-ambient-glow" aria-hidden="true" />
      <div className="container">
        <SectionTitle index="03" eyebrow="What I work with" title="Skills & Technologies" />

        <div className="skills-filter-bar reveal" role="tablist" aria-label="Skill categories">
          <button
            type="button"
            role="tab"
            aria-selected={selectedFilter === "all"}
            className={`skills-filter-pill ${selectedFilter === "all" ? "active" : ""}`}
            onClick={() => setSelectedFilter("all")}
          >
            All
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedFilter === cat.id}
              className={`skills-filter-pill ${selectedFilter === cat.id ? "active" : ""}`}
              onClick={() => setSelectedFilter(cat.id)}
            >
              {cat.filterLabel}
            </button>
          ))}
        </div>

        <div className="skills-cards-grid">
          {visibleCategories.map((category, index) => (
            <article
              className="skill-category-card"
              key={category.id}
              style={{ animationDelay: `${index * 60}ms` }}
              onMouseMove={handleCardMouseMove}
            >
              <div className="skill-card-header">
                <div className="skill-cat-icon">
                  <Icon name={category.icon} size={18} />
                </div>
                <h3>{category.title}</h3>
              </div>

              <div className="skill-tech-list">
                {category.items.map((tech) => {
                  const isTapped = activeTech === `${category.id}-${tech.name}`;
                  return (
                    <button
                      type="button"
                      key={tech.name}
                      className={`skill-tech-chip ${isTapped ? "tapped" : ""}`}
                      onClick={() =>
                        setActiveTech(isTapped ? null : `${category.id}-${tech.name}`)
                      }
                      title={tech.name}
                    >
                      <span className="skill-chip-icon">
                        <img
                          src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${tech.slug}/${tech.slug}-original.svg`}
                          alt=""
                          onError={(event) => {
                            event.currentTarget.style.display = "none";
                            event.currentTarget.parentElement?.classList.add("fallback");
                          }}
                        />
                        <span>{tech.name.slice(0, 2).toUpperCase()}</span>
                      </span>
                      <span className="skill-chip-name">{tech.name}</span>
                    </button>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
