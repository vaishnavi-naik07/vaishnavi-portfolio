import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import Icon from "./Icon";

export function Contact() {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formRef.current) return;

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus("error");
      setFeedback("Email service is not configured. Please check your .env.local keys.");
      return;
    }

    setStatus("sending");
    setFeedback("");

    try {
      await emailjs.sendForm(serviceId, templateId, formRef.current, {
        publicKey,
      });
      setStatus("success");
      setFeedback("Message sent successfully! I will get back to you soon.");
      formRef.current.reset();
    } catch {
      setStatus("error");
      setFeedback("Failed to send message. Please try again or email me directly.");
    }
  };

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

          <form ref={formRef} className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-row">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                aria-label="Your Name"
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                required
                aria-label="Your Email"
              />
            </div>
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              required
              aria-label="Subject"
            />
            <textarea
              name="message"
              rows={4}
              placeholder="Your Message"
              required
              aria-label="Your Message"
            />
            <button
              type="submit"
              className="button primary contact-submit-btn"
              disabled={status === "sending"}
            >
              {status === "sending" ? "Sending..." : "Send Message"}
              <Icon name="arrow" size={17} />
            </button>
            {feedback && (
              <p className={`contact-feedback ${status}`} role="status">
                {feedback}
              </p>
            )}
          </form>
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
