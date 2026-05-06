import { useEffect, useState } from "react";
import "./Header.css";

export function Header() {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ["home", "skills", "projects", "gallery", "about"];
      for (let id of sections) {
        const el = document.getElementById(id);
        if (!el) continue;

        const top = el.offsetTop - 120;
        const bottom = top + el.offsetHeight;

        if (window.scrollY >= top && window.scrollY < bottom) {
          setActive(id);
        }
      }
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      <div className="header-logo">JuanDev</div>

      <nav className="header-nav">
        <a href="#home" className={active === "home" ? "active" : ""}>Inicio</a>
        <a href="#skills" className={active === "skills" ? "active" : ""}>Skills</a>
        <a href="#projects" className={active === "projects" ? "active" : ""}>Proyectos</a>
        <a href="#gallery" className={active === "gallery" ? "active" : ""}>Galería</a>
        <a href="#about" className={active === "about" ? "active" : ""}>Sobre mí</a>
      </nav>
    </header>
  );
}