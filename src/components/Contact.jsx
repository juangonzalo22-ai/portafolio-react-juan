import "./Contact.css";

export function Contact() {
  return (
    <section id="contact" className="contact">
      <h2 className="contact-title">Contacto</h2>
      <p className="contact-description">
        Si deseas hablar sobre un proyecto, una oportunidad laboral o simplemente conectar,
        puedes escribirme directamente aquí.
      </p>

      <form className="contact-form">
        <div className="form-group">
          <label>Nombre</label>
          <input type="text" placeholder="Tu nombre" required />
        </div>

        <div className="form-group">
          <label>Correo</label>
          <input type="email" placeholder="tucorreo@ejemplo.com" required />
        </div>

        <div className="form-group">
          <label>Mensaje</label>
          <textarea placeholder="Escribe tu mensaje..." required></textarea>
        </div>

        <button type="submit" className="btn-primary">Enviar mensaje</button>
      </form>

      <div className="contact-socials">
        <a href="https://github.com" target="_blank">GitHub</a>
        <a href="https://linkedin.com" target="_blank">LinkedIn</a>
        <a href="mailto:tucorreo@ejemplo.com">Email</a>
      </div>
    </section>
  );
}
