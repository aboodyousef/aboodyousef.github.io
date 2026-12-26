import type { Certification } from "../data/portfolio";
import Icon from "./Icon";

export default function CertificationCard({
  certification,
}: {
  certification: Certification;
}) {
  return (
    <article className="certification-card">
      <header className="certification-card-heading">
        <span className="certification-icon" aria-hidden="true">
          <Icon name="graduation" />
        </span>
        <div>
          <p className="certification-issuer">
            {certification.issuer} <span aria-hidden="true">·</span>{" "}
            {certification.platform}
          </p>
          <h3>{certification.title}</h3>
          <p className="certification-type">{certification.type}</p>
        </div>
      </header>

      <dl className="certification-details">
        <div className="certification-detail">
          <dt>Issue date</dt>
          <dd>
            <time dateTime={certification.issueDateISO}>
              {certification.issueDate}
            </time>
          </dd>
        </div>
        {certification.completedCourses !== undefined && (
          <div className="certification-detail">
            <dt>Completed courses</dt>
            <dd>{certification.completedCourses}</dd>
          </div>
        )}
        <div className="certification-detail certification-detail--credential">
          <dt>Credential ID</dt>
          <dd>
            <code>{certification.credentialId}</code>
          </dd>
        </div>
      </dl>

      <div className="certification-skills">
        <h4>Skills covered</h4>
        <ul className="certification-skill-list">
          {certification.skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </div>

      <a
        className="certification-verify-link"
        href={certification.verificationUrl}
        target="_blank"
        rel="noreferrer noopener"
        aria-label={`Verify ${certification.title} certificate on ${certification.platform} (opens in a new tab)`}
      >
        Verify certificate <Icon name="arrowUpRight" />
      </a>
    </article>
  );
}
