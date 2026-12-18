import {
  FaCopy,
  FaEnvelope,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaPhone,
  FaStrava,
} from "react-icons/fa6";
import { copyToClipboard } from "../utils/copyToClipboard";
import { EMAIL, EMAIL_DOMAIN, EMAIL_HREF, EMAIL_USER, PHONE } from "../config/contact";


const Connect = () => {
  return (
    <section id="connect">
      <div className="connect-content">
        <div>
          <h2 className="description">Let's Connect!</h2>
          <h3 className="subtitle">I'm always open to new opportunities and collaboration.</h3>
        </div>
        <ul className="links">
          <li>
            <a
              href="https://www.linkedin.com/in/keanu-dwight-solomon/"
              aria-label="LinkedIn"
              className="cursor-pointer"
              target="_blank"
              rel="noreferrer noopener"
            >
              <FaLinkedin />
            </a>
          </li>
          <li>
            <a
              href="https://github.com/keanknowsss/"
              aria-label="GitHub"
              className="cursor-pointer"
              target="_blank"
              rel="noreferrer noopener"
            >
              <FaGithub />
            </a>
          </li>
          <li>
            <a
              href="https://www.instagram.com/keanknows_/"
              aria-label="Instagram"
              className="cursor-pointer"
              target="_blank"
              rel="noreferrer noopener"
            >
              <FaInstagram />
            </a>
          </li>
          <li>
            <a
              href="https://www.strava.com/athletes/70472479"
              aria-label="Strava"
              className="cursor-pointer"
              target="_blank"
              rel="noreferrer noopener"
            >
            <FaStrava />
            </a>
          </li>
        </ul>
        <div className="contacts">
          <p>
            <span className="icon">
              <FaEnvelope />
            </span>
            <a href={EMAIL_HREF} className="contact-link">
              {EMAIL_USER}@<wbr />
              {EMAIL_DOMAIN}
            </a>
            <button
              type="button"
              className="copy-btn"
              aria-label={`Copy email address ${EMAIL}`}
              onClick={() => copyToClipboard(EMAIL, "Email address copied")}
            >
              <FaCopy />
            </button>
          </p>
          <p>
            <span className="icon">
              <FaPhone />
            </span>
            <button
              type="button"
              className="contact-link"
              aria-label={`Copy phone number ${PHONE}`}
              onClick={() => copyToClipboard(PHONE, "Phone number copied")}
            >
              {PHONE}
            </button>
          </p>
        </div>
      </div>
    </section>
  );
};
export default Connect;
