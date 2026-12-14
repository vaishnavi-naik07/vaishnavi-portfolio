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
            <article
              className={`project-card reveal ${project.featured ? "featured-project" : ""}`}
              key={project.title}
            >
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
                <div className="project-links">
                  {project.repoLinks.map((repo) => (
                    <a
                      key={repo.url}
                      className="source-button"
                      href={repo.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} - ${repo.label} on GitHub`}
                    >
                      <Icon name="github" size={18} />
                      <span>{repo.label}</span>
                      <Icon name="external" size={14} />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
