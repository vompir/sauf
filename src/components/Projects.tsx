import { projects } from '../data/content';

export function Projects() {
  const [leadProject, ...sideProjects] = projects;

  return (
    <section id="projects" className="section section--projects" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-header">
          <h2 id="projects-title" className="section-header__title">
            Проекты
          </h2>
          <p className="section-header__intro">(добавить позже)</p>
        </div>

        <div className="projects-grid">
          {leadProject && (
            <article className="project-card project-card--lead">
              <div className="project-frame project-frame--lead" aria-hidden="true">
                <span className="mono-label">Проект {leadProject.number}</span>
                <span className="project-frame__label">{leadProject.status}</span>
              </div>
              <div className="project-card__body">
                <span className="mono-label project-card__number">
                  {leadProject.number}
                </span>
                <div>
                  <h3 className="project-card__title">{leadProject.title}</h3>
                </div>
              </div>
            </article>
          )}

          <div className="projects-grid__side">
            {sideProjects.map((project) => (
              <article key={project.id} className="project-card">
                <div className="project-frame" aria-hidden="true">
                  <span className="mono-label">Проект {project.number}</span>
                  <span className="project-frame__label">{project.status}</span>
                </div>
                <div className="project-card__body">
                  <span className="mono-label project-card__number">
                    {project.number}
                  </span>
                  <div>
                    <h3 className="project-card__title">{project.title}</h3>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
