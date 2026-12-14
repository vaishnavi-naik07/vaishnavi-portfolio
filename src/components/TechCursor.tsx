import { useEffect, useState } from "react";
import "./TechCursor.css";

export function TechCursor() {
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [symbol, setSymbol] = useState(";");
  const [isInteractive, setIsInteractive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouch || reduced) return;

    setEnabled(true);

    const onMove = (event: MouseEvent) => {
      setPos({ x: event.clientX, y: event.clientY });
      setVisible(true);

      const target = event.target as HTMLElement | null;
      if (!target) return;

      if (target.closest(".skill-item, #skills")) {
        setSymbol("</>");
        setIsInteractive(true);
      } else if (target.closest(".terminal, .project-card")) {
        setSymbol("{}");
        setIsInteractive(true);
      } else if (target.closest(".badges span, .project-labels span")) {
        setSymbol("[]");
        setIsInteractive(true);
      } else if (target.closest("button, a")) {
        setSymbol("=>");
        setIsInteractive(true);
      } else {
        setSymbol(";");
        setIsInteractive(false);
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  if (!enabled || !visible) return null;

  return (
    <>
      <div
        className="tech-cursor-dot"
        style={{ transform: `translate3d(${pos.x - 3}px, ${pos.y - 3}px, 0)` }}
        aria-hidden="true"
      />
      <div
        className={`tech-cursor-ring ${isInteractive ? "expanded" : ""}`}
        style={{ transform: `translate3d(${pos.x - 16}px, ${pos.y - 16}px, 0)` }}
        aria-hidden="true"
      />
      <div
        className={`tech-cursor-follower ${isInteractive ? "active" : ""}`}
        style={{ transform: `translate3d(${pos.x + 16}px, ${pos.y + 16}px, 0)` }}
        aria-hidden="true"
      >
        <span>{symbol}</span>
      </div>
    </>
  );
}

export default TechCursor;
