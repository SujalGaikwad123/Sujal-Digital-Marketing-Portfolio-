import { useParams, useNavigate } from "react-router-dom";
import { Container, Row, Col, Button } from "react-bootstrap";
import { ArrowLeft } from "lucide-react";

// ======================================================
// CASE STUDY CARDS
// ======================================================

import CampaignCard from "../components/caseStudies/CampaignCard";
import ProjectCard from "../components/caseStudies/seo/ProjectCard";

// ======================================================
// CASE STUDY DATA
// ======================================================

import { googleAds } from "../data/googleAds";
import { metaAds } from "../data/metaAds"; // Change to: import metaAds from "../data/metaAds"; if using default export
import seo from "../data/seo";
import { analytics } from "../data/analytics";
import { linkedinAds } from "../data/linkedinAds";
import { emailMarketing } from "../data/emailMarketing";
import { internshipProjects } from "../data/internshipProjects";

// ======================================================
// CATEGORY PAGE
// ======================================================

const CategoryPage = () => {
  const { category } = useParams();
  const navigate = useNavigate();

  // ====================================================
  // CATEGORY CONFIGURATION
  // ====================================================

  const categories = {
    "google-ads": {
      title: "Google Ads Campaigns",
      description:
        "Explore Search, Display, Video, App and Performance Max campaigns.",
      campaigns: googleAds,
    },

    "meta-ads": {
      title: "Meta Ads Campaigns",
      description:
        "Lead Generation, Awareness and Sales Campaigns.",
      campaigns: metaAds,
    },

    "linkedin-ads": {
      title: "LinkedIn Ads Campaigns",
      description:
        "Explore Brand Awareness, Lead Generation and Recruitment campaigns.",
      campaigns: linkedinAds,
    },

    "email-marketing": {
      title: "Email Marketing Campaigns",
      description:
        "Email Campaigns, Blog Promotion, Automation and Newsletter Marketing.",
      campaigns: emailMarketing,
    },

    seo: {
      title: "SEO Projects",
      description:
        "Technical SEO, On Page SEO, Local SEO and Keyword Research.",
      campaigns: seo,
    },

    analytics: {
      title: "Analytics Reports",
      description:
        "Google Analytics 4 and Google Search Console Reports.",
      campaigns: analytics,
    },

    "internship-projects": {
      title: "Internship Projects",
      description:
        "Real-world internship projects covering Social Media Marketing, Meta Ads, Google Ads, SEO, Content Marketing and Digital Strategy.",
      campaigns: internshipProjects,
    },
  };

  // ====================================================
  // CURRENT CATEGORY
  // ====================================================

  const currentCategory = categories[category];

  // ====================================================
  // SEO CATEGORY
  // ====================================================

  const isSEOCategory = category === "seo";

  // ====================================================
  // CATEGORY NOT FOUND
  // ====================================================

  if (!currentCategory) {
    return (
      <section className="category-page py-5">
        <Container>
          <h2 className="text-center mt-5">
            Category Not Found
          </h2>
        </Container>
      </section>
    );
  }

  // ====================================================
  // BACK TO PORTFOLIO
  // ====================================================

  const handleBackToPortfolio = () => {
    navigate("/");

    setTimeout(() => {
      document
        .getElementById("my-work")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
    }, 100);
  };

  // ====================================================
  // COMPONENT
  // ====================================================

  return (
    <section
      className={`category-page py-5 ${
        isSEOCategory ? "seo-category-page" : ""
      }`}
    >
      <Container>

        {/* ==================================================
            BACK BUTTON
        ================================================== */}

        <div className="mb-4">
          <Button
            variant="link"
            className="p-0 d-inline-flex align-items-center gap-2 text-decoration-none"
            onClick={handleBackToPortfolio}
            style={{
              color: "#A78BFA",
              fontWeight: "600",
              fontSize: "15px",
            }}
          >
            <ArrowLeft size={18} />
            Back to My Work
          </Button>
        </div>

        {/* ==================================================
            CATEGORY HEADER
        ================================================== */}

        <div className="text-center mb-5">

          {/* SEO CASE STUDY BADGE */}

          {isSEOCategory && (
            <div className="seo-category-badge">
              CASE STUDIES
            </div>
          )}

          {/* CATEGORY TITLE */}

          <h1>
            {currentCategory.title}
          </h1>

          {/* CATEGORY DESCRIPTION */}

          <p>
            {currentCategory.description}
          </p>

          {/* SEO HEADER LINE */}

          {isSEOCategory && (
            <div className="seo-category-header-line" />
          )}

        </div>

        {/* ==================================================
            SEO PROJECTS
            CUSTOM HORIZONTAL PROJECT CARDS
        ================================================== */}

        {isSEOCategory ? (
          <div className="seo-projects-list">

            {currentCategory.campaigns.length > 0 ? (
              currentCategory.campaigns.map(
                (campaign, index) => (
                  <ProjectCard
                    key={campaign.id}
                    campaign={campaign}
                    index={index}
                  />
                )
              )
            ) : (
              <div className="text-center py-5">

                <h4>
                  No SEO projects added yet.
                </h4>

                <p>
                  SEO case studies will be added soon.
                </p>

              </div>
            )}

          </div>
        ) : (

          /* ==================================================
             OTHER CATEGORIES
             EXISTING CAMPAIGN CARD DESIGN
          ================================================== */

          <Row>

            {currentCategory.campaigns.length > 0 ? (
              currentCategory.campaigns.map(
                (campaign) => (
                  <Col
                    lg={4}
                    md={6}
                    sm={12}
                    key={campaign.id}
                    className="mb-4"
                  >
                    <CampaignCard
                      campaign={campaign}
                      category={category}
                    />
                  </Col>
                )
              )
            ) : (
              <Col>

                <div className="text-center py-5">

                  <h4>
                    No projects added yet.
                  </h4>

                  <p>
                    This category will be updated soon.
                  </p>

                </div>

              </Col>
            )}

          </Row>
        )}

      </Container>
    </section>
  );
};

export default CategoryPage;