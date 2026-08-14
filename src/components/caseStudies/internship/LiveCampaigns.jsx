import { useState, useEffect } from "react";
import { Container, Row, Col, Button, Badge } from "react-bootstrap";
import { motion, AnimatePresence } from "framer-motion";

import {
  Eye,
  Download,
  ExternalLink,
  Target,
  Wallet,
  MapPin,
  Users,
  BarChart3,
  CheckCircle2,
  X,
} from "lucide-react";

import "./LiveCampaigns.scss";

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

const LiveCampaigns = ({ project }) => {
  const [selectedCampaign, setSelectedCampaign] = useState(null);

  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    if (selectedCampaign || selectedImage) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedCampaign, selectedImage]);

  if (!project.liveCampaigns) return null;

  const campaigns = [
    project.liveCampaigns.googleAds,

    project.liveCampaigns.metaAds,
  ];

  return (
    <section className="live-campaigns">
      <Container>
        {/* ============================================
                Heading
        ============================================ */}

        <motion.div
          className="campaign-heading"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <span>Live Campaign Execution</span>

          <h2>Real Advertising Campaigns</h2>

          <p>
            During this internship I executed live Google Ads and Meta Ads
            campaigns using real advertising budgets. Every campaign below
            contains the actual campaign setup, targeting strategy, screenshots
            and performance reports.
          </p>
        </motion.div>

        {/* ============================================
                Campaign Cards
        ============================================ */}

        <Row className="g-4">
          {campaigns.map((campaign, index) => (
            <Col lg={6} key={index}>
              <motion.div
                className="campaign-card"
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.08,
                }}
              >
                <div className="campaign-image">
                  <img
                    src={campaign.screenshots[0].image}
                    alt={campaign.title}
                  />

                  <div className="campaign-overlay">
                    <Button
                      variant="light"
                      onClick={() => setSelectedCampaign(campaign)}
                    >
                      <Eye size={18} />
                      Explore Campaign
                    </Button>
                  </div>
                </div>

                <div className="campaign-content">
                  <Badge bg="primary">{campaign.platform}</Badge>

                  <h3>{campaign.title}</h3>

                  <p>{campaign.description}</p>

                  <div className="campaign-grid">
                    <div>
                      <Target size={18} />

                      <div>
                        <small>Objective</small>

                        <strong>{campaign.objective}</strong>
                      </div>
                    </div>

                    <div>
                      <Wallet size={18} />

                      <div>
                        <small>Budget</small>

                        <strong>{campaign.overview.budget}</strong>
                      </div>
                    </div>

                    <div>
                      <Users size={18} />

                      <div>
                        <small>Audience</small>

                        <strong>
                          {campaign.overview.audience.length} Segments
                        </strong>
                      </div>
                    </div>

                    <div>
                      <MapPin size={18} />

                      <div>
                        <small>Locations</small>

                        <strong>
                          {campaign.overview.locations.join(", ")}
                        </strong>
                      </div>
                    </div>
                  </div>

                  <div className="campaign-actions">
                    <Button
                      variant="primary"
                      onClick={() => setSelectedCampaign(campaign)}
                    >
                      <Eye size={18} />
                      View Complete Campaign
                    </Button>

                    <Button
                      variant="outline-light"
                      href={campaign.report.file}
                      target="_blank"
                    >
                      <Download size={18} />
                      Download Report
                    </Button>
                  </div>
                </div>
              </motion.div>
            </Col>
          ))}
        </Row>
        {/* ============================================
                Campaign Detail Modal
        ============================================ */}

        <AnimatePresence>
          {selectedCampaign && (
            <motion.div
              className="campaign-modal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCampaign(null)}
            >
              <motion.div
                className="campaign-modal-container"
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
                  className="campaign-close"
                  onClick={() => setSelectedCampaign(null)}
                >
                  <X size={22} />
                </button>

                {/* ============================================
                        Left Sidebar
                ============================================ */}

                <aside className="campaign-sidebar">
                  <Badge bg="primary">{selectedCampaign.platform}</Badge>

                  <h2>{selectedCampaign.title}</h2>

                  <p>{selectedCampaign.description}</p>

                  <div className="campaign-divider"></div>

                  <div className="campaign-info">
                    <div>
                      <small>Campaign Type</small>

                      <strong>{selectedCampaign.campaignType}</strong>
                    </div>

                    <div>
                      <small>Objective</small>

                      <strong>{selectedCampaign.objective}</strong>
                    </div>

                    <div>
                      <small>Budget</small>

                      <strong>{selectedCampaign.overview.budget}</strong>
                    </div>

                    <div>
                      <small>Bidding</small>

                      <strong>
                        {selectedCampaign.overview.bidding ||
                          selectedCampaign.overview.optimization}
                      </strong>
                    </div>
                  </div>

                  {selectedCampaign.highlights?.length > 0 && (
                    <div className="campaign-highlights">
                      <h4>Campaign Highlights</h4>

                      {selectedCampaign.highlights.map((item, index) => (
                        <div key={index} className="highlight-item">
                          <CheckCircle2 size={18} />

                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <Button
                    className="download-report-btn"
                    href={selectedCampaign.report.file}
                    target="_blank"
                  >
                    <Download size={18} />
                    Download Campaign Report
                  </Button>
                </aside>

                {/* ============================================
                        Right Gallery
                ============================================ */}

                <div className="campaign-gallery">
                  <Row className="g-4">
                    {selectedCampaign.screenshots.map((shot, index) => (
                      <Col md={6} key={index}>
                        <motion.div
                          className="gallery-card"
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
                            className="gallery-image"
                            onClick={() => setSelectedImage(shot)}
                          >
                            <img src={shot.image} alt={shot.title} />

                            <div className="gallery-overlay">
                              <Eye size={20} />

                              <span>Preview</span>
                            </div>
                          </div>

                          <div className="gallery-content">
                            <span>Step {index + 1}</span>

                            <h4>{shot.title}</h4>

                            <p>{shot.description}</p>
                          </div>
                        </motion.div>
                      </Col>
                    ))}
                  </Row>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
        {/* ============================================
                Image Preview
        ============================================ */}

        <AnimatePresence>
          {selectedImage && (
            <motion.div
              className="image-preview"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
            >
              <motion.div
                className="image-preview-container"
                initial={{
                  scale: 0.94,
                  opacity: 0,
                }}
                animate={{
                  scale: 1,
                  opacity: 1,
                }}
                exit={{
                  scale: 0.94,
                  opacity: 0,
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  className="preview-close"
                  onClick={() => setSelectedImage(null)}
                >
                  <X size={24} />
                </button>

                <img src={selectedImage.image} alt={selectedImage.title} />

                <div className="preview-content">
                  <h3>{selectedImage.title}</h3>

                  <p>{selectedImage.description}</p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ============================================
                Meta Ad Sets
        ============================================ */}

        {project.liveCampaigns.metaAds.adSets?.length > 0 && (
          <motion.div
            className="adsets-wrapper"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <div className="section-title">
              <h2>Meta Ads Performance</h2>

              <p>Audience testing through three live Meta Ad Sets.</p>
            </div>

            <Row className="g-4">
              {project.liveCampaigns.metaAds.adSets.map((adset, index) => (
                <Col lg={4} key={index}>
                  <div className="adset-card">
                    <div className="adset-status">Featured</div>{" "}
                    <h3>{adset.name}</h3>
                    <div className="adset-grid">
                      <div>
                        <small>Leads</small>

                        <strong>{adset.leads}</strong>
                      </div>

                      <div>
                        <small>Reach</small>

                        <strong>{adset.reach}</strong>
                      </div>

                      <div>
                        <small>Impressions</small>

                        <strong>{adset.impressions}</strong>
                      </div>

                      <div>
                        <small>Spend</small>

                        <strong>{adset.spend}</strong>
                      </div>

                      <div>
                        <small>Cost / Lead</small>

                        <strong>{adset.costPerLead}</strong>
                      </div>
                    </div>
                    <p>{adset.summary}</p>
                    <a
                      className="adset-report-btn"
                      href={adset.report}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Download size={18} />
                      <span>Download Report</span>
                    </a>
                  </div>
                </Col>
              ))}
            </Row>
          </motion.div>
        )}
      </Container>
    </section>
  );
};

export default LiveCampaigns;
