import { certifications } from "../data/portfolio";
import CertificationCard from "./CertificationCard";
import SectionHeading from "./SectionHeading";

export default function CertificationsSection() {
  return (
    <section
      className="section-block section-tinted"
      id="certifications"
      aria-labelledby="certifications-heading"
    >
      <div className="section-wrap">
        <SectionHeading
          eyebrow="Certifications & Professional Development"
          title="Learning, with context."
          description="Foundational coursework and credentials, with direct links to issuer verification."
          id="certifications-heading"
        />

        <div className="certifications-grid">
          {certifications.map((certification) => (
            <CertificationCard
              certification={certification}
              key={certification.id}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
