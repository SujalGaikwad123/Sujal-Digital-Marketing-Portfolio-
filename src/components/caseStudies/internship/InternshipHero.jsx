import { Container, Row, Col, Badge, Button } from "react-bootstrap";
import { motion } from "framer-motion";
import {
  Building2,
  Globe,
  CalendarDays,
  BriefcaseBusiness,
  ArrowLeft,
  ExternalLink,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import "./InternshipHero.scss";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 50,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

const InternshipHero = ({ project }) => {
  const navigate = useNavigate();

  return (
    <section className="internship-hero">
      {/* Background Effects */}

      <div className="hero-blur hero-blur-one"></div>
      <div className="hero-blur hero-blur-two"></div>

      <Container>
        {/* Back Button */}

        <motion.div variants={fadeUp} initial="hidden" animate="show">
          <Button
            variant="link"
            className="hero-back-btn"
            onClick={() => navigate("/case-studies?tab=internship")}
          >
            <ArrowLeft size={18} />
            Back to Internship Projects
          </Button>
        </motion.div>

        <Row className="align-items-center g-5">
          {/* LEFT CONTENT */}

          <Col lg={6}>
            <motion.div variants={fadeUp} initial="hidden" animate="show">
              <Badge bg="primary" className="hero-badge">
                Digital Marketing Internship
              </Badge>

              <h1 className="hero-title">{project.client}</h1>

              <h3 className="hero-subtitle">{project.campaignName}</h3>

              <p className="hero-description">{project.subtitle}</p>
            </motion.div>

            {/* Company Info */}

            <motion.div
              className="company-info"
              variants={fadeUp}
              initial="hidden"
              animate="show"
              transition={{
                delay: 0.15,
              }}
            >
              <div className="info-card">
                <Building2 size={18} />

                <div>
                  <span>Company</span>

                  <strong>{project.business}</strong>
                </div>
              </div>

              <div className="info-card">
                <CalendarDays size={18} />

                <div>
                  <span>Duration</span>

                  <strong>{project.hero?.duration || "Internship"}</strong>
                </div>
              </div>

              <div className="info-card">
                <BriefcaseBusiness size={18} />

                <div>
                  <span>Role</span>

                  <strong>
                    {project.hero?.role || "Digital Marketing Intern"}
                  </strong>
                </div>
              </div>

              <div className="info-card">
                <Globe size={18} />

                <div>
                  <span>Website</span>

                  {project.hero?.website ? (
                    <a
                      href={project.hero.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="website-link"
                    >
                      Visit Website
                      <ExternalLink size={15} />
                    </a>
                  ) : (
                    <strong>Not Available</strong>
                  )}
                </div>
              </div>
            </motion.div>
          </Col>

          {/* RIGHT SIDE */}

          <Col lg={6}>
            <motion.div
              className="hero-image-wrapper"
              initial={{
                opacity: 0,
                scale: 0.9,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                duration: 0.8,
              }}
            >
              <div className="hero-image-card">
                <img
  src={project.hero.image}
  alt={project.client}
  className="hero-image"
/>
              </div>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default InternshipHero;
