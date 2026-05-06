import "./Skills.css";

import html from "../assets/html.svg";
import css from "../assets/css.png";
import js from "../assets/js.png";
import react from "../assets/react.svg";
import git from "../assets/git.png";
import github from "../assets/github.png";
import vite from "../assets/vite.svg";

export function Skills() {
  return (
    <section id="skills" className="skills">
      <h2 className="skills-title">Habilidades</h2>
      <p className="skills-description">
        Estas son las tecnologías y herramientas que utilizo para construir
        interfaces modernas, ordenadas y funcionales.
      </p>

      <div className="skills-grid">
        <div className="skill-card">
          <img src={html} alt="HTML" />
          <span>HTML</span>
        </div>

        <div className="skill-card">
          <img src={css} alt="CSS" />
          <span>CSS</span>
        </div>

        <div className="skill-card">
          <img src={js} alt="JavaScript" />
          <span>JavaScript</span>
        </div>

        <div className="skill-card">
          <img src={react} alt="React" />
          <span>React</span>
        </div>

        <div className="skill-card">
          <img src={git} alt="Git" />
          <span>Git</span>
        </div>

        <div className="skill-card">
          <img src={github} alt="GitHub" />
          <span>GitHub</span>
        </div>

        <div className="skill-card">
          <img src={vite} alt="Vite" />
          <span>Vite</span>
        </div>
      </div>
    </section>
  );
}