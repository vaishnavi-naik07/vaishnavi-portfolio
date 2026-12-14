import { skills } from "../data/portfolioData";
import SectionTitle from "./SectionTitle";

export function Skills() {
  return (
    <section id="skills" className="section">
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
                {group.items.map(([name, slug]) => (
                  <div className="skill-item" key={name}>
                    <div className="skill-icon">
                      <img
                        src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${slug}/${slug}-original.svg`}
                        alt=""
                        onError={(event) => {
                          event.currentTarget.style.display = "none";
                          event.currentTarget.parentElement?.classList.add("fallback");
                        }}
                      />
                      <span>{name.slice(0, 2).toUpperCase()}</span>
                    </div>
                    <p>{name}</p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
