import "./Hero.css";
import heroImage from "../assets/hero.png"; 

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">Juan Gonzalo Álvarez Quinchía</h1>

        <h2 className="hero-subtitle">Desarrollador FrontEnd Junior</h2>

        <p className="hero-text">
          Combino 13 años de experiencia en procesos clínicos y administrativos
          con el desarrollo de interfaces web usando React.
        </p>

        <a href="#projects" className="btn-primary">
          Ver proyectos
        </a>
      </div>

      <div className="hero-image">
        <img src={heroImage} alt="Juan Gonzalo Álvarez" />
      </div>
    </section>
  );
}
