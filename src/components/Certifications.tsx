import Icon from "./Icon";
import SectionTitle from "./SectionTitle";

export function Certifications() {
  return (
    <section id="certifications" className="section alt-section">
      <div className="container">
        <SectionTitle index="06" eyebrow="Continuous learning" title="Certifications" />
        <article className="certificate-card reveal">
          <div className="certificate-border">
            <div className="certificate-icon">
              <Icon name="award" size={36} />
            </div>
            <div>
              <span className="meta">CERTIFICATE OF COMPLETION</span>
              <h3>Java Programming</h3>
              <p>Success Classes of Engineering</p>
              <span className="credential-note">
                Certificate image or credential link can be added here.
              </span>
            </div>
            <div className="certificate-year">2025</div>
          </div>
        </article>
      </div>
    </section>
  );
}

export default Certifications;
