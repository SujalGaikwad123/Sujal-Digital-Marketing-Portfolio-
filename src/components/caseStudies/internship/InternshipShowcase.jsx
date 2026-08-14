import { useState, useEffect } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, ImageIcon } from "lucide-react";

import "./InternshipShowcase.scss";

const tabs = [
  {
    id: "social",
    label: "Social Media",
  },
  {
    id: "reels",
    label: "Reels",
  },
  {
    id: "meta",
    label: "Meta Ads",
  },
  {
    id: "google",
    label: "Google Ads Competitor Research",
  },
];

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

const InternshipShowcase = ({ project }) => {
  const [activeTab, setActiveTab] = useState("social");

  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [campaignImage, setCampaignImage] = useState(null);


  const gallery = project?.showcase?.[activeTab] || [];


  const isVideo = (file) => {
    if (!file) return false;

    return /\.(mp4|webm|ogg)$/i.test(file);
  };


  const openCampaign = (campaign) => {
    setSelectedCampaign(campaign);
  };


  const closeCampaign = () => {
    setSelectedCampaign(null);
  };


  const openCampaignImage = (image) => {
    setCampaignImage(image);
  };


  const closeCampaignImage = () => {
    setCampaignImage(null);
  };


  // ======================================================
  // HOOK — MUST BE BEFORE ANY CONDITIONAL RETURN
  // ======================================================

  useEffect(() => {
    if (selectedItem || selectedCampaign || campaignImage) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [
    selectedItem,
    selectedCampaign,
    campaignImage,
  ]);


  // ======================================================
  // NOW IT IS SAFE TO RETURN CONDITIONALLY
  // ======================================================

  if (project?.slug === "digital-trainee-live-performance-marketing") {
    return null;
  }

  return (
    <section className="internship-showcase">
      <Container>
        <motion.div
          className="showcase-heading"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <span>Portfolio Showcase</span>

          <h2>My Internship Work</h2>

          <p>
            A collection of creatives, campaigns, research, reels and marketing
            assets created throughout my internship.
          </p>
        </motion.div>

        <div className="showcase-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={activeTab === tab.id ? "active" : ""}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <Row className="g-4">
          {gallery.length === 0 ? (
            <Col lg={12}>
              <div className="empty-gallery">
                <ImageIcon size={70} strokeWidth={1.4} />

                <h3>No Showcase Available</h3>

                <p>Showcase items for this category will be added soon.</p>
              </div>
            </Col>
          ) : activeTab === "meta" || activeTab === "google" ? (
            gallery.map((campaign, index) => (
              <Col lg={6} key={campaign.id}>
                <motion.div
                  className="showcase-card"
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.1,
                  }}
                >
                  <div className="showcase-image">
                    <img src={campaign.cover} alt={campaign.title} />

                    <div className="showcase-overlay">
                      <Button
                        variant="light"
                        onClick={() => openCampaign(campaign)}
                      >
                        <Eye size={18} />
                        View Campaign
                      </Button>
                    </div>
                  </div>

                  <div className="showcase-content">
                    <h3>{campaign.title}</h3>

                    <p>{campaign.description}</p>

                    <div className="showcase-meta">
                      <div>
                        <small>Platform</small>

                        <strong>{campaign.platform}</strong>
                      </div>

                      <div>
                        <small>Tool</small>

                        <strong>{campaign.tool}</strong>
                      </div>

                      <div>
                        <small>Screens</small>

                        <strong>{campaign.screenshots.length}</strong>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </Col>
            ))
          ) : (
            gallery.map((item, index) => (
              <Col lg={4} md={6} key={index}>
                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.08,
                  }}
                  className="showcase-card"
                >
                  <div className="showcase-image">
                    {isVideo(item.image) ? (
                      <video src={item.image} muted playsInline />
                    ) : (
                      <img src={item.image} alt={item.title} />
                    )}

                    <div className="showcase-overlay">
                      <Button
                        variant="light"
                        onClick={() => setSelectedItem(item)}
                      >
                        <Eye size={18} />
                        Preview
                      </Button>
                    </div>
                  </div>

                  <div className="showcase-content">
                    <h3>{item.title}</h3>

                    <p>{item.description}</p>

                    <div className="showcase-meta">
                      {item.platform && (
                        <div>
                          <small>Platform</small>

                          <strong>{item.platform}</strong>
                        </div>
                      )}

                      {item.tool && (
                        <div>
                          <small>Tool</small>

                          <strong>{item.tool}</strong>
                        </div>
                      )}

                      {item.objective && (
                        <div>
                          <small>Objective</small>

                          <strong>{item.objective}</strong>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              </Col>
            ))
          )}
        </Row>

        <AnimatePresence>
          {selectedCampaign && (
            <motion.div
              className="campaign-modal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeCampaign}
            >
              <motion.div
                className="campaign-container"
                initial={{ scale: 0.96, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.96, opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={(e) => e.stopPropagation()}
              >
                <button className="campaign-close" onClick={closeCampaign}>
                  ✕
                </button>

                {/* LEFT SIDEBAR */}

                <aside className="campaign-sidebar">
                  <span className="campaign-badge">
                    {selectedCampaign.platform} Campaign
                  </span>
                  <h2>{selectedCampaign.title}</h2>

                  <p>{selectedCampaign.description}</p>

                  <div className="campaign-divider" />

                  <div className="campaign-info">
                    <div className="campaign-info-item">
                      <small>Objective</small>
                      <strong>{selectedCampaign.objective}</strong>
                    </div>

                    <div className="campaign-info-item">
                      <small>Platform</small>
                      <strong>{selectedCampaign.platform}</strong>
                    </div>

                    <div className="campaign-info-item">
                      <small>Tool</small>
                      <strong>{selectedCampaign.tool}</strong>
                    </div>

                    <div className="campaign-info-item">
                      <small>Screens</small>
                      <strong>{selectedCampaign.screenshots.length}</strong>
                    </div>
                  </div>
                </aside>

                {/* RIGHT GRID */}

                <div className="campaign-content">
                  <div className="campaign-grid">
                    {selectedCampaign.screenshots.map((shot, index) => (
                      <div key={index} className="campaign-card">
                        <div
                          className="campaign-card-image"
                          onClick={() => openCampaignImage(shot)}
                        >
                          <img src={shot.image} alt={shot.title} />

                          <div className="campaign-overlay">
                            <Eye size={20} />
                            Preview
                          </div>
                        </div>

                        <div className="campaign-card-content">
                          <div className="campaign-step">
                            {String(index + 1).padStart(2, "0")}
                          </div>

                          <h4>{shot.title}</h4>

                          <p>
                            {shot.description ||
                              `Configuration screen showing campaign setup and optimization inside ${selectedCampaign.tool}.`}
                          </p>
                          <Button onClick={() => openCampaignImage(shot)}>
                            View Full Image
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Image Preview */}

        <AnimatePresence>
          {selectedItem && (
            <motion.div
              className="showcase-modal"
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              exit={{
                opacity: 0,
              }}
              onClick={() => setSelectedItem(null)}
            >
              <motion.div
                className="showcase-modal-content"
                initial={{
                  scale: 0.9,
                  y: 40,
                }}
                animate={{
                  scale: 1,
                  y: 0,
                }}
                exit={{
                  scale: 0.9,
                  opacity: 0,
                }}
                transition={{
                  duration: 0.3,
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  className="close-modal"
                  onClick={() => setSelectedItem(null)}
                >
                  ✕
                </button>

                {isVideo(selectedItem.image) ? (
                  <video
                    src={selectedItem.image}
                    controls
                    autoPlay
                    playsInline
                    className="showcase-video"
                  />
                ) : (
                  <img src={selectedItem.image} alt={selectedItem.title} />
                )}

                <div className="modal-details">
                  <h3>{selectedItem.title}</h3>

                  <p>{selectedItem.description}</p>

                  <div className="modal-info">
                    {selectedItem.platform && (
                      <span>
                        <strong>Platform:</strong> {selectedItem.platform}
                      </span>
                    )}

                    {selectedItem.tool && (
                      <span>
                        <strong>Tool:</strong> {selectedItem.tool}
                      </span>
                    )}

                    {selectedItem.objective && (
                      <span>
                        <strong>Objective:</strong> {selectedItem.objective}
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {campaignImage && (
            <motion.div
              className="showcase-modal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeCampaignImage}
            >
              <motion.div
                className="showcase-modal-content image-viewer"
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
                onClick={(e) => e.stopPropagation()}
              >
                <button className="close-modal" onClick={closeCampaignImage}>
                  ✕
                </button>

                <img src={campaignImage.image} alt={campaignImage.title} />

                <div className="modal-details">
                  <h3>{campaignImage.title}</h3>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </section>
  );
};

export default InternshipShowcase;
