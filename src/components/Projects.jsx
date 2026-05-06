import { useState } from "react";
import "./Projects.css";
import { projects } from "../data/projects";
import { ProjectCard } from "./ProjectCard";

export function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects" className="projects fade-up">
      <h2 className="projects-title">Proyectos</h2>

      <p className="projects-description">
        Estos son algunos de los proyectos donde combino mi experiencia técnica
        con mi trayectoria en el sector clínico y administrativo.
      </p>

      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onClick={() => setSelected(project)}
          />
        ))}
      </div>

      {/* MODAL */}
      {selected && (
        <div className="modal" onClick={() => setSelected(null)}>
          <div
            className="modal-box"
            onClick={(e) => e.stopPropagation()}
          >
            <img src={selected.image} alt={selected.title} />

            <h3>{selected.title}</h3>
            <p>{selected.description}</p>

            <div className="tech">
              {selected.tech.map((t, i) => (
                <span key={i}>{t}</span>
              ))}
            </div>

            <div className="modal-buttons">
              <a href={selected.code} className="btn-secondary">
                Código
              </a>
              <a href={selected.demo} className="btn-primary">
                Demo
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}