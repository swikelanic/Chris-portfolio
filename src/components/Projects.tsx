import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section className="section" id="projects">
      <h2>Projects</h2>

      <div className="grid">
        {projects.map((project) => (
          <div className="project-card" key={project.id}>
            
            {/* Project Image */}
            <img
              src={project.image}
              alt={project.title}
              className="project-image"
            />

            {/* Content */}
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>

              {/* Tech Stack */}
              <div className="tech-stack">
                {project.tech.map((tech, i) => (
                  <span className="tag" key={i}>
                    {tech}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div className="project-buttons">
                <a href={project.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>

                <a href={project.demo} target="_blank" rel="noreferrer">
                  Live Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
