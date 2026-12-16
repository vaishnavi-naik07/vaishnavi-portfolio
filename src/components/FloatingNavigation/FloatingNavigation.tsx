import { useState } from "react";
import Icon, { type IconName } from "../Icon";
import ResumeModal from "./ResumeModal";
import "./FloatingNavigation.css";

interface FloatingNavigationProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

interface DockItem {
  id: string;
  label: string;
  icon: IconName;
  available: boolean;
}

const DOCK_ITEMS: DockItem[] = [
  { id: "home", label: "Home", icon: "home", available: true },
  { id: "about", label: "About", icon: "user", available: true },
  { id: "skills", label: "Skills", icon: "code", available: true },
  { id: "experience", label: "Engineering Journey", icon: "briefcase", available: true },
  { id: "projects", label: "Projects", icon: "folder", available: true },
  { id: "education", label: "Education", icon: "graduationCap", available: true },
  { id: "contact", label: "Contact", icon: "mail", available: true },
];

export function FloatingNavigation({
  activeSection,
  onNavigate,
}: FloatingNavigationProps) {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <>
      <nav className="floating-dock" aria-label="Quick section navigation">
        {DOCK_ITEMS.map((item) => {
          const isActive = item.available && activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className={`dock-item ${isActive ? "active" : ""} ${!item.available ? "unavailable" : ""}`}
              onClick={() => {
                if (item.available) onNavigate(item.id);
              }}
              aria-label={item.available ? item.label : `${item.label} (section not present)`}
              aria-disabled={!item.available}
              data-tooltip={item.label}
            >
              <Icon name={item.icon} size={18} />
            </button>
          );
        })}

        <span className="dock-divider" aria-hidden="true" />

        <button
          type="button"
          className="dock-item dock-resume"
          onClick={() => setResumeOpen(true)}
          aria-label="My Resume"
          data-tooltip="Resume"
        >
          <img src="/vn-logo.svg" alt="Resume" className="dock-resume-logo" />
        </button>
      </nav>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}

export default FloatingNavigation;
