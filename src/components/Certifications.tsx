import { certifications } from "../data/portfolioData";
import Icon from "./Icon";
import SectionTitle from "./SectionTitle";

export function Certifications() {
  return (
    <section id="certifications" className="section alt-section">
      <div className="container">
        <SectionTitle index="06" eyebrow="Continuous learning" title="Certifications" />
        <div className="certifications-list">
          {certifications.map((cert) => (
            <article className="certificate-card reveal" key={cert.title}>
              <div className="certificate-border">
                <div className="certificate-icon">
                  <Icon name="award" size={36} />
                </div>
                <div className="certificate-info">
                  <span className="meta">{cert.eyebrow}</span>
                  <h3>{cert.title}</h3>
                  <p>{cert.issuer}</p>
                  {cert.skills && cert.skills.length > 0 && (
                    <div className="certificate-skills">
                      {cert.skills.map((skill) => (
                        <span key={skill}>{skill}</span>
                      ))}
                    </div>
                  )}
                  {cert.certificateUrl ? (
                    <a
                      className="certificate-link"
                      href={cert.certificateUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${cert.title} certificate`}
                    >
                      <span>View Certificate</span>
                      <Icon name="external" size={15} />
                    </a>
                  ) : (
                    <span className="credential-note">
                      Certificate file can be linked here once provided.
                    </span>
                  )}
                </div>
                <div className="certificate-year">{cert.year}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
