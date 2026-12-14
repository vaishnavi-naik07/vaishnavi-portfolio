import Icon from "./Icon";

export function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <div className="container contact-grid">
        <div className="contact-copy reveal">
          <span className="overline">
            <span /> LET&apos;S CONNECT
          </span>
          <h2>
            Have an idea?
            <br />
            <em>Let&apos;s build it.</em>
          </h2>
          <p>
            I&apos;m always interested in hearing about new opportunities and interesting projects.
            Whether you have a question or just want to say hi, feel free to reach out!
          </p>
          <div className="contact-details">
            <a href="mailto:stdmx125vaishnavin@gmail.com">
              <Icon name="mail" />
              <span>
                <small>Email</small>
                stdmx125vaishnavin@gmail.com
              </span>
            </a>
            <div>
              <Icon name="map" />
              <span>
                <small>Location</small>
                Mumbai, India
              </span>
            </div>
          </div>
        </div>

        <div className="social-panel reveal">
          <span className="meta">FOLLOW ME</span>
          <a href="mailto:stdmx125vaishnavin@gmail.com">
            <Icon name="mail" />
            <span>
              Email
              <small>Start a conversation</small>
            </span>
            <Icon name="arrow" />
          </a>
          <a href="https://github.com/vaishnavi-naik07/" target="_blank" rel="noreferrer">
            <Icon name="github" />
            <span>
              GitHub
              <small>@vaishnavi-naik07</small>
            </span>
            <Icon name="external" />
          </a>
          <a href="https://www.linkedin.com/in/vaishnavi-naik23/" target="_blank" rel="noreferrer">
            <Icon name="linkedin" />
            <span>
              LinkedIn
              <small>Vaishnavi Naik</small>
            </span>
            <Icon name="external" />
          </a>
          <a href="https://x.com/VaishnaviNaik_" target="_blank" rel="noreferrer">
            <Icon name="xTwitter" />
            <span>
              X (Twitter)
              <small>@VaishnaviNaik_</small>
            </span>
            <Icon name="external" />
          </a>
          <blockquote>“Build with purpose, scale with passion.”</blockquote>
        </div>
      </div>
    </section>
  );
}

export default Contact;
