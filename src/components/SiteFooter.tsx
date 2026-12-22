import { links } from "../data/portfolio";
import Icon from "./Icon";

export default function SiteFooter() {
  return (
    <footer className="site-footer section-wrap">
      <a className="footer-brand" href="#home">
        <span className="wordmark-mark" aria-hidden="true">AN</span>
        <span>Abdallah Al-Nawaiseh</span>
      </a>
      <p>Software Engineer · Amman, Jordan</p>
      <div className="footer-links">
        <a href={links.github} target="_blank" rel="noreferrer noopener" aria-label="GitHub profile">
          <Icon name="github" />
        </a>
        <a href={links.linkedin} target="_blank" rel="noreferrer noopener" aria-label="LinkedIn profile">
          <Icon name="linkedin" />
        </a>
        <a href="#home" className="back-to-top">
          Back to top <Icon name="arrowUpRight" />
        </a>
      </div>
      <small className="footer-copyright">© {new Date().getFullYear()} Abdallah Al-Nawaiseh</small>
    </footer>
  );
}
