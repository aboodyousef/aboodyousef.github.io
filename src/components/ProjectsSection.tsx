import { projects } from "../data/portfolio";
import Icon from "./Icon";
import SectionHeading from "./SectionHeading";

export default function ProjectsSection() {
  return (
    <section className="section-block section-tinted" id="projects">
      <div className="section-wrap">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Selected work, clearly scoped."
          description="Project capabilities below describe source implementations; runtime status is called out separately."
        />

        <div className="projects-grid">
          {projects.map((project) => (
            <article
              className={`project-card project-card--${project.accent}`}
              key={project.name}
            >
              <div className="project-topline">
                <div className="project-logo-wrap">
                  <img
                    className={project.logoClass}
                    src={project.logo}
                    alt={project.logoAlt}
                    width={project.accent === "nutriai" ? 207 : 220}
                    height="64"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <span className="project-sector">{project.sector}</span>
              </div>
              <h3 className="project-title">{project.name}</h3>
              <p className="project-summary">{project.summary}</p>

              <div className="project-stack" aria-label={`${project.name} technology stack`}>
                {project.stack.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <div className="project-section">
                <h4>Key features in source</h4>
                <ul className="project-feature-list">
                  {project.features.map((feature) => (
                    <li key={feature}><Icon name="check" />{feature}</li>
                  ))}
                </ul>
              </div>

              <div className="project-section project-architecture">
                <h4>Architecture overview</h4>
                <p>{project.architecture}</p>
              </div>

              <div className="project-ci">
                <div className="ci-status">
                  <span className="ci-status-icon"><Icon name="check" /></span>
                  <div>
                    <strong>Verified CI passed</strong>
                    <p>{project.verification}</p>
                  </div>
                </div>
                <p className="project-limitation">{project.limitation}</p>
              </div>

              <div className="project-links">
                <a href={project.repository} target="_blank" rel="noreferrer noopener">
                  GitHub Repository <Icon name="arrowUpRight" />
                </a>
                <a href={project.architectureUrl} target="_blank" rel="noreferrer noopener">
                  Architecture <Icon name="arrowUpRight" />
                </a>
                <a href={project.ciUrl} target="_blank" rel="noreferrer noopener">
                  CI Run <Icon name="arrowUpRight" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
