import { useEffect, useState } from "react";
import { skills } from "../data/portfolioData";
import SectionTitle from "./SectionTitle";

export function Skills() {
  const [activeSkill, setActiveSkill] = useState<string | null>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target?.closest(".skill-card-wrap")) {
        setActiveSkill(null);
      }
    };
    document.addEventListener("click", handleOutsideClick);
    return () => document.removeEventListener("click", handleOutsideClick);
  }, []);

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <SectionTitle index="03" eyebrow="What I work with" title="Skills & Technologies" />
        <div className="skill-groups">
          {skills.map((group, groupIndex) => (
            <article className="skill-group reveal" key={group.title}>
              <div className="skill-heading">
                <span>{String(groupIndex + 1).padStart(2, "0")}</span>
                <h3>{group.title}</h3>
              </div>
              <div className="skill-grid">
                {group.items.map(([name, slug]) => {
                  const isOpen = activeSkill === name;
                  return (
                    <div
                      className={`skill-card-wrap ${isOpen ? "is-open" : ""}`}
                      key={name}
                      onMouseEnter={() => setActiveSkill(name)}
                      onMouseLeave={() => setActiveSkill((prev) => (prev === name ? null : prev))}
                    >
                      <button
                        type="button"
                        className={`skill-item ${isOpen ? "active" : ""}`}
                        onClick={() => setActiveSkill(isOpen ? null : name)}
                        aria-label={name}
                        aria-expanded={isOpen}
                      >
                        <div className="skill-icon">
                          <img
                            src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${slug}/${slug}-original.svg`}
                            alt={name}
                            onError={(event) => {
                              event.currentTarget.style.display = "none";
                              event.currentTarget.parentElement?.classList.add("fallback");
                            }}
                          />
                          <span>{name.slice(0, 2).toUpperCase()}</span>
                        </div>
                      </button>
                      <div className="skill-popup" role="tooltip" aria-hidden={!isOpen}>
                        <span>{name}</span>
                      </div>
                    </div>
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
