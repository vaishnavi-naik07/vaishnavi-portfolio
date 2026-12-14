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
              Final-year undergraduate student specializing in Artificial Intelligence and Data
              Science, with a solid foundation in Python, Full-Stack Web Development, and Data
              Structures &amp; Algorithms in Java. I&apos;m passionate about transforming complex,
              real-world challenges into intuitive, scalable, and efficient tech solutions.
            </p>
            <p>
              With a strong blend of academic insight and hands-on experience, I thrive on building
              impactful products, continuously learning, and staying ahead in the fast-evolving
              world of AI and software development. Open to networking, collaboration, and exciting
              opportunities that drive innovation.
            </p>
            <div className="signature">
              Build with purpose. <em>Scale with passion.</em>
            </div>
          </div>
          <Terminal />
        </div>
      </div>
    </section>
  );
}

export default About;
