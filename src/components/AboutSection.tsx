import Icon from "./Icon";
import SectionHeading from "./SectionHeading";

export default function AboutSection() {
  return (
    <section className="section-wrap section-block about-section" id="about">
      <div className="about-main">
        <SectionHeading eyebrow="About Me" title="Thoughtful products. Strong foundations." />
        <div className="about-copy">
          <p>
            I&apos;m a Software Engineer and Computer Science graduate with
            hands-on experience in mobile application development, software
            architecture, cloud services, and API integration.
          </p>
          <p>
            My primary expertise is Flutter and Dart, and I&apos;m expanding my
            skills in React Native, cloud engineering, and AI-powered application
            development.
          </p>
          <p>
            I&apos;m passionate about building scalable, maintainable, and
            user-focused digital products.
          </p>
        </div>
      </div>
      <aside className="about-aside" aria-label="Professional focus">
        <div className="focus-item">
          <span className="focus-icon"><Icon name="phone" /></span>
          <span><small>Primary focus</small><strong>Mobile development</strong></span>
        </div>
        <div className="focus-item">
          <span className="focus-icon"><Icon name="code" /></span>
          <span><small>Core toolkit</small><strong>Flutter &amp; Dart</strong></span>
        </div>
        <div className="focus-item">
          <span className="focus-icon"><Icon name="sparkles" /></span>
          <span><small>Growing in</small><strong>Cloud &amp; AI integration</strong></span>
        </div>
      </aside>
    </section>
  );
}
