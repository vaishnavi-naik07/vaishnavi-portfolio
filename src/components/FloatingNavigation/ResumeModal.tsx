import { useEffect } from "react";
import Icon from "../Icon";
import "./ResumeModal.css";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const RESUME_PATH = "/resume/Vaishnavi_Resume.pdf";

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="resume-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
    >
      <div className="resume-modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="resume-modal-close"
          onClick={onClose}
          aria-label="Close resume modal"
        >
          <Icon name="x" size={18} />
        </button>

        <div className="resume-modal-icon">
          <Icon name="fileText" size={30} />
        </div>

        <h3 id="resume-modal-title">My Resume</h3>
        <p>Want to know more about my experience and skills?</p>

        <div className="resume-modal-actions">
          <a
            className="resume-btn primary"
            href={RESUME_PATH}
            download="My_Resume.pdf"
          >
            <Icon name="download" size={17} />
            <span>Download Resume</span>
          </a>

          <a
            className="resume-btn secondary"
            href={RESUME_PATH}
            target="_blank"
            rel="noreferrer"
          >
            <Icon name="external" size={17} />
            <span>View Resume</span>
          </a>

          <button type="button" className="resume-btn ghost" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default ResumeModal;
