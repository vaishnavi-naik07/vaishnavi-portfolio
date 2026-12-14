import { useEffect, useState } from "react";
import Icon from "./Icon";

interface HeroProps {
  onExploreProjects: () => void;
  onGetInTouch: () => void;
}

const TITLES = ["Software Developer", "AI & ML Enthusiast", "Problem Solver"];
const STATS: [string, string][] = [
  ["15+", "Projects"],
  ["30,000+", "Lines of Code"],
  ["100%", "Passion"],
  ["∞", "Ideas"],
];

export function Hero({ onExploreProjects, onGetInTouch }: HeroProps) {
  const [title, setTitle] = useState("");
  const [titleIndex, setTitleIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [selectedStat, setSelectedStat] = useState(0);

  useEffect(() => {
    const target = TITLES[titleIndex];
    const delay =
      !deleting && title === target
        ? 1450
        : deleting && title === ""
          ? 250
          : deleting
            ? 42
            : 72;

    const timer = window.setTimeout(() => {
      if (!deleting && title === target) {
        setDeleting(true);
      } else if (deleting && title === "") {
        setDeleting(false);
        setTitleIndex((index) => (index + 1) % TITLES.length);
      } else {
        setTitle(target.slice(0, title.length + (deleting ? -1 : 1)));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [title, deleting, titleIndex]);

  return (
    <section className="hero" id="home">
      <div className="hero-orb orb-one" />
      <div className="hero-orb orb-two" />
      <div className="container hero-grid">
        <div className="hero-copy reveal">
          <div className="overline">
            <span /> HELLO, I AM
          </div>
          <h1>
            Vaishnavi
            <br />
            <em>Naik</em>
          </h1>
          <div className="typewriter" aria-label={TITLES[titleIndex]}>
            {title}
            <i />
          </div>
          <div className="hero-lines">
            <p>Creative software developer blending UI elegance with robust backend systems.</p>
            <p>Passionate about building impactful user-centric digital experiences.</p>
            <p>Continuously exploring new technologies and transforming ideas into practical solutions.</p>
          </div>
          <div className="hero-actions">
            <button className="button primary" onClick={onExploreProjects}>
              Explore my work <Icon name="arrow" size={17} />
            </button>
            <button className="button secondary" onClick={onGetInTouch}>
              Get in touch
            </button>
          </div>
        </div>

        <div className="portrait-area reveal">
          <div className="portrait-ring">
            <div className="portrait-placeholder">
              <span>VN</span>
              <small>Professional photograph</small>
            </div>
          </div>
          <div className="portrait-caption">
            <strong>Vaishnavi Naik</strong>
            <span>Full-Stack Developer · AI/ML Explorer</span>
          </div>
          <div className="availability">
            <i /> Open to opportunities
          </div>
        </div>

        <div className="stats">
          {STATS.map(([value, label], index) => (
            <button
              className={`stat-card ${selectedStat === index ? "selected" : ""}`}
              key={label}
              onClick={() => setSelectedStat(index)}
            >
              <strong>{value}</strong>
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
