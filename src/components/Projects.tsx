import { projects } from "../data/portfolioData";
import Icon from "./Icon";
import SectionTitle from "./SectionTitle";

export function Projects() {
  return (
    <section id="projects" className="section alt-section">
      <div className="container">
        <SectionTitle index="04" eyebrow="Ideas brought to life" title="Featured Projects" />
        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card reveal" key={project.title}>
              <div className={`project-visual ${project.visual}`}>
                <span className="project-number">/{project.number}</span>
                <div className="visual-window">
                  <i />
                  <i />
                  <i />
                  <div className="visual-content">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              </div>
              <div className="project-body">
                <span className="project-subtitle">{project.subtitle}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-labels">
                  {project.labels.map((label) => (
                    <span key={label}>{label}</span>
                  ))}
                </div>
                <div className="badges">
                  {project.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
                <button
                  className="source-button"
                  title="Repository link will be added when available"
                >
                  <Icon name="github" size={18} /> Source code <span>Link coming soon</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
