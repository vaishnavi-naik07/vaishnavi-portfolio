import { useEffect, useState } from "react";
import Icon from "./Icon";

interface HeroProps {
  onExploreProjects: () => void;
  onGetInTouch: () => void;
}

const TITLES = ["Software Developer", "AI & ML Enthusiast", "Problem Solver"];

export function Hero({ onExploreProjects, onGetInTouch }: HeroProps) {
  const [title, setTitle] = useState("");
  const [titleIndex, setTitleIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [portraitPop, setPortraitPop] = useState(false);

  const [projectsCount, setProjectsCount] = useState(7);
  const [linesCount, setLinesCount] = useState(14500);
  const [passionCount, setPassionCount] = useState(98);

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

  useEffect(() => {
    const pTimer = window.setInterval(() => {
      setProjectsCount((prev) => {
        if (prev >= 10) {
          window.clearInterval(pTimer);
          return 10;
        }
        return prev + 1;
      });
    }, 220);

    const lTimer = window.setInterval(() => {
      setLinesCount((prev) => {
        if (prev >= 15000) {
          window.clearInterval(lTimer);
          return 15000;
        }
        return Math.min(15000, prev + 100);
      });
    }, 90);

    const paTimer = window.setInterval(() => {
      setPassionCount((prev) => {
        if (prev >= 100) {
          window.clearInterval(paTimer);
          return 100;
        }
        return prev + 1;
      });
    }, 240);

    return () => {
      window.clearInterval(pTimer);
      window.clearInterval(lTimer);
      window.clearInterval(paTimer);
    };
  }, []);

  const handlePortraitClick = () => {
    setPortraitPop(true);
    window.setTimeout(() => setPortraitPop(false), 380);
  };

  return (
    <section className="hero" id="home">
      <div className="hero-orb orb-one" />
      <div className="hero-orb orb-two" />
      <div className="container hero-grid">
        <div className="hero-copy reveal">
          <div className="hero-overline">Hi, I am</div>
          <h1 className="hero-name">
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
          <div className="portrait-stage">
            <div className="portrait-glow" aria-hidden="true" />
            <span className="portrait-spark spark-one" aria-hidden="true" />
            <span className="portrait-spark spark-two" aria-hidden="true" />
            <button
              type="button"
              className={`portrait-ring portrait-interactive ${portraitPop ? "pop" : ""}`}
              onClick={handlePortraitClick}
              aria-label="Vaishnavi Naik profile photograph"
            >
              <div className="portrait-placeholder">
                <span>VN</span>
                <small>Professional photograph</small>
              </div>
            </button>
          </div>

          <div className="portrait-intro-row">
            <div className="portrait-caption">
              <strong>Vaishnavi Naik</strong>
              <span>Full Stack Developer</span>
              <span>AI/ML Explorer</span>
            </div>
            <button
              type="button"
              className="button primary portrait-contact-btn"
              onClick={onGetInTouch}
            >
              Contact Me
            </button>
          </div>

          <div className="availability open-to-work">
            <i /> OPEN TO WORK!
          </div>
        </div>

        <div className="stats">
          <div className="stat-card">
            <strong>{projectsCount >= 10 ? "Over 10+" : projectsCount}</strong>
            <span>Projects</span>
          </div>
          <div className="stat-card">
            <strong>{linesCount.toLocaleString()}+</strong>
            <span>Lines of Code</span>
          </div>
          <div className="stat-card">
            <strong>{passionCount}%</strong>
            <span>Passion</span>
          </div>
          <div className="stat-card">
            <span className="stat-infinity-wrap">
              <strong className="stat-infinity">∞</strong>
            </span>
            <span>Ideas</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
