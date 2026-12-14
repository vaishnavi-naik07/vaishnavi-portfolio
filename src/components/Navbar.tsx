import { navItems } from "../data/portfolioData";
import Icon from "./Icon";

interface NavbarProps {
  active: string;
  dark: boolean;
  menuOpen: boolean;
  onToggleDark: () => void;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
}

export function Navbar({
  active,
  dark,
  menuOpen,
  onToggleDark,
  onToggleMenu,
  onCloseMenu,
}: NavbarProps) {
  return (
    <header className="header">
      <a className="logo" href="#home" onClick={onCloseMenu} aria-label="Vaishnavi Naik Home">
        <img src="/vn-logo.svg" alt="VN Logo" className="nav-brand-logo" />
      </a>
      <nav className={`nav ${menuOpen ? "open" : ""}`} aria-label="Main navigation">
        {navItems.map(([id, label]) => (
          <a
            key={id}
            className={active === id ? "active" : ""}
            href={`#${id}`}
            onClick={onCloseMenu}
          >
            {label}
          </a>
        ))}
        <a className="nav-contact" href="#contact" onClick={onCloseMenu}>
          Let&apos;s Connect
        </a>
      </nav>
      <div className="header-actions">
        <button
          className="icon-button"
          onClick={onToggleDark}
          aria-label={dark ? "Use light theme" : "Use dark theme"}
        >
          <Icon name={dark ? "sun" : "moon"} size={18} />
        </button>
        <button
          className="icon-button menu-button"
          onClick={onToggleMenu}
          aria-label="Toggle menu"
        >
          <Icon name={menuOpen ? "x" : "menu"} size={20} />
        </button>
      </div>
    </header>
  );
}

export default Navbar;
