import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faCloudArrowDown, faEye } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
import ContactModal from "./ContactModal";
import { CONTACT_FORM_ENABLED } from "../config/api";
import { EMAIL_HREF } from "../config/contact";

const heroImageProps = {
  src: "/goat.webp",
  width: 896,
  height: 1207,
  fetchPriority: "high",
  decoding: "async",
} as const;

const CV_FILENAME = "Keanu_Dwight_CV.pdf";
const CV_URL = `/${CV_FILENAME}`;

function Introduction() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const openContactModal = () => {
    setIsContactModalOpen(true);
  };

  const closeContactModal = () => {
    setIsContactModalOpen(false);
  };

  return (
    <>
      <header>
        <div className="header-content">
          <div className="header-details">
            <div>
              <h1 className="name">Keanu Dwight</h1>
              <ul className="roles">
                <li>Developer</li>
                <li>Engineer</li>
                <li>Cyclist</li>
                <li>Runner</li>
              </ul>
            </div>
            <div className="header-picture header-picture-secondary">
              <div>
                <img alt="Keanu Dwight Solomon" {...heroImageProps} />
              </div>
            </div>
            <div className="flex flex-col gap-10 ms-2 text-content">
              <p className="description">
                <span>Every project is an adventure—</span>
                <br />
                <br />
                <span>
                  Balancing problem-solving at my desk with long rides on the road. Between cycling
                  routes and new ideas, I love creating things that make life more enjoyable.
                </span>
              </p>
              <p className="quote">I like my coffee, like how I like my IDE, Dark.</p>
            </div>
            <div className="flex flex-wrap gap-4 mt-4">
              <div>
                {CONTACT_FORM_ENABLED ? (
                  <button className="email-btn" onClick={openContactModal}>
                    <FontAwesomeIcon icon={faEnvelope} />
                    Get in Touch
                  </button>
                ) : (
                  <a className="email-btn" href={EMAIL_HREF}>
                    <FontAwesomeIcon icon={faEnvelope} />
                    Get in Touch
                  </a>
                )}
              </div>
              <div>
                <a
                  href={CV_URL}
                  download={CV_FILENAME}
                  className="download-cv-btn"
                >
                  <FontAwesomeIcon icon={faCloudArrowDown} />
                  Download CV
                </a>
              </div>
              <div>
                <a
                  href={CV_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="view-cv-btn"
                >
                  <FontAwesomeIcon icon={faEye} />
                  View CV
                </a>
              </div>
            </div>
          </div>
          <div className="header-picture header-picture-main">
            <div>
              <img alt="Keanu Dwight Solomon" {...heroImageProps} />
            </div>
          </div>
        </div>
      </header>

      {/* CONTACT MODAL */}
      {CONTACT_FORM_ENABLED && (
        <ContactModal isOpen={isContactModalOpen} onClose={closeContactModal} />
      )}
    </>
  );
}
export default Introduction;
