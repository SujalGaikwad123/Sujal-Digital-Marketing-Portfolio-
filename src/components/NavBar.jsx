import { useState, useEffect } from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import logo from "../assets/img/logo.svg";
import navIcon1 from "../assets/img/nav-icon1.svg";
import navIcon2 from "../assets/img/nav-icon2.svg";
import navIcon3 from "../assets/img/nav-icon3.svg";
import { FaGithub } from "react-icons/fa";
import { HashLink } from "react-router-hash-link";

export const NavBar = () => {
  const [activeLink, setActiveLink] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  // Mobile menu state
  const [expanded, setExpanded] = useState(false);

  // ======================================================
  // NAVBAR SCROLL STATE
  // ======================================================

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // ======================================================
  // ACTIVE NAVIGATION
  // ======================================================

  const onUpdateActiveLink = (value) => {
    setActiveLink(value);

    // Close mobile menu after selecting a section
    setExpanded(false);
  };

  // ======================================================
  // CLOSE MOBILE MENU
  // ======================================================

  const closeMobileMenu = () => {
    setExpanded(false);
  };

  // ======================================================
  // RENDER
  // ======================================================

  return (
    <Navbar
      expand="md"
      expanded={expanded}
      onToggle={(isExpanded) => setExpanded(isExpanded)}
      className={scrolled ? "scrolled" : ""}
    >
      <Container>

        {/* ==================================================
            BRAND
        ================================================== */}

        <Navbar.Brand
          href="/"
          onClick={closeMobileMenu}
        >
          <img src={logo} alt="Logo" />
        </Navbar.Brand>

        {/* ==================================================
            MOBILE TOGGLE
        ================================================== */}

        <Navbar.Toggle
          aria-controls="basic-navbar-nav"
          onClick={() => setExpanded(!expanded)}
        >
          <span className="navbar-toggler-icon"></span>
        </Navbar.Toggle>

        {/* ==================================================
            NAVIGATION
        ================================================== */}

        <Navbar.Collapse
          id="basic-navbar-nav"
          className="navbar-mobile-collapse"
        >

          <Nav className="ms-auto navbar-nav-links">

            {/* ==================================================
                HOME
            ================================================== */}

            <HashLink
              smooth
              to="/#home"
              className={
                activeLink === "home"
                  ? "active nav-link navbar-link"
                  : "nav-link navbar-link"
              }
              onClick={() => onUpdateActiveLink("home")}
            >
              Home
            </HashLink>

            {/* ==================================================
                ABOUT
            ================================================== */}

            <HashLink
              smooth
              to="/#about"
              className={
                activeLink === "about"
                  ? "active nav-link navbar-link"
                  : "nav-link navbar-link"
              }
              onClick={() => onUpdateActiveLink("about")}
            >
              About
            </HashLink>

            {/* ==================================================
                SKILLS
            ================================================== */}

            <HashLink
              smooth
              to="/#skills"
              className={
                activeLink === "skills"
                  ? "active nav-link navbar-link"
                  : "nav-link navbar-link"
              }
              onClick={() => onUpdateActiveLink("skills")}
            >
              Skills
            </HashLink>

            {/* ==================================================
                EXPERIENCE
            ================================================== */}

            <HashLink
              smooth
              to="/#experience"
              className={
                activeLink === "experience"
                  ? "active nav-link navbar-link"
                  : "nav-link navbar-link"
              }
              onClick={() => onUpdateActiveLink("experience")}
            >
              Experience
            </HashLink>

            {/* ==================================================
                CERTIFICATIONS
            ================================================== */}

            <HashLink
              smooth
              to="/#certifications"
              className={
                activeLink === "certifications"
                  ? "active nav-link navbar-link"
                  : "nav-link navbar-link"
              }
              onClick={() => onUpdateActiveLink("certifications")}
            >
              Certifications
            </HashLink>

            {/* ==================================================
                CASE STUDIES
            ================================================== */}

            <HashLink
              smooth
              to="/#my-work"
              className={
                activeLink === "projects"
                  ? "active nav-link navbar-link"
                  : "nav-link navbar-link"
              }
              onClick={() => onUpdateActiveLink("projects")}
            >
              Case Studies
            </HashLink>

          </Nav>

          {/* ==================================================
              SOCIAL ICONS + CONNECT
          ================================================== */}

          <span className="navbar-text navbar-mobile-actions">

            {/* ==================================================
                SOCIAL ICONS
            ================================================== */}

            <div className="social-icon navbar-social">

              {/* ==================================================
                  LINKEDIN
              ================================================== */}

              <a
                href="https://www.linkedin.com/in/sujalgaikwad01/"
                target="_blank"
                rel="noreferrer"
                onClick={closeMobileMenu}
                aria-label="LinkedIn"
              >
                <img
                  src={navIcon1}
                  alt="LinkedIn"
                />
              </a>

              {/* ==================================================
                  FACEBOOK
              ================================================== */}

              <a
                href="https://www.facebook.com/sujalgaikwad.chiku/"
                target="_blank"
                rel="noreferrer"
                onClick={closeMobileMenu}
                aria-label="Facebook"
              >
                <img
                  src={navIcon2}
                  alt="Facebook"
                />
              </a>

              {/* ==================================================
                  INSTAGRAM
              ================================================== */}

              <a
                href="https://www.instagram.com/mr_chiku_001/"
                target="_blank"
                rel="noreferrer"
                onClick={closeMobileMenu}
                aria-label="Instagram"
              >
                <img
                  src={navIcon3}
                  alt="Instagram"
                />
              </a>

              {/* ==================================================
                  GITHUB
              ================================================== */}

              <a
                href="https://github.com/SujalGaikwad123"
                target="_blank"
                rel="noreferrer"
                onClick={closeMobileMenu}
                aria-label="GitHub"
              >
                <FaGithub className="github" />
              </a>

            </div>

            {/* ==================================================
                LET'S CONNECT
            ================================================== */}

            <div className="navbar-connect-wrapper">

              <HashLink
                smooth
                to="/#connect"
                onClick={() =>
                  onUpdateActiveLink("connect")
                }
                className="navbar-connect-link"
              >
                <button
                  type="button"
                  className="vvd"
                >
                  <span>
                    Let's Connect
                  </span>
                </button>
              </HashLink>

            </div>

          </span>

        </Navbar.Collapse>

      </Container>
    </Navbar>
  );
};