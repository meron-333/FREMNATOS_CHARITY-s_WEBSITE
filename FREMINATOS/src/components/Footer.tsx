import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="home-footer">
      <div className="home-footer__grid">
        <div className="home-footer__block">
          <h3>Fremnatos</h3>
          <p>
            Restoring dignity and hope through compassionate care for children, elders, and
            mentally distressed individuals.
          </p>
        </div>

        <div className="home-footer__block">
          <h4>Quick Links</h4>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/childrenscare">Children Care</Link>
            </li>
            <li>
              <Link to="/elderlycare">Elderly Care</Link>
            </li>
            <li>
              <Link to="/mentalhealth">Mentally Disabled Care</Link>
            </li>
            <li>
              <Link to="/news">News &amp; Events</Link>
            </li>
          </ul>
        </div>

        <div className="home-footer__block">
          <h4>About Us</h4>
          <ul>
            <li>
              <Link to="/our-story">Our Story</Link>
            </li>
            <li>
              <Link to="/projects">Our Impact</Link>
            </li>
            <li>
              <Link to="/gallery">Gallery</Link>
            </li>
            <li>
              <Link to="/register">Get Involved</Link>
            </li>
            
          </ul>
        </div>

        <div className="home-footer__block">
          <h4>Contact</h4>
          <ul className="home-footer__contact">
            <li>
              <span aria-hidden="true" className="home-footer__icon">
                <svg viewBox="0 0 24 24">
                  <path
                    d="M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <circle
                    cx="12"
                    cy="10"
                    r="2.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
              </span>
              Mekelle, Tigray, Ethiopia
            </li>
            <li>
              <span aria-hidden="true" className="home-footer__icon">
                <svg viewBox="0 0 24 24">
                  <path
                    d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3 5.2 2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.7l.6 3a2 2 0 0 1-.5 1.8L9 10a16 16 0 0 0 5 5l.5-1.1a2 2 0 0 1 1.8-1.2l3 .6a2 2 0 0 1 1.7 2Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              +251 911 123 456
            </li>
            <li>
              <span aria-hidden="true" className="home-footer__icon">
                <svg viewBox="0 0 24 24">
                  <path
                    d="M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    d="m22 8-10 6L2 8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              info@fremnatos.org
            </li>
          </ul>
        </div>
      </div>

      <div className="home-footer__bottom">© 2026 Fremnatos. All rights reserved.</div>
    </footer>
  );
}

export default Footer;