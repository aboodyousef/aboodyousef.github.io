import { experience } from "../data/portfolio";
import Icon from "./Icon";
import SectionHeading from "./SectionHeading";

export default function ExperienceSection() {
  return (
    <section className="section-block section-tinted" id="experience">
      <div className="section-wrap">
        <SectionHeading
          eyebrow="Professional Experience"
          title="Experience that builds on itself."
          description="Mobile product development, API integration, and collaborative delivery."
        />
        <div className="experience-timeline">
          {experience.map((item) => (
            <article className="experience-entry" key={`${item.role}-${item.period}`}>
              <span className="timeline-marker" aria-hidden="true" />
              <div className="experience-card">
                <div className="experience-card-heading">
                  <div>
                    <h3>{item.role}</h3>
                    <p className="experience-company">
                      {item.organization}
                      {item.location && (
                        <>
                          <span aria-hidden="true"> · </span>
                          {item.location}
                        </>
                      )}
                    </p>
                  </div>
                  <div className="experience-meta">
                    <span className="experience-period">
                      <Icon name="briefcase" /> {item.period}
                    </span>
                    <span className="employment-type">{item.employmentType}</span>
                  </div>
                </div>
                {item.responsibilities.length > 0 && (
                  <ul className="responsibility-list">
                    {item.responsibilities.map((responsibility) => (
                      <li key={responsibility}>
                        <Icon name="check" />
                        {responsibility}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
