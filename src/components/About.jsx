import "./About.css";
import aboutImage from "../assets/hero.png"; // Puedes cambiar la imagen si quieres

export function About() {
  return (
    <section id="about" className="about">
      <div className="about-image">
        <img src={aboutImage} alt="Juan Gonzalo Álvarez" />
      </div>

      <div className="about-content">
        <h2>Sobre mí</h2>

        <p>
          Soy Tecnólogo en Sistemas con más de 13 años de experiencia en archivo
          clínico, manejo de información y apoyo digital en una clínica
          odontológica. Actualmente estudio Desarrollo de Software y me enfoco
          en React para construir interfaces claras, ordenadas y funcionales.
        </p>

        <p>
          Me caracterizo por la atención al detalle, la organización y la
          constancia. También disfruto de la ilustración vectorial de carros,
          lo que refuerza mi sensibilidad por el diseño visual y la estética.
        </p>

        <div className="about-highlights">
          <div className="highlight">
            <span className="number">13+</span>
            <span className="label">Años de experiencia</span>
          </div>

          <div className="highlight">
            <span className="number">React</span>
            <span className="label">FrontEnd</span>
          </div>

          <div className="highlight">
            <span className="number">Medellín</span>
            <span className="label">Colombia</span>
          </div>
        </div>
      </div>
    </section>
  );
}
