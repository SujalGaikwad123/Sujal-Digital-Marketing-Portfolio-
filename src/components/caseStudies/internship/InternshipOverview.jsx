import { Container, Row, Col } from "react-bootstrap";
import { motion } from "framer-motion";
import {
  Building2,
  Target,
  CircleCheckBig,
  CalendarRange,
  CheckCircle2,
} from "lucide-react";

import "./InternshipOverview.scss";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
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

const InternshipOverview = ({ project }) => {
  return (
    <section className="internship-overview">
      <Container>
        {/* Section Heading */}

        <motion.div
          className="section-heading"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <span>Internship Journey</span>

          <h2>Project Overview</h2>

          <p>
            Explore the business background, project objectives,
            responsibilities, and the workflow followed throughout the
            internship.
          </p>
        </motion.div>

<Row className="g-4 align-items-start">          {/* Left Column */}

          <Col lg={7}>
            {/* About Company */}

            {/* About Company */}

            <motion.div
              className="overview-card company-card"
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <div className="card-title">
                <Building2 size={22} />
                <h3>About {project.business}</h3>{" "}
              </div>

              <p className="company-description">{project.companyOverview}</p>

              <div className="company-stats">
                <div className="stat-box">
                  <span>Industry</span>
                  <h5>{project.industry}</h5>
                </div>

                <div className="stat-box">
                  <span>Project Type</span>
                  <h5>{project.projectType}</h5>
                </div>

                <div className="stat-box">
                  <span>Duration</span>
                  <h5>{project.hero?.duration}</h5>
                </div>

                <div className="stat-box">
                  <span>Work Mode</span>
                  <h5>{project.hero?.location}</h5>
                </div>
              </div>

              {project.services && (
                <div className="company-services">
                  <h4>Core Business Services</h4>

                  <div className="service-tags">
                    {project.services.map((service, index) => (
                      <span key={index}>{service}</span>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>

            {/* Challenge */}

            <motion.div
className="overview-card"              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <div className="card-title">
                <Target size={22} />

                <h3>Project Challenge</h3>
              </div>

              <p>{project.challenge}</p>
            </motion.div>

            {/* Objective */}

            <motion.div
              className="overview-card mt-4"
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <div className="card-title">
                <CircleCheckBig size={22} />

                <h3>Project Objectives</h3>
              </div>

              <ul className="objective-list">
                {project.objectives?.map((item, index) => (
                  <li key={index}>
                    <CheckCircle2 size={18} />

                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </Col>

          {/* Right Column */}

          <Col lg={5}>
            {/* Responsibilities */}

            <motion.div
              className="overview-card"
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <div className="card-title">
                <CheckCircle2 size={22} />

                <h3>My Responsibilities</h3>
              </div>

              <ul className="responsibility-list">
                {project.responsibilities?.map((item, index) => (
                  <li key={index}>
                    <CheckCircle2 size={18} />

                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            {/* Timeline */}

            <motion.div
className="overview-card timeline-card mt-4 h-auto"
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <div className="card-title">
                <CalendarRange size={22} />
                <h3>Internship Timeline</h3>
              </div>

              <div className="timeline">
                {project.timeline?.map((step, index) => (
                  <div className="timeline-item" key={index}>
                    <div className="timeline-dot"></div>

                    <div className="timeline-content">
                      <h5>{step.week}</h5>

                      <h4>{step.title}</h4>

                      <p>{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </Col>
        </Row>

        {/* Deliverables */}

        <motion.div
          className="deliverables-wrapper"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <div className="deliverables-card">
            <h3>Internship Deliverables</h3>

            <div className="deliverables-grid">
              {project.deliverables?.map((item, index) => (
                <div className="deliverable-item" key={index}>
                  <CheckCircle2 size={18} />

                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default InternshipOverview;
