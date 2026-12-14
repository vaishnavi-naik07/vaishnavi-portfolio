import Icon from "./Icon";
import SectionTitle from "./SectionTitle";

const EXPERIENCE_BADGES = ["MongoDB", "Express.js", "React.js", "Node.js", "JWT", "REST API"];

export function Experience() {
  return (
    <section id="experience" className="section alt-section">
      <div className="container">
        <SectionTitle index="02" eyebrow="My professional journey" title="Experience" />
        <div className="experience-wrap reveal">
          <div className="timeline-mark">
            <span />
            <i />
          </div>
          <article className="experience-card">
            <div className="experience-top">
              <div>
                <span className="meta">AUGUST — NOVEMBER 2026</span>
                <h3>MERN Stack Developer Intern</h3>
                <h4>Sapphire Infocom Pvt. Ltd.</h4>
              </div>
              <div className="company-mark">
                <Icon name="briefcase" size={24} />
              </div>
            </div>
            <div className="project-callout">
              <span>PROJECT</span>
              <strong>UpSkillR – Online Learning and Skill Development Platform</strong>
            </div>
            <ul className="achievement-list">
              <li>
                Developed a full-stack Learning Management System using MongoDB, Express.js,
                React.js, and Node.js, featuring course creation, enrollment, and dedicated learner
                and instructor dashboards.
              </li>
              <li>
                Implemented secure JWT-based authentication and role-based access control, enabling
                separate learner and instructor permissions, course management, and student progress
                tracking.
              </li>
            </ul>
            <div className="badges">
              {EXPERIENCE_BADGES.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Experience;
