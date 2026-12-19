import { useEffect, useRef, useState } from "react";
import SectionTitle from "./SectionTitle";

export function Experience() {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [activeMilestones, setActiveMilestones] = useState<Record<number, boolean>>({ 0: true });

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setProgress(1);
      setActiveMilestones({ 0: true, 1: true, 2: true, 3: true });
      return;
    }

    const updateProgress = () => {
      const el = timelineRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const total = rect.height;
      if (total <= 0) return;

      const startPoint = viewportHeight * 0.72;
      const passed = startPoint - rect.top;
      const ratio = Math.max(0, Math.min(1, passed / total));
      setProgress(ratio);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });

    const items = timelineRef.current?.querySelectorAll("[data-milestone]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.milestone);
            setActiveMilestones((prev) => ({ ...prev, [idx]: true }));
          }
        });
      },
      { threshold: 0.2 }
    );

    items?.forEach((item) => observer.observe(item));

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      observer.disconnect();
    };
  }, []);

  return (
    <section id="experience" className="section alt-section">
      <div className="container">
        <SectionTitle
          index="02"
          eyebrow="My professional journey"
          title="Engineering Journey"
        />

        <div className="journey-timeline" ref={timelineRef}>
          <div className="journey-line-track" aria-hidden="true">
            <div
              className="journey-line-fill"
              style={{ height: `${Math.round(progress * 100)}%` }}
            />
          </div>

          {/* 1. Currently Learning — Violet / Purple */}
          <div
            className={`journey-item tone-violet ${activeMilestones[0] ? "is-active" : ""}`}
            data-milestone="0"
          >
            <div className="journey-marker" aria-hidden="true">
              <span />
            </div>
            <article className="journey-card">
              <div className="journey-card-top">
                <span className="journey-status-badge">Currently Learning</span>
                <span className="journey-date-badge">Ongoing</span>
              </div>
              <h3>Machine Learning</h3>
              <p className="journey-desc">
                Deepening knowledge in data science foundations alongside backend frameworks and
                algorithmic problem solving.
              </p>
              <ul className="journey-bullets">
                <li>Machine Learning: Python, NumPy, Pandas</li>
                <li>Data Structures &amp; Algorithms in Java/Python</li>
              </ul>
            </article>
          </div>

          {/* 2. Currently Building — Soft Light Green */}
          <div
            className={`journey-item tone-green ${activeMilestones[1] ? "is-active" : ""}`}
            data-milestone="1"
          >
            <div className="journey-marker" aria-hidden="true">
              <span />
            </div>
            <article className="journey-card">
              <div className="journey-card-top">
                <span className="journey-status-badge">Currently Building</span>
                <span className="journey-date-badge">Aug 2026 – Present</span>
              </div>
              <h3>Software Engineering Intern at Sapphire Infocom Pvt Ltd</h3>
              <p className="journey-desc">
                Engineering full-stack web applications in an active industry internship setting.
              </p>
              <ul className="journey-bullets">
                <li>
                  Contributing to the development and maintenance of full-stack web applications
                  across frontend and backend components.
                </li>
                <li>
                  Implementing user features, debugging issues, and improving system performance.
                </li>
                <li>
                  Collaborating in agile sprint cycles and maintaining modular codebase
                  architecture.
                </li>
              </ul>
            </article>
          </div>

          {/* 3. Recently Completed — Sky Blue */}
          <div
            className={`journey-item tone-blue ${activeMilestones[2] ? "is-active" : ""}`}
            data-milestone="2"
          >
            <div className="journey-marker" aria-hidden="true">
              <span />
            </div>
            <article className="journey-card">
              <div className="journey-card-top">
                <span className="journey-status-badge">Recently Completed</span>
              </div>
              <h3>Major Project Releases &amp; Hackathon Milestones</h3>
              <p className="journey-desc">
                Shipped production-ready full-stack applications and achieved competitive hackathon
                awards.
              </p>

              <div className="journey-subgrid">
                {/* Card 1: UpSkillR */}
                <div className="journey-subcard">
                  <span className="journey-subcard-label">Shipped Project</span>
                  <h4>UpSkillR</h4>
                  <span className="journey-subcard-subtitle">Online Learning Management System</span>
                  <ul className="journey-subcard-bullets">
                    <li>
                      Full-stack learning management platform connecting learners and instructors
                      through course creation and enrolment.
                    </li>
                    <li>
                      Dedicated dashboards with JWT authentication, RBAC, OAuth 2.0, and learning
                      progress tracking.
                    </li>
                  </ul>
                  <div className="journey-chips">
                    <span>MERN Stack</span>
                    <span>JWT Authentication</span>
                    <span>Role-Based Access Control</span>
                    <span>OAuth 2.0</span>
                  </div>
                  <div className="journey-subcard-actions">
                    <a
                      className="journey-link-btn"
                      href="https://github.com/vaishnavi-naik07/UpSkillR"
                      target="_blank"
                      rel="noreferrer"
                    >
                      GitHub ↗
                    </a>
                    <a
                      className="journey-link-btn"
                      href="https://upskillr-learn-build-level-up.vercel.app/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live Demo ↗
                    </a>
                  </div>
                </div>

                {/* Card 2: VBS */}
                <div className="journey-subcard">
                  <span className="journey-subcard-label">Shipped Project</span>
                  <h4>VBS (Virtual Banking System)</h4>
                  <ul className="journey-subcard-bullets">
                    <li>
                      Java-based virtual banking application supporting account management and
                      essential banking operations.
                    </li>
                    <li>
                      MySQL database management and transaction handling for deposits, withdrawals,
                      and transfers.
                    </li>
                  </ul>
                  <div className="journey-chips">
                    <span>Java</span>
                    <span>MySQL</span>
                    <span>Account Management</span>
                    <span>Transaction Handling</span>
                  </div>
                  <div className="journey-subcard-actions">
                    <a
                      className="journey-link-btn"
                      href="https://github.com/vaishnavi-naik07/VBS"
                      target="_blank"
                      rel="noreferrer"
                    >
                      GitHub ↗
                    </a>
                  </div>
                </div>

                {/* Card 3: MUSA Codex 26 */}
                <div className="journey-subcard">
                  <span className="journey-subcard-label">Hackathon / Competition</span>
                  <h4>MUSA Codex 26</h4>
                  <span className="journey-subcard-subtitle">
                    National-Level Hackathon — Finalist Team · Project: VidyaSetu
                  </span>
                  <ul className="journey-subcard-bullets">
                    <li>
                      Developed VidyaSetu, a scholarship-matching platform evaluating student
                      profiles, academic details, and income.
                    </li>
                    <li>
                      Provides eligibility match percentages and supports required document uploads.
                    </li>
                  </ul>
                  <div className="journey-chips">
                    <span>Debugging</span>
                    <span>Coding</span>
                    <span>Finalist</span>
                    <span>National Level</span>
                  </div>
                  <div className="journey-subcard-actions">
                    <a
                      className="journey-cert-btn"
                      href="/certificates/Vaishnavi%20Naik%20_%20Codex.pdf"
                      target="_blank"
                      rel="noreferrer"
                    >
                      View Certificate ↗
                    </a>
                    <a
                      className="journey-link-btn"
                      href="https://github.com/vaishnavi-naik07/VidyaSetu"
                      target="_blank"
                      rel="noreferrer"
                    >
                      GitHub ↗
                    </a>
                    <a
                      className="journey-link-btn"
                      href="https://vidyasetu-lilac.vercel.app/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live Demo ↗
                    </a>
                  </div>
                </div>

                {/* Card 4: Code Ambel 26 */}
                <div className="journey-subcard">
                  <span className="journey-subcard-label">Hackathon / Competition</span>
                  <h4>Code Ambel 26</h4>
                  <span className="journey-subcard-subtitle">
                    National-Level Hackathon — Finalist in the Final Round · Project: Blood Bridge AI
                  </span>
                  <ul className="journey-subcard-bullets">
                    <li>
                      Developed Blood Bridge AI, a blood donation platform helping users identify
                      blood availability at hospitals.
                    </li>
                    <li>
                      Connects users with relevant donation availability information through the web
                      platform.
                    </li>
                  </ul>
                  <div className="journey-chips">
                    <span>Hackathon</span>
                    <span>National Level</span>
                    <span>Blood Bridge AI</span>
                    <span>AI</span>
                  </div>
                  <div className="journey-subcard-actions">
                    <a
                      className="journey-cert-btn"
                      href="/certificates/ZEN-T203_Member_2_Vaishnavi_Sunil_Naik_Certificate.pdf"
                      target="_blank"
                      rel="noreferrer"
                    >
                      View Certificate ↗
                    </a>
                  </div>
                </div>
              </div>
            </article>
          </div>

          {/* 4. Future Goals — Magenta / Soft Pink */}
          <div
            className={`journey-item tone-pink ${activeMilestones[3] ? "is-active" : ""}`}
            data-milestone="3"
          >
            <div className="journey-marker future" aria-hidden="true">
              <span />
            </div>
            <article className="journey-card">
              <div className="journey-card-top">
                <span className="journey-status-badge">Future Goals</span>
                <span className="journey-date-badge">Goal: 2028</span>
              </div>
              <h3>Software Development Engineer (SDE) Role</h3>
              <p className="journey-desc">
                Targeting product-focused engineering internships where I can build impactful
                systems.
              </p>
              <ul className="journey-bullets">
                <li>SDE internship / fresher role at a product-based company or funded startup</li>
                <li>
                  Building scalable web services and contributing to high-performance applications
                </li>
              </ul>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
