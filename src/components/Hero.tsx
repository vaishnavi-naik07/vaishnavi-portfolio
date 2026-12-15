import { useEffect, useState } from "react";
import Icon from "./Icon";

interface HeroProps {
  onExploreProjects: () => void;
  onGetInTouch: () => void;
}

const TITLES = ["Passionate Software Developer", "AI/ML  Enthusiast", "Problem Solver"];
const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789</>{}";

export function Hero({ onExploreProjects, onGetInTouch }: HeroProps) {
  const [title, setTitle] = useState("");
  const [titleIndex, setTitleIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [portraitPop, setPortraitPop] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, tx: 0, ty: 0 });

  const [projectsCount, setProjectsCount] = useState(0);
  const [linesCount, setLinesCount] = useState(0);
  const [passionCount, setPassionCount] = useState(0);

  const [firstName, setFirstName] = useState("Vaishnavi");
  const [lastName, setLastName] = useState("Naik");

  // Typewriter role cycling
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

  // Subtle character-decode reveal on "Vaishnavi Naik"
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const targetFirst = "Vaishnavi";
    const targetLast = "Naik";
    let frame = 0;
    const totalFrames = 18;

    const interval = window.setInterval(() => {
      frame++;
      const progress = frame / totalFrames;

      setFirstName(
        targetFirst
          .split("")
          .map((ch, idx) =>
            idx < Math.floor(progress * targetFirst.length)
              ? ch
              : SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]
          )
          .join("")
      );

      setLastName(
        targetLast
          .split("")
          .map((ch, idx) =>
            idx < Math.floor(progress * targetLast.length)
              ? ch
              : SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]
          )
          .join("")
      );

      if (frame >= totalFrames) {
        window.clearInterval(interval);
        setFirstName(targetFirst);
        setLastName(targetLast);
      }
    }, 36);

    return () => window.clearInterval(interval);
  }, []);

  // Fast-to-slow easeOutExpo count-up from 0 over 2.6s
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setProjectsCount(10);
      setLinesCount(15000);
      setPassionCount(100);
      return;
    }

    const duration = 2600;
    const start = performance.now();
    let rafId = 0;

    const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = easeOutExpo(t);

      setProjectsCount(Math.round(eased * 10));
      setLinesCount(Math.round(eased * 15000));
      setPassionCount(Math.round(eased * 100));

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setProjectsCount(10);
        setLinesCount(15000);
        setPassionCount(100);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const handlePortraitClick = () => {
    setPortraitPop(true);
    window.setTimeout(() => setPortraitPop(false), 380);
  };

  const handlePortraitMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -y * 14,
      ry: x * 16,
      tx: x * 14,
      ty: y * 10,
    });
  };

  const handlePortraitLeave = () => {
    setTilt({ rx: 0, ry: 0, tx: 0, ty: 0 });
  };

  return (
    <section className="hero" id="home">
      <div className="hero-orb orb-one" />
      <div className="hero-orb orb-two" />
      <div className="container hero-grid">
        <div className="hero-copy hero-stagger">
          <div className="hero-overline hero-stagger-1">Hi, I am</div>
          <h1 className="hero-name hero-stagger-2" aria-label="Vaishnavi Naik">
            {firstName}
            <br />
            <em>{lastName}</em>
          </h1>
          <div className="typewriter hero-stagger-3" aria-label={TITLES[titleIndex]}>
            {title}
            <i />
          </div>
          <div className="hero-lines hero-stagger-4">
            <p>Creative software developer blending UI elegance with robust backend systems.</p>
            <p>Passionate about building impactful user-centric digital experiences.</p>
            <p>Continuously exploring new technologies and transforming ideas into practical solutions.</p>
          </div>
          <div className="hero-actions hero-stagger-5">
            <button className="button primary" onClick={onExploreProjects}>
              Explore my work <Icon name="arrow" size={17} />
            </button>
            <button className="button secondary" onClick={onGetInTouch}>
              Get in touch
            </button>
            <a
              className="button secondary hero-resume-btn"
              href="/resume/Vaishnavi_Resume.pdf"
              download="Vaishnavi_Naik_Resume.pdf"
            >
              <Icon name="download" size={16} />
              <span>Download Resume</span>
            </a>
          </div>
        </div>

        <div className="portrait-area hero-portrait-entrance">
          <div
            className="portrait-stage"
            onMouseMove={handlePortraitMove}
            onMouseLeave={handlePortraitLeave}
            style={{
              transform: `perspective(900px) translate3d(${tilt.tx}px, ${tilt.ty}px, 0) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
          >
            <div className="portrait-glow" aria-hidden="true" />
            <span className="portrait-spark spark-one" aria-hidden="true" />
            <span className="portrait-spark spark-two" aria-hidden="true" />
            <span className="portrait-tech-symbol sym-1" aria-hidden="true">&lt;/&gt;</span>
            <span className="portrait-tech-symbol sym-2" aria-hidden="true">{"{}"}</span>
            <span className="portrait-tech-symbol sym-3" aria-hidden="true">[]</span>
            <span className="portrait-tech-symbol sym-4" aria-hidden="true">=&gt;</span>
            <button
              type="button"
              className={`portrait-ring portrait-interactive ${portraitPop ? "pop" : ""}`}
              onClick={handlePortraitClick}
              aria-label="Vaishnavi Naik profile photograph"
            >
              <div className="portrait-placeholder">
                <img
                  src="/profile/vaishnavi%20formal%20photo.jpeg"
                  alt="Vaishnavi Naik"
                  className="portrait-photo-img"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
                <span>VN</span>
                <small>Professional photograph</small>
              </div>
            </button>
          </div>

          <div className="portrait-intro-row">
            <div className="portrait-caption">
              <strong className="portrait-caption-name">Vaishnavi Naik</strong>
              <span className="portrait-caption-role">Passionate Software Developer</span>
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

        <div className="stats hero-stats-entrance">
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
