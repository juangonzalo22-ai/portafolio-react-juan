import "./Projects.css";

export function ProjectCard({ project, onClick }) {
  return (
    <div className="project-card" onClick={onClick}>
      <img
        src={project.image}
        alt={project.title}
        className="project-image"
      />

      <div className="project-content">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.description}</p>

        <div className="project-buttons">
          <span className="btn-secondary">Ver más</span>
        </div>
      </div>
    </div>
  );
}