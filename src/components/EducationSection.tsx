import { languages } from "../data/portfolio";
import Icon from "./Icon";
import SectionHeading from "./SectionHeading";

export default function EducationSection() {
  return (
    <section className="section-wrap section-block education-section" id="education">
      <SectionHeading eyebrow="Education & Languages" title="Learning, in every conversation." />
      <div className="education-grid">
        <article className="education-card">
          <span className="education-icon"><Icon name="graduation" /></span>
          <div>
            <p className="card-overline">Education</p>
            <h3>Bachelor&apos;s Degree in Computer Science</h3>
          </div>
        </article>
        <article className="languages-card">
          <span className="education-icon"><Icon name="code" /></span>
          <div className="languages-content">
            <p className="card-overline">Languages</p>
            <dl className="language-list">
              {languages.map((language) => (
                <div className="language-row" key={language.name}>
                  <dt>{language.name}</dt>
                  <dd>{language.proficiency}</dd>
                </div>
              ))}
            </dl>
          </div>
        </article>
      </div>
    </section>
  );
}
