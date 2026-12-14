import Icon from "./Icon";

interface FooterProps {
  onBackToTop: () => void;
}

export function Footer({ onBackToTop }: FooterProps) {
  return (
    <footer>
      <div>
        <a className="logo" href="#home">
          VN<span>.</span>
        </a>
        <span>Vaishnavi Sunil Naik</span>
      </div>
      <p>© {new Date().getFullYear()} · Designed &amp; Developed with Purpose</p>
      <button className="back-top" onClick={onBackToTop} aria-label="Back to top">
        <Icon name="top" />
      </button>
    </footer>
  );
}

export default Footer;
