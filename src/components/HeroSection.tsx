import { links } from "../data/portfolio";
import Icon from "./Icon";

export default function HeroSection() {
  return (
    <section className="hero section-wrap" id="home" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="focus-badge">
          <span className="focus-dot" aria-hidden="true" />
          Open to Work · Local &amp; remote software engineering opportunities
        </p>
        <p className="hero-location">
          <Icon name="location" /> Amman, Jordan
        </p>
        <h1 id="hero-title">
          Abdallah
          <br />
          <span>Al-Nawaiseh</span>
        </h1>
        <p className="hero-role">Software Engineer</p>
        <p className="hero-specialties">
          Mobile Development <span aria-hidden="true">|</span> Cloud Computing
          <span aria-hidden="true"> | </span> Software Architecture
          <span aria-hidden="true"> | </span> AI Integration
        </p>
        <p className="hero-summary">
          Focused on user-centered mobile apps and thoughtful software design,
          while growing into cloud engineering and AI application development.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            View Projects <Icon name="arrowDown" />
          </a>
          <a className="button button-secondary" href="#contact">
            Contact Me <Icon name="arrowUpRight" />
          </a>
        </div>
        <div className="hero-socials" aria-label="Professional profiles">
          <a href={links.github} target="_blank" rel="noreferrer noopener">
            <Icon name="github" /> <span>GitHub</span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <a href={links.linkedin} target="_blank" rel="noreferrer noopener">
            <Icon name="linkedin" /> <span>LinkedIn</span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>

      <div className="hero-portrait-column">
        <figure className="portrait-frame">
          <img
            src="/images/abdallah-al-nawaiseh-960.webp"
            srcSet="/images/abdallah-al-nawaiseh-480.webp 480w, /images/abdallah-al-nawaiseh-960.webp 960w"
            sizes="(max-width: 700px) 84vw, (max-width: 1050px) 44vw, 470px"
            width="960"
            height="960"
            alt="Portrait of Abdallah Al-Nawaiseh"
            fetchPriority="high"
            decoding="async"
          />
          <figcaption>
            <span className="portrait-caption-mark" aria-hidden="true">
              <Icon name="sparkles" />
            </span>
            <span>
              <strong>Abdallah Al-Nawaiseh</strong>
              <small>Software Engineer · Amman, Jordan</small>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
