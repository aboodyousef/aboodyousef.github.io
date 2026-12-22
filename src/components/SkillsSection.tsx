import {
  skillCategories,
  skillLevelLabels,
} from "../data/portfolio";
import Icon from "./Icon";
import SectionHeading from "./SectionHeading";

export default function SkillsSection() {
  return (
    <section className="section-wrap section-block" id="skills">
      <SectionHeading
        eyebrow="Technical Skills"
        title="A toolkit with clear context."
        description="Experience, foundations, and current learning are shown separately."
      />

      <ul className="skill-legend" aria-label="Skill experience legend">
        <li><span className="level-dot level-dot--experience" />Project / internship experience</li>
        <li><span className="level-dot level-dot--foundation" />Foundational knowledge</li>
        <li><span className="level-dot level-dot--learning" />Currently learning</li>
      </ul>

      <div className="skills-grid">
        {skillCategories.map((category) => (
          <article className="skill-card" key={category.title}>
            <div className="skill-card-heading">
              <span className="skill-category-icon"><Icon name={category.icon} /></span>
              <h3>{category.title}</h3>
            </div>
            <ul className="skill-list">
              {category.skills.map((skill) => (
                <li
                  className={`skill-pill skill-pill--${skill.level}`}
                  key={skill.name}
                  aria-label={`${skill.name}: ${skillLevelLabels[skill.level]}`}
                >
                  <span className="level-dot" aria-hidden="true" />
                  {skill.name}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <p className="skill-note">
        AWS is listed as foundational knowledge; no AWS certification is claimed.
        AI provider work in NutriAI is source exploration, not a connected live feature.
      </p>
    </section>
  );
}
