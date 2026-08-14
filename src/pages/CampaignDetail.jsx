import { useParams, useNavigate } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import { Card, Image, Text, Title, Badge, Button } from "@mantine/core";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { googleAds } from "../data/googleAds";
import { metaAds } from "../data/metaAds";
import { linkedinAds } from "../data/linkedinAds";
import { emailMarketing } from "../data/emailMarketing";
import seo from "../data/seo";
import { analytics } from "../data/analytics";

import Hero from "../components/caseStudies/campaign/Hero";
import Overview from "../components/caseStudies/campaign/Overview";
import Strategy from "../components/caseStudies/campaign/Strategy";
import CampaignStructure from "../components/caseStudies/campaign/CampaignStructure";
import Gallery from "../components/caseStudies/campaign/Gallery";
import Learnings from "../components/caseStudies/campaign/Learning";
import Details from "../components/caseStudies/campaign/Details";
import Process from "../components/caseStudies/campaign/Process";
import Tools from "../components/caseStudies/campaign/Tools";

import ProjectSections from "../components/caseStudies/ProjectsSections";

import InternshipDetail from "./InternshipDetail";

/* ======================================================
   Animations
====================================================== */

const pageVariants = {
  hidden: {
    opacity: 0,
  },

  visible: {
    opacity: 1,

    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.15,
    },
  },
};

const sectionVariants = {
  hidden: {
    opacity: 0,
    y: 40,
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

/* ======================================================
   Campaign Selection Card
====================================================== */

const SubCampaignCard = ({
  campaign,
  category,
}) => {
  const image =
    campaign.heroImage ||
    campaign.coverImage ||
    campaign.hero?.image;

  return (
    <Card
      radius="xl"
      withBorder
      padding={0}
      className="campaign-card"
      style={{
        height: "100%",
        overflow: "hidden",
      }}
    >
      {/* Image */}

      <Card.Section className="campaign-card-image">
        <Image
          src={image}
          alt={campaign.campaignName}
          height={230}
          fit="cover"
        />

        <div className="campaign-overlay"></div>

        <Badge
          className="campaign-type-badge"
          radius="xl"
          variant="filled"
        >
          {campaign.campaignType}
        </Badge>
      </Card.Section>

      {/* Content */}

      <div
        className="campaign-card-content"
        style={{
          padding: "24px",
          display: "flex",
          flexDirection: "column",
          height: "calc(100% - 230px)",
        }}
      >
        <Text
          size="sm"
          c="dimmed"
          fw={500}
          mb={6}
        >
          {campaign.business}
        </Text>

        <Title
          order={3}
          className="campaign-title"
          mb="sm"
        >
          {campaign.campaignName}
        </Title>

        <Text
          c="dimmed"
          size="sm"
          className="campaign-subtitle"
          mb="lg"
        >
          {campaign.subtitle}
        </Text>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "8px",
            marginBottom: "24px",
          }}
        >
          {campaign.tags?.slice(0, 4).map((tag) => (
            <Badge
              key={tag}
              variant="light"
              radius="xl"
              size="sm"
            >
              {tag}
            </Badge>
          ))}
        </div>

        <Button
          component="a"
          href={`/case-studies/${category}/${campaign.slug}`}
          fullWidth
          radius="md"
          size="md"
          className="campaign-btn"
          style={{
            marginTop: "auto",
          }}
        >
          Explore Campaign →
        </Button>
      </div>
    </Card>
  );
};

/* ======================================================
   Campaign Detail
====================================================== */

const CampaignDetail = () => {
  const { category, slug } = useParams();

  const navigate = useNavigate();

  /* ===================================================
     Internship Projects
  =================================================== */

  if (category === "internship-projects") {
    return <InternshipDetail />;
  }

  /* ===================================================
     Campaign Data
  =================================================== */

  const campaignData = {
    "google-ads": googleAds,

    "meta-ads": metaAds,

    "linkedin-ads": linkedinAds,

    "email-marketing": emailMarketing,

    seo,

    analytics,
  };

  const campaigns = campaignData[category];

  if (!campaigns) {
    return null;
  }

  /* ===================================================
     Find Top-Level Project
  =================================================== */

  const parentProject = campaigns.find(
    (item) => item.slug === slug
  );

  /* ===================================================
     Find Nested Campaign
  =================================================== */

  let campaign = parentProject || null;

  let parentOfNestedCampaign = null;

  if (!campaign) {
    for (const project of campaigns) {
      if (
        Array.isArray(project.subCampaigns)
      ) {
        const nestedCampaign =
          project.subCampaigns.find(
            (item) => item.slug === slug
          );

        if (nestedCampaign) {
          campaign = nestedCampaign;
          parentOfNestedCampaign = project;
          break;
        }
      }
    }
  }

  /* ===================================================
     Campaign Not Found
  =================================================== */

  if (!campaign) {
    return null;
  }

  /* ===================================================
     MULTI-CAMPAIGN PROJECT
     
     Example:
     
     SQ Digital
       ├── Campaign 1
       └── Campaign 2
  =================================================== */

  const hasSubCampaigns =
    Array.isArray(campaign.subCampaigns) &&
    campaign.subCampaigns.length > 0;

  if (hasSubCampaigns) {
    return (
      <motion.section
        className="campaign-detail py-5"
        variants={pageVariants}
        initial="hidden"
        animate="visible"
      >
        <Container>

          {/* ==========================================
              BACK TO CATEGORY
          ========================================== */}

          <motion.div
            variants={sectionVariants}
            style={{
              marginBottom: "2rem",
            }}
          >
            <button
              onClick={() =>
                navigate(`/case-studies/${category}`)
              }
              style={{
                background: "none",
                border: "none",
                color: "#94a3b8",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                fontSize: "0.9rem",
                fontWeight: 500,
                padding: 0,
              }}
            >
              <ArrowLeft size={16} />

              Back to Google Ads Projects
            </button>
          </motion.div>

          {/* ==========================================
              PROJECT HEADER
          ========================================== */}

          <motion.div
            variants={sectionVariants}
            style={{
              textAlign: "center",
              marginBottom: "4rem",
            }}
          >
            <Badge
              size="lg"
              radius="xl"
              variant="light"
              color="green"
              mb="lg"
            >
              MULTI-CAMPAIGN PROJECT
            </Badge>

            <Title
              order={1}
              style={{
                color: "#fff",
                fontSize: "clamp(2.2rem, 5vw, 4rem)",
                fontWeight: 800,
                marginBottom: "1rem",
              }}
            >
              {campaign.business}
            </Title>

            <Text
              style={{
                color: "#94a3b8",
                fontSize: "1.1rem",
                maxWidth: "700px",
                margin: "0 auto",
                lineHeight: 1.8,
              }}
            >
              {campaign.subtitle}
            </Text>
          </motion.div>

          {/* ==========================================
              CAMPAIGN CARDS
          ========================================== */}

          <motion.div
            variants={sectionVariants}
          >
            <Row className="g-4">

              {campaign.subCampaigns.map(
                (subCampaign) => (
                  <Col
                    key={subCampaign.id || subCampaign.slug}
                    lg={6}
                    md={6}
                    sm={12}
                  >
                    <SubCampaignCard
                      campaign={subCampaign}
                      category={category}
                    />
                  </Col>
                )
              )}

            </Row>
          </motion.div>

        </Container>
      </motion.section>
    );
  }

  /* ===================================================
     CAMPAIGN NAVIGATION
  =================================================== */

  let navigationCampaigns = campaigns;

  /*
    If this is a nested VTX campaign,
    navigation should use its sibling campaigns.
  */

  if (parentOfNestedCampaign) {
    navigationCampaigns =
      parentOfNestedCampaign.subCampaigns;
  }

  const currentIndex =
    navigationCampaigns.findIndex(
      (item) => item.slug === slug
    );

  const previousCampaign =
    currentIndex > 0
      ? navigationCampaigns[currentIndex - 1]
      : null;

  const nextCampaign =
    currentIndex >= 0 &&
    currentIndex <
      navigationCampaigns.length - 1
      ? navigationCampaigns[currentIndex + 1]
      : null;

  /* ===================================================
     Back Navigation
  =================================================== */

  const handleBack = () => {
    if (parentOfNestedCampaign) {
      navigate(
        `/case-studies/${category}/${parentOfNestedCampaign.slug}`
      );

      return;
    }

    navigate(`/case-studies/${category}`);
  };

  /* ===================================================
     Next Campaign
  =================================================== */

  const handleNext = () => {
    if (!nextCampaign) {
      return;
    }

    navigate(
      `/case-studies/${category}/${nextCampaign.slug}`
    );
  };

  /* ===================================================
     NORMAL CAMPAIGN DETAIL
  =================================================== */

  return (
    <motion.section
      className="campaign-detail py-5"
      variants={pageVariants}
      initial="hidden"
      animate="visible"
    >
      <Container>

        {/* ==========================================
            HERO
        ========================================== */}

        <motion.div
          variants={sectionVariants}
        >
          <Hero
            campaign={campaign}
            previousCampaign={previousCampaign}
            nextCampaign={nextCampaign}
            onPrev={handleBack}
            onNext={
              nextCampaign
                ? handleNext
                : null
            }
          />
        </motion.div>

        {/* ==========================================
            OVERVIEW
        ========================================== */}

        <motion.div
          variants={sectionVariants}
        >
          <Overview campaign={campaign} />
        </motion.div>

        {/* ==========================================
            DETAILS
        ========================================== */}

        <motion.div
          variants={sectionVariants}
        >
          <Details campaign={campaign} />
        </motion.div>

        {/* ==========================================
            PROCESS
        ========================================== */}

        <motion.div
          variants={sectionVariants}
        >
          <Process campaign={campaign} />
        </motion.div>

        {/* ==========================================
            STRATEGY
        ========================================== */}

        {campaign.strategy?.length > 0 && (
          <motion.div
            variants={sectionVariants}
          >
            <Strategy campaign={campaign} />
          </motion.div>
        )}

        {/* ==========================================
            CAMPAIGN STRUCTURE
        ========================================== */}

        {campaign.campaignStructure?.length > 0 && (
          <motion.div
            variants={sectionVariants}
          >
            <CampaignStructure
              campaign={campaign}
            />
          </motion.div>
        )}

        {/* ==========================================
            TOOLS
        ========================================== */}

        <motion.div
          variants={sectionVariants}
        >
          <Tools campaign={campaign} />
        </motion.div>

        {/* ==========================================
            CUSTOM SECTIONS / GALLERY
        ========================================== */}

        <motion.div
          variants={sectionVariants}
        >
          {campaign.sections?.length > 0 ? (
            <ProjectSections
              campaign={campaign}
            />
          ) : (
            <Gallery
              campaign={campaign}
            />
          )}
        </motion.div>

        {/* ==========================================
            LEARNINGS
        ========================================== */}

        <motion.div
          variants={sectionVariants}
        >
          <Learnings campaign={campaign} />
        </motion.div>

      </Container>
    </motion.section>
  );
};

export default CampaignDetail;