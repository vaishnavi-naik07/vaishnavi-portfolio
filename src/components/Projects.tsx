import { useRef, useState } from "react";
import { projects } from "../data/portfolioData";
import Icon from "./Icon";
import SectionTitle from "./SectionTitle";

export function Projects() {
  const [current, setCurrent] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const total = projects.length;

  const prev = () => setCurrent((index) => (index - 1 + total) % total);
  const next = () => setCurrent((index) => (index + 1) % total);

  const handleTouchStart = (event: React.TouchEvent) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - event.changedTouches[0].clientX;
    if (diff > 45) next();
    else if (diff < -45) prev();
    touchStartX.current = null;
  };

  const getPositionClass = (index: number) => {
    if (index === current) return "is-active";
    if (index === (current - 1 + total) % total) return "is-prev";
    if (index === (current + 1) % total) return "is-next";
    return "is-hidden";
  };

  return (
    <section id="projects" className="section alt-section">
      <div className="container">
        <SectionTitle index="04" eyebrow="Ideas brought to life" title="Featured Projects" />

        <div className="projects-carousel-shell reveal">
          <button
            type="button"
            className="slider-arrow"
            onClick={prev}
            aria-label="Previous project"
          >
            <Icon name="chevronLeft" size={22} />
          </button>

          <div
            className="projects-stage"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {projects.map((project, index) => {
              const posClass = getPositionClass(index);
              return (
                <div
                  className={`carousel-card-slot ${posClass}`}
                  key={project.title}
                  onClick={() => {
                    if (posClass === "is-prev") prev();
                    else if (posClass === "is-next") next();
                  }}
                >
                  <article className="project-card">
                    <div className={`project-visual ${project.visual}`}>
                      {project.image && (
                        <img
                          src={project.image}
                          alt={`${project.title} preview`}
                          className="project-screenshot"
                          onError={(event) => {
                            event.currentTarget.style.display = "none";
                          }}
                        />
                      )}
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
                        {project.liveUrl && (
                          <a
                            className="source-button live-demo-button"
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${project.title} Live Demo`}
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Icon name="external" size={16} />
                            <span>Live Demo</span>
                          </a>
                        )}
                        {project.repoLinks.map((repo) => (
                          <a
                            key={repo.url}
                            className="source-button"
                            href={repo.url}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${project.title} - ${repo.label} on GitHub`}
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Icon name="github" size={18} />
                            <span>{repo.label}</span>
                            <Icon name="external" size={14} />
                          </a>
                        ))}
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            className="slider-arrow"
            onClick={next}
            aria-label="Next project"
          >
            <Icon name="chevronRight" size={22} />
          </button>
        </div>

        <div className="slider-dots" role="tablist" aria-label="Project slides">
          {projects.map((project, index) => (
            <button
              key={project.title}
              type="button"
              className={`slider-dot ${current === index ? "active" : ""}`}
              onClick={() => setCurrent(index)}
              aria-label={`Show ${project.title}`}
              aria-selected={current === index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
