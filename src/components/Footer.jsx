import { Container, Row, Col } from "react-bootstrap";
import { HashLink } from "react-router-hash-link";

import logo from "../assets/img/logo.svg";
import navIcon1 from "../assets/img/nav-icon1.svg";
import navIcon2 from "../assets/img/nav-icon2.svg";
import navIcon3 from "../assets/img/nav-icon3.svg";

export const Footer = () => {
  return (
    <footer className="footer">

      {/* ==================================================
          AMBIENT BACKGROUND
      ================================================== */}

      <div className="footer-glow footer-glow-left"></div>
      <div className="footer-glow footer-glow-right"></div>

      <Container>

        {/* ==================================================
            MAIN FOOTER
        ================================================== */}

        <Row className="footer-main">

          {/* ==================================================
              BRAND SECTION
          ================================================== */}

          <Col lg={5} md={6} className="footer-brand">

            <HashLink
              smooth
              to="/#home"
              className="footer-logo-link"
            >
              <img
                src={logo}
                alt="Sujal Gaikwad Logo"
                className="footer-logo"
              />
            </HashLink>

            <p className="footer-description">
              Digital Marketing professional focused on performance
              marketing, Google Ads, Meta Ads, SEO, social media
              marketing and data-driven growth.
            </p>

            <HashLink
              smooth
              to="/#connect"
              className="footer-connect-link"
            >
              <span>Let's Connect</span>
              <span className="footer-connect-arrow">→</span>
            </HashLink>

          </Col>


          {/* ==================================================
              QUICK LINKS
          ================================================== */}

          <Col
            lg={3}
            md={3}
            sm={6}
            className="footer-links-column"
          >

            <h4 className="footer-heading">
              Quick Links
            </h4>

            <ul className="footer-links">

              <li>
                <HashLink smooth to="/#home">
                  Home
                </HashLink>
              </li>

              <li>
                <HashLink smooth to="/#about">
                  About
                </HashLink>
              </li>

              <li>
                <HashLink smooth to="/#skills">
                  Skills
                </HashLink>
              </li>

              <li>
                <HashLink smooth to="/#experience">
                  Experience
                </HashLink>
              </li>

              <li>
                <HashLink smooth to="/#certifications">
                  Certifications
                </HashLink>
              </li>

              {/* ==================================================
                  EDUCATION
              ================================================== */}

              <li>
                <HashLink smooth to="/#education">
                  Education
                </HashLink>
              </li>

              <li>
                <HashLink smooth to="/#my-work">
                  Case Studies
                </HashLink>
              </li>

            </ul>

          </Col>


          {/* ==================================================
              CONNECT SECTION
          ================================================== */}

          <Col
            lg={4}
            md={3}
            sm={6}
            className="footer-connect-column"
          >

            <h4 className="footer-heading">
              Connect With Me
            </h4>

            <p className="footer-social-text">
              Let's connect and discuss digital marketing,
              campaigns, projects and growth opportunities.
            </p>


            {/* ==================================================
                SOCIAL ICONS
            ================================================== */}

            <div className="footer-social-icon">

              {/* LinkedIn */}

              <a
                href="https://www.linkedin.com/in/sujalgaikwad01/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <img
                  src={navIcon1}
                  alt="LinkedIn"
                />
              </a>


              {/* Facebook */}

              <a
                href="https://www.facebook.com/sujalgaikwad.chiku/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
              >
                <img
                  src={navIcon2}
                  alt="Facebook"
                />
              </a>


              {/* Instagram */}

              <a
                href="https://www.instagram.com/mr_chiku_001/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <img
                  src={navIcon3}
                  alt="Instagram"
                />
              </a>

            </div>

          </Col>

        </Row>


        {/* ==================================================
            FOOTER DIVIDER
        ================================================== */}

        <div className="footer-divider"></div>


        {/* ==================================================
            FOOTER BOTTOM
        ================================================== */}

        <div className="footer-bottom">

          <p className="footer-copyright">
            © {new Date().getFullYear()} Sujal Gaikwad.
            All Rights Reserved.
          </p>

          <p className="footer-bottom-text">
            Digital Marketing Portfolio
          </p>

        </div>

      </Container>

    </footer>
  );
};