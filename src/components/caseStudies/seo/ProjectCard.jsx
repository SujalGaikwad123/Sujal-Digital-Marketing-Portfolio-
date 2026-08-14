import React from "react";

import {
  useNavigate,
} from "react-router-dom";

import {
  ArrowRight,
  ExternalLink,
  Search,
  CheckCircle2,
  CalendarDays,
  FileText,
  Target,
  Globe2,
  Sparkles,
} from "lucide-react";

import styles from "./ProjectCard.module.scss";


// ============================================================
// SEO PROJECT CARD
// Horizontal SEO Case Study Card
// ============================================================

const ProjectCard = ({
  campaign,
  index = 0,
}) => {

  const navigate = useNavigate();


  // ==========================================================
  // SAFETY CHECK
  // ==========================================================

  if (!campaign) {
    return null;
  }


  // ==========================================================
  // PROJECT DATA
  // ==========================================================

  const {
    slug,
    title,
    subtitle,
    business,
    duration,
    platform,
    heroImage,
    liveUrl,
    keywordResearch,
    details = [],
    objectives = [],
    tools = [],
  } = campaign;


  // ==========================================================
  // PRIMARY KEYWORD
  // ==========================================================

  const primaryKeyword =
    keywordResearch?.primaryKeyword ||
    "SEO Focus Keyword";


  // ==========================================================
  // SEARCH INTENT
  // ==========================================================

  const searchIntent =
    keywordResearch?.searchIntent ||
    "Informational";


  // ==========================================================
  // PROJECT TYPE
  // ==========================================================

  const projectType =
    details.find(
      (item) =>
        item.label === "Project Type"
    )?.value ||
    "SEO Project";


  // ==========================================================
  // SEO PLUGIN
  // ==========================================================

  const seoPlugin =
    details.find(
      (item) =>
        item.label === "SEO Plugin"
    )?.value ||
    "Yoast SEO";


  // ==========================================================
  // TAGS
  // ==========================================================

  const tags = [
    "On-Page SEO",
    "Content SEO",
    platform,
    seoPlugin,
  ].filter(Boolean);


  // ==========================================================
  // PROJECT HIGHLIGHTS
  //
  // Uses actual project objectives from seo.js.
  // Only first 4 are shown on category card.
  // ==========================================================

  const highlights =
    objectives
      .slice(0, 4)
      .map((item) => item.title);


  // ==========================================================
  // FALLBACK HIGHLIGHTS
  // ==========================================================

  const fallbackHighlights = [
    "Keyword Research",
    "Content Optimization",
    "On-Page Optimization",
    "SEO Performance Tracking",
  ];


  const projectHighlights =
    highlights.length > 0
      ? highlights
      : fallbackHighlights;


  // ==========================================================
  // CASE STUDY NAVIGATION
  // ==========================================================

  const handleCaseStudy = () => {

    if (!slug) {
      return;
    }

    navigate(
      `/case-studies/seo/${slug}`
    );

  };


  // ==========================================================
  // LIVE ARTICLE
  // ==========================================================

  const handleLiveArticle = () => {

    if (!liveUrl) {
      return;
    }

    window.open(
      liveUrl,
      "_blank",
      "noopener,noreferrer"
    );

  };


  // ==========================================================
  // ALTERNATING LAYOUT
  //
  // Project 1 = image left
  // Project 2 = image right
  // Project 3 = image left
  // etc.
  // ==========================================================

  const isReversed =
    index % 2 !== 0;


  // ==========================================================
  // COMPONENT
  // ==========================================================

  return (

    <article
      className={`${styles.projectCard} ${
        isReversed
          ? styles.projectCardReversed
          : ""
      }`}
    >


      {/* ======================================================
          AMBIENT EFFECTS
      ====================================================== */}

      <div
        className={styles.cardGlow}
        aria-hidden="true"
      />

      <div
        className={styles.cardGrid}
        aria-hidden="true"
      />


      {/* ======================================================
          LEFT / RIGHT PROJECT VISUAL
      ====================================================== */}

      <div className={styles.visualColumn}>


        {/* ====================================================
            IMAGE FRAME
        ==================================================== */}

        <div className={styles.imageFrame}>

          <div className={styles.imageGlow} />


          <img
            src={heroImage}
            alt={`${title} SEO case study`}
            className={styles.projectImage}
          />


          {/* ==================================================
              IMAGE OVERLAY
          ================================================== */}

          <div className={styles.imageOverlay} />


          {/* ==================================================
              TOP IMAGE BADGE
          ================================================== */}

          <div className={styles.imageTopBadge}>

            <Search
              size={13}
              strokeWidth={2}
            />

            <span>
              SEO PROJECT
            </span>

          </div>


          {/* ==================================================
              IMAGE BOTTOM INFORMATION
          ================================================== */}

          <div className={styles.imageBottomContent}>

            <span className={styles.imageBusiness}>
              {business}
            </span>

            <span className={styles.imageProjectType}>
              {projectType}
            </span>

          </div>

        </div>


        {/* ====================================================
            PROJECT META
        ==================================================== */}

        <div className={styles.projectMeta}>


          <div className={styles.metaItem}>

            <CalendarDays
              size={14}
              strokeWidth={1.8}
            />

            <span>
              {duration || "SEO Project"}
            </span>

          </div>


          <div className={styles.metaDivider} />


          <div className={styles.metaItem}>

            <FileText
              size={14}
              strokeWidth={1.8}
            />

            <span>
              {keywordResearch?.contentType ||
                "SEO Content"}
            </span>

          </div>


          <div className={styles.metaDivider} />


          <div className={styles.metaItem}>

            <Globe2
              size={14}
              strokeWidth={1.8}
            />

            <span>
              {platform || "Web"}
            </span>

          </div>


        </div>


      </div>


      {/* ======================================================
          PROJECT CONTENT
      ====================================================== */}

      <div className={styles.contentColumn}>


        {/* ====================================================
            EYEBROW
        ==================================================== */}

        <div className={styles.eyebrowRow}>

          <div className={styles.caseStudyBadge}>

            <Sparkles
              size={13}
              strokeWidth={2}
            />

            <span>
              SEO CASE STUDY
            </span>

          </div>


          <div className={styles.projectNumber}>
            PROJECT {String(index + 1).padStart(2, "0")}
          </div>

        </div>


        {/* ====================================================
            TITLE
        ==================================================== */}

        <h2 className={styles.projectTitle}>
          {title}
        </h2>


        {/* ====================================================
            SUBTITLE
        ==================================================== */}

        <p className={styles.projectSubtitle}>
          {subtitle}
        </p>


        {/* ====================================================
            TAGS
        ==================================================== */}

        <div className={styles.tags}>

          {tags.map(
            (tag, tagIndex) => (

              <span
                className={styles.tag}
                key={`${tag}-${tagIndex}`}
              >
                {tag}
              </span>

            )
          )}

        </div>


        {/* ====================================================
            FOCUS KEYWORD
        ==================================================== */}

        <div className={styles.keywordBox}>

          <div className={styles.keywordIcon}>

            <Target
              size={18}
              strokeWidth={1.9}
            />

          </div>


          <div className={styles.keywordContent}>

            <span className={styles.keywordLabel}>
              FOCUS KEYWORD
            </span>

            <strong className={styles.keywordValue}>
              {primaryKeyword}
            </strong>

          </div>


          <div className={styles.intentBadge}>

            <span className={styles.intentDot} />

            {searchIntent}

          </div>

        </div>


        {/* ====================================================
            PROJECT HIGHLIGHTS
        ==================================================== */}

        <div className={styles.highlights}>

          {projectHighlights.map(
            (highlight, highlightIndex) => (

              <div
                className={styles.highlightItem}
                key={`${highlight}-${highlightIndex}`}
              >

                <div className={styles.checkIcon}>

                  <CheckCircle2
                    size={15}
                    strokeWidth={2}
                  />

                </div>

                <span>
                  {highlight}
                </span>

              </div>

            )
          )}

        </div>


        {/* ====================================================
            ACTION BUTTONS
        ==================================================== */}

        <div className={styles.actions}>


          {/* ==================================================
              VIEW CASE STUDY
          ================================================== */}

          <button
            type="button"
            className={styles.primaryButton}
            onClick={handleCaseStudy}
          >

            <span>
              View Case Study
            </span>

            <ArrowRight
              size={17}
              strokeWidth={2}
            />

          </button>


          {/* ==================================================
              LIVE ARTICLE
          ================================================== */}

          {liveUrl && (

            <button
              type="button"
              className={styles.secondaryButton}
              onClick={handleLiveArticle}
            >

              <span>
                View Live Article
              </span>

              <ExternalLink
                size={15}
                strokeWidth={1.9}
              />

            </button>

          )}


        </div>


      </div>


    </article>

  );

};


export default ProjectCard;