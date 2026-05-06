  import "./Footer.css";

export function Footer() {
  return (
    <footer className="footer">
      <p className="footer-text">
        © {new Date().getFullYear()} Juan Gonzalo Álvarez — Todos los derechos reservados
      </p>

      <div className="footer-links">
        <a href="#about">Sobre mí</a>
        <a href="#projects">Proyectos</a>
        <a href="#skills">Habilidades</a>
        <a href="#contact">Contacto</a>
      </div>
    </footer>
  );
}
