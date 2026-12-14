import { education } from "../data/portfolioData";
import SectionTitle from "./SectionTitle";

export function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionTitle index="05" eyebrow="Academic foundation" title="Education" />
        <div className="education-list">
          {education.map((item, index) => (
            <article
              className={`education-card reveal ${item.current ? "current" : ""}`}
              key={item.title}
            >
              <div className="edu-index">{String(index + 1).padStart(2, "0")}</div>
              <div className="edu-main">
                <span className="meta">{item.date}</span>
                <h3>{item.title}</h3>
                <p>{item.institution}</p>
                {item.university && <small>{item.university}</small>}
              </div>
              <div className="edu-result">
                <span className={`status ${item.current ? "pursuing" : ""}`}>{item.status}</span>
                <strong>{item.grade}</strong>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
