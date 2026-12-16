import SectionTitle from "./SectionTitle";
import Terminal from "./Terminal";

export function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionTitle index="01" eyebrow="A little about me" title="About Me" />
        <div className="about-grid">
          <div className="about-copy reveal">
            <p>
              Third year undergraduate student specializing in Information Technology with a solid
              foundation in Python, Java, full-stack web development and data structures and
              algorithms in Java. I&apos;m passionate about transforming complex, real-world
              challenges into intuitive, scalable, and efficient tech solutions.
            </p>
            <p>
              With a strong blend of academic insight and hands-on experience, I thrive on building
              impactful products, continuously learning, and staying ahead in the fast-evolving
              world of AI and software development. Open to networking, collaboration, and exciting
              opportunities that drive innovation.
            </p>
            <p className="about-philosophy">
              &ldquo;I believe great software isn&apos;t measured merely by feature count—it&apos;s
              measured by its responsiveness, reliability under load, and the intuitive clarity it
              provides to the user.&rdquo;
            </p>
            <div className="signature">
              Build with purpose. <em>Scale with passion.</em>
            </div>
          </div>
          <Terminal />
        </div>

        <div className="engineering-values reveal" aria-label="Core Engineering Values">
          <div className="engineering-values-label">Core Engineering Values</div>
          <div className="engineering-values-grid">
            <div className="value-pill">
              <span className="value-num">01</span>
              <div>
                <strong>Clarity over Complexity</strong>
                <p>Clean architecture, readable code structures, and simple solutions always beat unnecessary abstractions.</p>
              </div>
            </div>
            <div className="value-pill">
              <span className="value-num">02</span>
              <div>
                <strong>User-Centered Focus</strong>
                <p>Sub-100ms response times, intuitive UI state synchronization, and zero friction for the end user.</p>
              </div>
            </div>
            <div className="value-pill">
              <span className="value-num">03</span>
              <div>
                <strong>Continuous Growth</strong>
                <p>Regularly mastering new tech stacks (Machine Learning, Java Spring Boot) and solving daily algorithms.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
