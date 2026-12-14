import { useEffect, useState } from "react";
import About from "./components/About";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import FloatingNavigation from "./components/FloatingNavigation/FloatingNavigation";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import TechCursor from "./components/TechCursor";

function App() {
  const [dark, setDark] = useState(() => localStorage.getItem("theme") === "dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const reveals = document.querySelectorAll(".reveal");
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id));
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("visible"));
      },
      { threshold: 0.1 }
    );
    sections.forEach((section) => sectionObserver.observe(section));
    reveals.forEach((item) => revealObserver.observe(item));
    return () => {
      sectionObserver.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div className="app">
      <Navbar
        active={active}
        dark={dark}
        menuOpen={menuOpen}
        onToggleDark={() => setDark(!dark)}
        onToggleMenu={() => setMenuOpen(!menuOpen)}
        onCloseMenu={() => setMenuOpen(false)}
      />

      <main>
        <Hero
          onExploreProjects={() => goTo("projects")}
          onGetInTouch={() => goTo("contact")}
        />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Certifications />
        <Contact />
      </main>

      <Footer onBackToTop={() => goTo("home")} />
      <FloatingNavigation activeSection={active} onNavigate={goTo} />
      <TechCursor />
    </div>
  );
}

export default App;
