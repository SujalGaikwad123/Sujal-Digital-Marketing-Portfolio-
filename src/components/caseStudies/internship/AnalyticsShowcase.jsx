import { useState } from "react";
import { Container, Row, Col, Button, Badge } from "react-bootstrap";
import { motion, AnimatePresence } from "framer-motion";
import {
  Eye,
  BarChart3,
  Search,
  Globe,
  Monitor,
  FileText,
  ExternalLink,
} from "lucide-react";

import "./AnalyticsShowcase.scss";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
};

const tabs = [
  {
    id: "analytics",
    label: "Google Analytics",
    icon: <BarChart3 size={18} />,
  },
  {
    id: "gsc",
    label: "Search Console",
    icon: <Search size={18} />,
  },
];

/* ============================================================
    REPORT MODAL
============================================================ */

const ReportModal = ({ report, onClose, onPreview }) => {
  return (
    <motion.div
      className="analytics-modal"
      initial={{
        opacity: 0,
      }}
      animate={{
        opacity: 1,
      }}
      exit={{
        opacity: 0,
      }}
      onClick={onClose}
    >
      <motion.div
        className="analytics-container"
        initial={{
          scale: 0.96,
          opacity: 0,
        }}
        animate={{
          scale: 1,
          opacity: 1,
        }}
        exit={{
          scale: 0.96,
          opacity: 0,
        }}
        transition={{
          duration: 0.25,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="analytics-close" onClick={onClose}>
          ✕
        </button>

        <aside className="analytics-sidebar">
          <Badge bg="primary" className="analytics-badge">
            {report.platform}
          </Badge>

          <h2>{report.title}</h2>

          <p>{report.description}</p>

          <div className="analytics-divider" />

          <div className="analytics-info">
            <div className="analytics-info-item">
              <small>Objective</small>

              <strong>{report.objective}</strong>
            </div>

            <div className="analytics-info-item">
              <small>Platform</small>

              <strong>{report.platform}</strong>
            </div>

            <div className="analytics-info-item">
              <small>Tool</small>

              <strong>{report.tool}</strong>
            </div>

            <div className="analytics-info-item">
              <small>Total Screens</small>

              <strong>{report.screenshots.length}</strong>
            </div>
          </div>

          {report.highlights?.length > 0 && (
            <div className="analytics-highlights">
              <h5>Report Includes</h5>

              <ul>
                {report.highlights.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </aside>

        <div className="analytics-content">
          <div className="analytics-grid">
            {report.screenshots.map((shot, index) => (
              <motion.div
                key={index}
                className="analytics-card"
                initial={{
                  opacity: 0,
                  y: 25,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: index * 0.05,
                }}
              >
                <div
                  className="analytics-image"
                  onClick={() => onPreview(shot)}
                >
                  <img src={shot.image} alt={shot.title} />

                  <div className="analytics-overlay">
                    <Eye size={20} />

                    <span>Preview</span>
                  </div>
                </div>

                <div className="analytics-card-content">
                  <div className="analytics-step">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <h4>{shot.title}</h4>

                  <p>{shot.description}</p>

                  <Button
                    variant="outline-light"
                    onClick={() => onPreview(shot)}
                  >
                    <ExternalLink size={16} />
                    View Full Report
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

/* ============================================================
      MAIN COMPONENT
============================================================ */

const AnalyticsShowcase = ({ project }) => {
  const [activeTab, setActiveTab] = useState("analytics");

  const [selectedReport, setSelectedReport] = useState(null);

  const [selectedImage, setSelectedImage] = useState(null);

  const reports = project.reports?.[activeTab] || [];

  return (
    <section className="analytics-showcase">
      <Container>
        <motion.div
          className="analytics-heading"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <span>Website Analytics</span>

          <h2>Analytics Reporting</h2>

          <p>
            Website performance analysis, Google Analytics reporting, Search
            Console reporting, SEO insights and optimization recommendations
            completed during my internship.
          </p>
        </motion.div>

        <div className="analytics-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={activeTab === tab.id ? "active" : ""}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.icon}

              {tab.label}
            </button>
          ))}
        </div>

        <Row className="g-4">
          {reports.map((report, index) => (
            <Col lg={6} key={index}>
              <motion.div
                className="report-card"
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.08,
                }}
              >
                <div className="report-image">
                  <img src={report.cover} alt={report.title} />

                  <div className="report-overlay">
                    <Button
                      variant="light"
                      onClick={() => setSelectedReport(report)}
                    >
                      <Eye size={18} />
                      View Report
                    </Button>
                  </div>
                </div>

                <div className="report-content">
                  <Badge bg="dark">{report.type}</Badge>

                  <h3>{report.title}</h3>

                  <p>{report.description}</p>

                  <div className="report-details">
                    <div className="detail-card">
                      <BarChart3 size={18} />

                      <div>
                        <small>Objective</small>

                        <strong>{report.objective}</strong>
                      </div>
                    </div>

                    <div className="detail-card">
                      <Globe size={18} />

                      <div>
                        <small>Platform</small>

                        <strong>{report.platform}</strong>
                      </div>
                    </div>

                    <div className="detail-card">
                      <Monitor size={18} />

                      <div>
                        <small>Tool</small>

                        <strong>{report.tool}</strong>
                      </div>
                    </div>
                  </div>

                  {report.highlights?.length > 0 && (
                    <div className="report-highlights">
                      <h5>Report Includes</h5>

                      <ul>
                        {report.highlights.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </motion.div>
            </Col>
          ))}

          {reports.length === 0 && (
            <Col lg={12}>
              <div className="analytics-empty">
                <FileText size={70} strokeWidth={1.4} />

                <h3>Reports Coming Soon</h3>

                <p>
                  Google Analytics and Search Console reports will appear here
                  after being added to this project.
                </p>
              </div>
            </Col>
          )}
        </Row>

        <AnimatePresence>
          {selectedReport && (
            <ReportModal
              report={selectedReport}
              onClose={() => setSelectedReport(null)}
              onPreview={(image) => setSelectedImage(image)}
            />
          )}

          {selectedImage && (
            <motion.div
              className="preview-modal"
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              exit={{
                opacity: 0,
              }}
              onClick={() => setSelectedImage(null)}
            >
              <motion.div
                className="preview-content"
                initial={{
                  scale: 0.95,
                  opacity: 0,
                }}
                animate={{
                  scale: 1,
                  opacity: 1,
                }}
                exit={{
                  scale: 0.95,
                  opacity: 0,
                }}
                transition={{
                  duration: 0.25,
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  className="preview-close"
                  onClick={() => setSelectedImage(null)}
                >
                  ✕
                </button>

                <img src={selectedImage.image} alt={selectedImage.title} />

                <div className="preview-info">
                  <h3>{selectedImage.title}</h3>

                  <p>{selectedImage.description}</p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </section>
  );
};

export default AnalyticsShowcase;
