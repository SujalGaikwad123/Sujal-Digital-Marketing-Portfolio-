import { useState } from "react";

import { Container, Row, Col, Badge, Button } from "react-bootstrap";
import { motion } from "framer-motion";

import {
  Trophy,
  TrendingUp,
  Target,
  MousePointerClick,
  Wallet,
  Coins,
  Download,
  ExternalLink,
  Sparkles,
  CheckCircle2,
  CircleDollarSign,
} from "lucide-react";

import "./GoogleAdsSuccess.scss";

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

const GoogleAdsSuccess = ({ project }) => {
  if (!project.liveCampaigns?.googleAds) return null;

  const campaign = project.liveCampaigns.googleAds;

  const performance = project.campaignPerformance.googleAds;

  const [previewImage, setPreviewImage] = useState(null);

  return (
    <section className="google-success">
      <Container>
        {/* ===========================
Section Heading
=========================== */}

        <motion.div
          className="success-heading"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <div className="success-badge">Featured Campaign</div>

          <h2>Google Ads Success Story</h2>

          <p>
            This campaign became one of my strongest internship achievements. I
            planned, launched and optimized a live Google Ads Demand Gen
            Campaign using a real advertising budget while generating qualified
            conversions through continuous campaign optimization.
          </p>
        </motion.div>

        {/* ===========================
Achievement Banner
=========================== */}

        <motion.div
          className="achievement-banner"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <div className="achievement-icon">
            <Trophy />
          </div>

          <div className="achievement-content">
            <span>TOP PERFORMING LIVE CAMPAIGN</span>

            <h3>
              One of the Best Performing Google Ads Campaigns Executed During My
              Internship
            </h3>

            <p>
              Successfully planned, launched and optimized a live Google Demand
              Gen campaign that generated qualified conversions while
              maintaining an efficient advertising cost.
            </p>
          </div>
        </motion.div>

        {/* ===========================
Featured Card
=========================== */}

        <motion.div
          className="featured-campaign"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <Row className="align-items-center">
            <Col lg={8}>
              <div className="campaign-info">
                <Badge bg="success">{campaign.status}</Badge>

                <h3>{campaign.title}</h3>

                <p>{campaign.description}</p>

                <div className="campaign-tags">
                  <span>Demand Gen</span>

                  <span>Lead Generation</span>

                  <span>Google Ads</span>

                  <span>Live Budget</span>
                </div>
              </div>
            </Col>

            <Col lg={4}>
              <div className="campaign-overview">
                <div className="overview-item">
                  <span>Daily Budget</span>

                  <strong>{campaign.overview.budget}</strong>
                </div>

                <div className="overview-item">
                  <span>Bidding</span>

                  <strong>{campaign.overview.bidding}</strong>
                </div>

                <div className="overview-item">
                  <span>Objective</span>

                  <strong>{campaign.objective}</strong>
                </div>

                <div className="overview-item">
                  <span>Campaign Type</span>

                  <strong>{campaign.campaignType}</strong>
                </div>
              </div>
            </Col>
          </Row>

          <div className="featured-actions">
            <Button
              onClick={() =>
                document.getElementById("google-dashboard")?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                })
              }
            >
              <ExternalLink size={18} />
              View Campaign Dashboard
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
        </motion.div>
        {/* ===========================
Performance KPIs
=========================== */}

        <motion.div
          className="kpi-heading"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <Sparkles size={20} />

          <h3>Campaign Performance</h3>

          <p>Key performance indicators achieved during the live campaign.</p>
        </motion.div>

        <Row className="g-4">
          {performance.kpis.map((item, index) => {
            const icons = {
              eye: <TrendingUp />,

              mouse: <MousePointerClick />,

              chart: <TrendingUp />,

              wallet: <Wallet />,

              target: <Target />,

              coins: <Coins />,
            };

            return (
              <Col lg={4} md={6} key={index}>
                <motion.div
                  className="kpi-card"
                  variants={fadeUp}
                  transition={{
                    delay: index * 0.08,
                  }}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                >
                  <div className="kpi-icon">{icons[item.icon]}</div>

                  <h2>{item.value}</h2>

                  <span>{item.label}</span>
                </motion.div>
              </Col>
            );
          })}
        </Row>
        {/* ===========================================
Dashboard Showcase
=========================================== */}

        <motion.div
          id="google-dashboard"
          className="dashboard-showcase"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <div className="dashboard-header">
            <div className="dashboard-header-left">
              <span className="section-label">Live Dashboard</span>

              <h2>Google Ads Performance Dashboard</h2>

              <p>
                Performance dashboard captured directly from the live
                campaign...
              </p>
            </div>

            <Button className="dashboard-report-btn">
              <Download size={18} />
              Download Report
            </Button>
          </div>

          <div
            className="dashboard-image"
            onClick={() =>
              setPreviewImage(
                campaign.screenshots.find((img) => img.id === "ga-06")?.image,
              )
            }
          >
            <img
              src={
                campaign.screenshots.find((img) => img.id === "ga-06")?.image
              }
              alt="Google Ads Dashboard"
            />

            <div className="dashboard-overlay">
              <ExternalLink size={40} />

              <span>Click to View Full Screenshot</span>
            </div>
          </div>
        </motion.div>

        {/* ===========================================
Campaign Highlights
=========================================== */}

        <motion.div
          className="campaign-highlights"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <div className="section-title">
            <h3>Why This Campaign Was Successful</h3>

            <p>Key activities performed throughout the campaign lifecycle.</p>
          </div>

          <Row className="g-4">
            {campaign.highlights.map((item, index) => (
              <Col lg={4} md={6} key={index}>
                <motion.div
                  className="highlight-card"
                  variants={fadeUp}
                  transition={{
                    delay: index * 0.08,
                  }}
                >
                  <div className="highlight-icon">
                    <Trophy />
                  </div>

                  <p>{item}</p>
                </motion.div>
              </Col>
            ))}
          </Row>
        </motion.div>

        {/* ===========================================
Achievement Section
=========================================== */}

        <motion.div
          className="campaign-achievement"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <div className="achievement-left">
            <span>FEATURED RESULT</span>

            <h2>98</h2>

            <h3>Qualified Conversions</h3>

            <p>
              Generated through a live Google Ads Demand Gen Campaign executed
              with a real advertising budget.
            </p>
          </div>

          <div className="achievement-right">
            <div className="achievement-grid">
              <div>
                <h4>₹10.38</h4>

                <span>Cost / Conversion</span>
              </div>

              <div>
                <h4>4.01%</h4>

                <span>CTR</span>
              </div>

              <div>
                <h4>₹3.02</h4>

                <span>Average CPC</span>
              </div>

              <div>
                <h4>337</h4>

                <span>Qualified Clicks</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ===========================================
Campaign Gallery
=========================================== */}

        <motion.div
          className="campaign-gallery"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <div className="section-title">
            <h3>Campaign Journey</h3>

            <p>Complete workflow from planning to campaign launch.</p>
          </div>

          <Row className="g-4">
            {campaign.screenshots.map((item, index) => (
              <Col lg={4} md={6} key={item.id}>
                <motion.div
                  className="gallery-card"
                  variants={fadeUp}
                  transition={{
                    delay: index * 0.08,
                  }}
                >
                  <div
                    className="gallery-image"
                    onClick={() => setPreviewImage(item.image)}
                  >
                    <img src={item.image} alt={item.title} />

                    <div className="gallery-overlay">
                      <ExternalLink />
                    </div>
                  </div>

                  <div className="gallery-content">
                    <h4>{item.title}</h4>

                    <p>{item.description}</p>
                  </div>
                </motion.div>
              </Col>
            ))}
          </Row>
        </motion.div>

        {/* ===========================================
Campaign Insights
=========================================== */}

        <motion.div
          className="campaign-insights"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <div className="section-title">
            <span className="section-label">GOOGLE ADS INSIGHTS</span>

            <h2>Optimization Highlights</h2>

            <p>
              Key optimization strategies that contributed to the campaign's
              strong performance.
            </p>
          </div>

          <Row className="g-4">
            {campaign.insights.map((item, index) => (
              <Col lg={6} key={index}>
                <motion.div
                  className="insight-card"
                  variants={fadeUp}
                  transition={{
                    delay: index * 0.08,
                  }}
                >
                  <div className="insight-number">
                    <CheckCircle2 size={22} />
                  </div>
                  <div>
                    <p>{item}</p>
                  </div>
                </motion.div>
              </Col>
            ))}
          </Row>
        </motion.div>

        {/* ===========================================
Campaign Evidence
=========================================== */}

        <motion.div
          className="campaign-evidence"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <div className="section-title">
            <span className="section-label">PERFORMANCE VALIDATION</span>

            <h2>Campaign Performance Evidence</h2>

            <p>
              The following screenshots are captured directly from Google Ads
              and demonstrate that this campaign was identified as one of the
              top contributors to overall account performance. They also
              document the optimization decisions made during the campaign
              lifecycle.
            </p>
          </div>

          <Row className="g-4">
            {[
              {
                title: "Campaign Performance Validation",
                image: campaign.evidence.performance,
              },

              {
                title: "Optimization History",
                image: campaign.evidence.optimization,
              },
            ].map((item, index) => (
              <Col lg={5} md={6} key={index}>
                <motion.div
                  className="evidence-card"
                  variants={fadeUp}
                  transition={{ delay: index * 0.08 }}
                >
                  <div
                    className="evidence-image"
                    onClick={() => setPreviewImage(item.image)}
                  >
                    <img src={item.image} alt={item.title} />

                    <div className="gallery-overlay">
                      <ExternalLink />
                    </div>
                  </div>

                  <div className="evidence-content">
                    <h4>{item.title}</h4>

                    <p>{item.description}</p>
                  </div>
                </motion.div>
              </Col>
            ))}
          </Row>
        </motion.div>

        {/* ===========================================
Professional Report
=========================================== */}

        <motion.div
          className="report-section"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <Row className="align-items-center">
            <Col lg={8}>
              <div className="report-content">
                <Badge>Documentation</Badge>

                <h3>Professional Google Ads Campaign Report</h3>

                <p>
                  A complete report containing campaign planning, audience
                  targeting, optimization strategy, performance metrics,
                  dashboard screenshots, campaign analysis and actionable
                  recommendations.
                </p>

                <ul>
                  <li>Campaign Planning</li>

                  <li>Audience Research</li>

                  <li>Performance Dashboard</li>

                  <li>Campaign KPIs</li>

                  <li>Optimization Insights</li>

                  <li>Business Recommendations</li>
                </ul>
              </div>
            </Col>

            <Col lg={4}>
              <div className="report-download">
                <Button
                  className="dashboard-report-btn"
                  href={campaign.report.file}
                  target="_blank"
                >
                  <Download size={18} />
                  <span>Download Report</span>
                </Button>
              </div>
            </Col>
          </Row>
        </motion.div>

        {/* ===========================================
Final Achievement
=========================================== */}

        <motion.div
          className="final-achievement"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <div className="achievement-badge">
            <Trophy />
          </div>

          <h2>
            Successfully Executed a High-Performing Google Ads Demand Gen
            Campaign
          </h2>

          <p>
            From campaign planning and audience targeting to optimization,
            reporting and performance analysis, this project demonstrates
            practical experience managing real Google Ads campaigns using a live
            advertising budget.
          </p>

          <div className="achievement-tags">
            <span>Google Ads</span>

            <span>Demand Gen</span>

            <span>Lead Generation</span>

            <span>Performance Marketing</span>

            <span>Campaign Optimization</span>

            <span>Analytics</span>
          </div>
        </motion.div>

        {previewImage && (
          <div
            className="image-preview-modal"
            onClick={() => setPreviewImage(null)}
          >
            <div
              className="image-preview-content"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="image-preview-close"
                onClick={() => setPreviewImage(null)}
              >
                ✕
              </button>

              <img src={previewImage} alt="Campaign Preview" />
            </div>
          </div>
        )}
      </Container>
    </section>
  );
};

export default GoogleAdsSuccess;
