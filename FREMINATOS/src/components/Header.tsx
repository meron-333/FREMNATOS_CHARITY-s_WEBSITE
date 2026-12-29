import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

function Header() {
  const iconStyle = { width: 14, height: 14, fill: "currentColor", display: "block" };
  const [menuOpen, setMenuOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [programsOpen, setProgramsOpen] = useState(false);
  const [getInvolvedOpen, setGetInvolvedOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const closeMenu = () => {
    setMenuOpen(false);
    setAboutOpen(false);
    setProgramsOpen(false);
    setGetInvolvedOpen(false);
  };

  useEffect(() => {
    if (location.pathname !== "/") {
      setScrolled(true);
      return;
    }

    const updateScrollState = () => {
      const hero = document.querySelector(".home-hero") as HTMLElement | null;
      const heroHeight = hero?.offsetHeight ?? 0;
      const threshold = Math.max(120, heroHeight - 120);
      setScrolled(window.scrollY >= threshold);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [location.pathname]);

  return (
    <nav className={`site-header${scrolled ? " site-header--scrolled" : ""}`}>
      <div className="site-header__top">
      <Link to="/" className="header-brand" style={{display:"flex",alignItems:"center",gap:"10px",color:"white"}}>
        <img
          src="/images/fremnatos-logo.svg"
          alt="Fremnatos Charity logo"
          style={{width:"44px",height:"44px",objectFit:"contain"}}
        />
        <h2 style={{margin:0}}>Fremnatos Charity</h2>
      </Link>

      <div className="header-info" style={{display:"flex",alignItems:"center",gap:"18px",flexWrap:"wrap",justifyContent:"flex-end"}}>
        <span className="header-item">Kebele 14, Mekelle, Ethiopia</span>
        <a href="mailto:info@fremnatos.org" className="header-link" style={{color:"white",textDecoration:"none",display:"inline-flex",alignItems:"center",gap:"8px"}}>
          <svg viewBox="0 0 512 512" style={iconStyle} aria-hidden="true">
            <path d="M502.3 190.8l-192-160C300.5 24.2 288.9 20.7 277.3 22.5c-11.6 1.7-22.3 8.6-28.9 18.5L17.9 160c-10.4 7.5-16.9 19.3-17.8 32.1C0 192.9 0 193.5 0 194.2V416c0 35.3 28.7 64 64 64h384c35.3 0 64-28.7 64-64V194.2c0-1.5-.1-3-.3-4.4-.9-12.8-7.4-24.6-17.8-32.1zM256 79.3L448 224v16l-192 128L64 240v-16L256 79.3zM64 416V288l171.2 114.1c6.1 4.1 13.4 6.2 20.8 6.2s14.7-2.1 20.8-6.2L448 288v128H64z" />
          </svg>
          info@fremnatos.org
        </a>
        <a href="tel:+251962555999" className="header-link header-phone" style={{color:"white",textDecoration:"none",display:"inline-flex",alignItems:"center",gap:"8px"}}>
          <svg viewBox="0 0 512 512" style={iconStyle} aria-hidden="true">
            <path d="M497.4 361.8l-112-48c-15.2-6.6-32.9-2.2-43.3 10.6l-48 58.6c-72.3-38.4-131-97.1-169.4-169.4l58.6-48c12.8-10.5 17.2-28.1 10.6-43.3l-48-112C140.7 3.4 126.3-3.1 111.5.3L7.9 24C-5 27.4-14 39.2-14 52.5  -14 311.4 200.6 526 459.5 526c13.3 0 25.1-9 28.5-21.9l23.7-103.6c3.4-14.8-3.1-29.2-14.3-38.7z" />
          </svg>
          +251962555999
        </a>
        <a href="#" aria-label="Facebook" className="header-social-link" style={{color:"white"}}>
          <svg viewBox="0 0 320 512" style={iconStyle} aria-hidden="true">
            <path d="M279.14 288l14.22-92.66h-88.91V117.78c0-25.35 12.42-50.06 52.24-50.06H296V6.26S259.36 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.2V288z" />
          </svg>
        </a>
        <a href="#" aria-label="Instagram" className="header-social-link" style={{color:"white"}}>
          <svg viewBox="0 0 448 512" style={iconStyle} aria-hidden="true">
            <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.2 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.5 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.9-26.9 26.9-14.9 0-26.9-12-26.9-26.9s12-26.9 26.9-26.9 26.9 12 26.9 26.9zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.5-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.9 1.7-67.7 9.9-93.9 36.2-26.2 26.2-34.5 58-36.2 93.9-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9 26.2 26.2 58 34.5 93.9 36.2 37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.5-58 36.2-93.9 2.1-37 2.1-147.9 0-184.9zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.6 102.7-9 132.1z" />
          </svg>
        </a>
        <a href="#" aria-label="Twitter" className="header-social-link" style={{color:"white"}}>
          <svg viewBox="0 0 512 512" style={iconStyle} aria-hidden="true">
            <path d="M459.4 151.7c.3 4.5.3 9 .3 13.6 0 138.7-105.6 298.4-298.4 298.4-59.5 0-114.7-17.2-161.1-47.1 8.4 1 16.8 1.3 25.6 1.3 49.1 0 94.2-16.8 130.3-45-46.1-1-84.8-31.2-98.1-72.8 6.5 1 12.9 1.6 19.8 1.6 9.4 0 18.8-1.3 27.6-3.6-48.1-9.7-84.3-51.9-84.3-102.7v-1.3c13.9 7.8 30 12.9 47.1 13.6-28.3-19-46.8-51.3-46.8-88 0-19.5 5.2-37.4 14.3-53 51.9 64.3 129.3 106.1 216.4 110.6-1.6-7.8-2.6-15.9-2.6-24 0-57.8 46.8-104.9 104.9-104.9 30.3 0 57.8 12.9 77 33.7 24-4.5 46.8-13.6 67.2-25.7-7.8 24.6-24.6 45.3-46.8 58.4 21.4-2.3 41.6-8.1 60.5-16.2-14.3 21-32.1 39.4-52.6 54.3z" />
          </svg>
        </a>
        <a href="#" aria-label="YouTube" className="header-social-link" style={{color:"white"}}>
          <svg viewBox="0 0 576 512" style={iconStyle} aria-hidden="true">
            <path d="M549.7 124.1c-6.3-23.7-24.8-42.3-48.6-48.6C458.7 64 288 64 288 64S117.3 64 74.9 75.5c-23.8 6.3-42.3 24.9-48.6 48.6C14.7 166.5 14.7 256 14.7 256s0 89.5 11.6 131.9c6.3 23.7 24.8 41.3 48.6 47.6C117.3 448 288 448 288 448s170.7 0 213.1-11.6c23.8-6.3 42.3-23.9 48.6-47.6 11.6-42.4 11.6-131.9 11.6-131.9s0-89.5-11.6-131.8zM232.5 334.7V177.3L363.7 256 232.5 334.7z" />
          </svg>
        </a>
      </div>

      <button
        type="button"
        className="header-menu"
        aria-label="Open menu"
        onClick={() => setMenuOpen(true)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M3 6h18M3 12h18M3 18h18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </button>

      </div>

      <div className="site-header__nav">
        <div className="sub-nav">
          <Link className="sub-nav__link" to="/">Home</Link>

          <div className="sub-nav__item">
            <Link className="sub-nav__link" to="/about">
              About Us &gt; <span aria-hidden="true"></span>
            </Link>
            <ul className="sub-nav__dropdown" aria-label="About Us submenu">
              <li>
                <Link to="/our-story">Our story</Link>
              </li>
              <li>
                <Link to="/projects">Our impact</Link>
              </li>
              <li>
                <Link to="/gallery">Gallery</Link>
              </li>
             
            </ul>
          </div>

          <div className="sub-nav__item">
            <Link className="sub-nav__link" to="/programs">
              Our Programs &gt;<span aria-hidden="true"></span>
            </Link>
            <ul className="sub-nav__dropdown" aria-label="Our Programs submenu">
              <li>
                <Link to="/childrenscare">Children&apos;s Care</Link>
              </li>
              <li>
                <Link to="/elderlycare">Elderly Care</Link>
              </li>
              <li>
                <Link to="/mentalhealth">MentalHealth &amp; Recover</Link>
              </li>
            </ul>
          </div>

          <Link className="sub-nav__link" to="/new-building">New Building</Link>
          <Link className="sub-nav__link" to="/news-events">News and Events</Link>
          <Link className="sub-nav__link" to="/sustainability">Sustainability</Link>
            <div className="sub-nav__item">
          <Link className="sub-nav__link" to="/get-involved">Get Involved  &gt;</Link>
              <ul className="sub-nav__dropdown" aria-label="Our Programs submenu">
              <li>
                <Link to="/volunter">Volunter</Link>
              </li>
              <li>
                <Link to="/membership">Membership</Link>
              </li>
              <li>
                <Link to="/partnership">Partnership</Link>
              </li>
               <li>
                <Link to="/fundrising">Fundrising</Link>
              </li>
            </ul>
          </div>
          <Link className="sub-nav__link" to="/contact">Contact Us</Link>
          <Link className="sub-nav__link" to="/login">Login</Link>
          <Link className="sub-nav__link" to="/register">Register</Link>
          <Link className="sub-nav__button" to="/donate">Donate Now</Link>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-menu" role="dialog" aria-modal="true">
          <div className="mobile-menu__top">
            <img
              src="/images/fremnatos-logo.svg"
              alt="Fremnatos Charity logo"
              className="mobile-menu__logo"
            />
            <button
              type="button"
              className="mobile-menu__close"
              aria-label="Close menu"
              onClick={closeMenu}
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>

          <div className="mobile-menu__content">
            <Link className="mobile-menu__link" to="/" onClick={closeMenu}>
              Home
            </Link>

            <button
              type="button"
              className="mobile-menu__toggle"
              onClick={() => setAboutOpen((prev) => !prev)}
              onMouseEnter={() => setAboutOpen(true)}
              onMouseLeave={() => setAboutOpen(false)}
            >
              About Us <span aria-hidden="true">›</span>
            </button>
            {aboutOpen && (
              <ul
                className="mobile-menu__submenu"
                onMouseEnter={() => setAboutOpen(true)}
                onMouseLeave={() => setAboutOpen(false)}
              >
                <li>
                  <Link to="/our-story" onClick={closeMenu}>Our story</Link>
                </li>
                <li>
                  <Link to="/projects" onClick={closeMenu}>Our impact</Link>
                </li>
                <li>
                  <Link to="/gallery" onClick={closeMenu}>Gallery</Link>
                </li>
               
              </ul>
            )}

            <button
              type="button"
              className="mobile-menu__toggle"
              onClick={() => setProgramsOpen((prev) => !prev)}
              onMouseEnter={() => setProgramsOpen(true)}
              onMouseLeave={() => setProgramsOpen(false)}
            >
              Our Programs <span aria-hidden="true">›</span>
            </button>
            {programsOpen && (
              <ul
                className="mobile-menu__submenu"
                onMouseEnter={() => setProgramsOpen(true)}
                onMouseLeave={() => setProgramsOpen(false)}
              >
                <li>
                  <Link to="/childrenscare" onClick={closeMenu}>Children&apos;s Care</Link>
                </li>
                <li>
                  <Link to="/elderlycare" onClick={closeMenu}>Elderly Care</Link>
                </li>
                <li>
                  <Link to="/mentalhealth" onClick={closeMenu}>MentalHealth &amp; Recover</Link>
                </li>
              </ul>
            )}

            <Link className="mobile-menu__link" to="/new-building" onClick={closeMenu}>
              New Building
            </Link>
            <Link className="mobile-menu__link" to="/news-events" onClick={closeMenu}>
              News and Events
            </Link>
            <Link className="mobile-menu__link" to="/sustainability" onClick={closeMenu}>
              Sustainability
            </Link>
            <button
              type="button"
              className="mobile-menu__toggle"
              onClick={() => setGetInvolvedOpen((prev) => !prev)}
              onMouseEnter={() => setGetInvolvedOpen(true)}
              onMouseLeave={() => setGetInvolvedOpen(false)}
            >
              Get Involved <span aria-hidden="true">â€º</span>
            </button>
            {getInvolvedOpen && (
              <ul
                className="mobile-menu__submenu"
                onMouseEnter={() => setGetInvolvedOpen(true)}
                onMouseLeave={() => setGetInvolvedOpen(false)}
              >
                <li>
                  <Link to="/get-involved" onClick={closeMenu}>Get Involved</Link>
                </li>
                <li>
                  <Link to="/volunter" onClick={closeMenu}>Volunter</Link>
                </li>
                <li>
                  <Link to="/membership" onClick={closeMenu}>Membership</Link>
                </li>
                <li>
                  <Link to="/partnership" onClick={closeMenu}>Partnership</Link>
                </li>
                <li>
                  <Link to="/fundrising" onClick={closeMenu}>Fundrising</Link>
                </li>
              </ul>
            )}
            <Link className="mobile-menu__link" to="/contact" onClick={closeMenu}>
              Contact Us
            </Link>
            <Link className="mobile-menu__link" to="/login" onClick={closeMenu}>
              Login
            </Link>
            <Link className="mobile-menu__link" to="/register" onClick={closeMenu}>
              Register
            </Link>

            <Link className="mobile-menu__cta" to="/donate" onClick={closeMenu}>
              Donate Now
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Header;
