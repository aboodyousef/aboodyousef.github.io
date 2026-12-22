import { links } from "../data/portfolio";
import Icon from "./Icon";
import SectionHeading from "./SectionHeading";

export default function ContactSection() {
  return (
    <section className="section-wrap section-block contact-section" id="contact">
      <div className="contact-panel">
        <div className="contact-intro">
          <SectionHeading
            eyebrow="Contact"
            title="Let’s build something meaningful."
            description="For enquiries and professional connections, reach out through the channel that works best for you."
          />
          <div className="contact-socials">
            <a href={links.github} target="_blank" rel="noreferrer noopener">
              <Icon name="github" /> GitHub <Icon name="arrowUpRight" />
            </a>
            <a href={links.linkedin} target="_blank" rel="noreferrer noopener">
              <Icon name="linkedin" /> LinkedIn <Icon name="arrowUpRight" />
            </a>
          </div>
        </div>

        <address className="contact-details">
          <a href={`mailto:${links.email}`}>
            <span className="contact-detail-icon"><Icon name="mail" /></span>
            <span><small>Email</small><strong>{links.email}</strong></span>
            <Icon name="arrowUpRight" className="contact-detail-arrow" />
          </a>
          <a href={`tel:${links.phone}`}>
            <span className="contact-detail-icon"><Icon name="phone" /></span>
            <span><small>Phone</small><strong>+962 79 696 0912</strong></span>
            <Icon name="arrowUpRight" className="contact-detail-arrow" />
          </a>
          <div className="contact-location">
            <span className="contact-detail-icon"><Icon name="location" /></span>
            <span><small>Location</small><strong>{links.location}</strong></span>
          </div>
        </address>
      </div>
    </section>
  );
}
