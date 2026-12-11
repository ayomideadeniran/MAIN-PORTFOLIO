import { FiGithub, FiLinkedin, FiTwitter, FiMail, FiArrowUpRight } from "react-icons/fi";

const RESUME_URL =
  "https://www.canva.com/design/DAG7ydnqfEU/99TJ1YYajC_7RfL3bA73pg/view?utm_content=DAG7ydnqfEU&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h6cfdabf1bf";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__container container">
        <div className="footer__content">
          {/* Brand & Availability */}
          <div className="footer__brand">
            <a href="#home" className="footer__logo">
              Ayomide Adeniran
            </a>
            <p className="footer__role">AI/LLM Specialist &amp; Software Engineer</p>
            <p className="footer__description">
              Training frontier AI models (RLHF, SFT, CUA) and engineering
              high-performance Rust, Python, and Web3 systems.
            </p>
            <div className="footer__status">
              <span className="footer__status-dot" aria-hidden="true"></span>
              <span>Available for AI Training &amp; Remote Engineering</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="footer__links-wrapper">
            <h3 className="footer__title">Explore</h3>
            <ul className="footer__links">
              <li><a href="#home" className="footer__link">Home</a></li>
              <li><a href="#about" className="footer__link">About</a></li>
              <li><a href="#experience" className="footer__link">Experience</a></li>
              <li><a href="#skills" className="footer__link">Skills</a></li>
              <li><a href="#services" className="footer__link">Services</a></li>
              <li><a href="#projects" className="footer__link">Projects</a></li>
              <li><a href="#contact" className="footer__link">Contact</a></li>
              <li>
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="footer__link footer__link--external"
                >
                  Resume <FiArrowUpRight />
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="footer__socials-wrapper">
            <h3 className="footer__title">Connect</h3>
            <p className="footer__contact-text">
              Have a project, AI evaluation pipeline, or contract role in mind?
            </p>
            <a href="mailto:ayomideratata@gmail.com" className="footer__email">
              <FiMail />
              <span>ayomideratata@gmail.com</span>
            </a>

            <div className="footer__social">
              <a
                href="https://github.com/ayomideadeniran"
                target="_blank"
                rel="noreferrer"
                className="footer__social-link"
                aria-label="GitHub"
              >
                <FiGithub />
              </a>
              <a
                href="https://www.linkedin.com/in/ayomide-adeniran-bb3ba930b/"
                target="_blank"
                rel="noreferrer"
                className="footer__social-link"
                aria-label="LinkedIn"
              >
                <FiLinkedin />
              </a>
              <a
                href="https://x.com/AtechAtechAtech"
                target="_blank"
                rel="noreferrer"
                className="footer__social-link"
                aria-label="Twitter"
              >
                <FiTwitter />
              </a>
              <a
                href="mailto:ayomideratata@gmail.com"
                className="footer__social-link"
                aria-label="Email"
              >
                <FiMail />
              </a>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            &#169; {currentYear} Ayomide Adeniran. All rights reserved.
          </p>
          <span className="footer__note">
            AI Alignment &bull; Systems Engineering &bull; Web3
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
