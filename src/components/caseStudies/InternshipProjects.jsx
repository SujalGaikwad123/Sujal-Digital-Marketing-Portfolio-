import { Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

import { internshipProjects } from "../../data/internshipProjects";
import "../../styles/portfolio.css";

const InternshipProjects = () => {
  return (
    <Row className="g-4">
      {internshipProjects.map((project) => (
        <Col key={project.id} lg={4} md={6} sm={12}>
          <Link
            to={`/case-studies/${project.categorySlug}/${project.slug}`}
            className="text-decoration-none"
          >
            <div className="internship-card">
              <div className="internship-card-image">
                <img
                  src={project.heroImage || project.hero?.image}
                  alt={project.client}
                  className={
                    project.slug ===
                    "digital-trainee-live-performance-marketing"
                      ? "digital-trainee-image"
                      : ""
                  }
                />

                <span className="internship-badge">
                  {project.slug ===
                  "digital-trainee-live-performance-marketing"
                    ? "Live Project"
                    : "Internship Project"}
                </span>
              </div>

              <div className="internship-card-content">
                <small className="internship-category">
                  DIGITAL MARKETING
                </small>

                <h3>{project.client}</h3>

                <p>{project.subtitle}</p>

                {project.tags?.length > 0 && (
                  <div className="internship-tags">
                    {project.tags.map((tag, index) => (
                      <span key={index} className="internship-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="internship-card-footer">
                <span>{project.projectType}</span>

                <span>{project.hero?.duration}</span>

                <div className="arrow">→</div>
              </div>
            </div>
          </Link>
        </Col>
      ))}
    </Row>
  );
};

export default InternshipProjects;