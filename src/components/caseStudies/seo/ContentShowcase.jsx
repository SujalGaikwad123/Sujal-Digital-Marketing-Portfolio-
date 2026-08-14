import React from "react";
import { motion } from "framer-motion";

import {
  BookOpen,
  ExternalLink,
  FileText,
  ListChecks,
  HelpCircle,
  MousePointerClick,
  Image as ImageIcon,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

import styles from "./SEOCaseStudy.module.scss";


// ============================================================
// CONTENT SHOWCASE
// Section 07
// ============================================================

const ContentShowcase = ({ image, blogUrl }) => {

  // ==========================================================
  // CONTENT DATA
  // ==========================================================

  const contentHighlights = [
    {
      title: "Long-Form Content",
      description:
        "An in-depth article created to educate small businesses about using Instagram as a marketing channel.",
      icon: FileText,
    },

    {
      title: "Structured Strategy",
      description:
        "The article uses organized sections and actionable guidance to make the topic easier to understand and apply.",
      icon: ListChecks,
    },

    {
      title: "FAQ Section",
      description:
        "Relevant frequently asked questions were included to address common reader concerns around Instagram marketing.",
      icon: HelpCircle,
    },

    {
      title: "Conversion CTA",
      description:
        "The article concludes with a clear next step that connects informational content with the broader business objective.",
      icon: MousePointerClick,
    },
  ];


  // ==========================================================
  // ANIMATION
  // ==========================================================

  const containerVariants = {
    hidden: {
      opacity: 0,
    },

    show: {
      opacity: 1,

      transition: {
        staggerChildren: 0.08,
      },
    },
  };


  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 18,
    },

    show: {
      opacity: 1,
      y: 0,

      transition: {
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };


  // ==========================================================
  // OPEN BLOG
  // ==========================================================

  const handleOpenBlog = () => {

    if (!blogUrl) return;

    window.open(
      blogUrl,
      "_blank",
      "noopener,noreferrer"
    );

  };


  // ==========================================================
  // COMPONENT
  // ==========================================================

  return (
    <motion.div
      className={`${styles.seoCard} ${styles.contentShowcaseCard}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{
        once: true,
        amount: 0.12,
      }}
    >

      {/* ======================================================
          BACKGROUND EFFECTS
      ====================================================== */}

      <div className={styles.contentShowcaseGlow} />

      <div className={styles.contentShowcaseGlowSecondary} />


      {/* ======================================================
          HEADER
      ====================================================== */}

      <motion.div
        className={styles.sectionHeader}
        variants={itemVariants}
      >

        <span className={styles.sectionNumber}>
          07
        </span>


        <div className={styles.sectionIcon}>

          <BookOpen
            size={17}
            strokeWidth={2}
          />

        </div>


        <div>

          <h2 className={styles.sectionTitle}>
            Content Showcase
          </h2>

          <p className={styles.sectionDescription}>
            A visual look at the published SEO article and
            the content experience created for readers.
          </p>

        </div>

      </motion.div>


      {/* ======================================================
          MAIN SHOWCASE GRID
      ====================================================== */}

      <div className={styles.contentShowcaseGrid}>


        {/* ====================================================
            LEFT — BLOG PREVIEW
        ==================================================== */}

        <motion.div
          className={styles.blogPreviewShell}
          variants={itemVariants}
        >

          {/* Browser header */}

          <div className={styles.blogBrowserBar}>

            <div className={styles.blogBrowserDots}>

              <span />
              <span />
              <span />

            </div>


            <div className={styles.blogBrowserAddress}>

              <div className={styles.blogBrowserLock}>
                ●
              </div>

              <span>
                sqdigital.mydt.in
              </span>

            </div>


            <div className={styles.blogBrowserAction}>

              <ExternalLink
                size={12}
                strokeWidth={1.8}
              />

            </div>

          </div>


          {/* ==================================================
              BLOG SCREENSHOT
          ================================================== */}

          <div className={styles.blogScreenshotArea}>

            {image ? (

              <img
                src={image}
                alt="Instagram Marketing for Small Business in India blog preview"
                className={styles.blogScreenshot}
                loading="lazy"
              />

            ) : (

              <div className={styles.blogImagePlaceholder}>

                <div className={styles.blogPlaceholderIcon}>

                  <ImageIcon
                    size={28}
                    strokeWidth={1.5}
                  />

                </div>


                <strong>
                  Blog Preview
                </strong>


                <span>
                  Add your actual blog screenshot
                </span>

              </div>

            )}


            {/* Image overlay */}

            <div className={styles.blogScreenshotOverlay} />


            {/* Published badge */}

            <div className={styles.blogPublishedBadge}>

              <span className={styles.blogPublishedDot} />

              Published Article

            </div>


            {/* Open button */}

            {blogUrl && (

              <button
                type="button"
                className={styles.blogOpenButton}
                onClick={handleOpenBlog}
                aria-label="Open published blog article"
              >

                <span>
                  View Live Article
                </span>

                <ArrowUpRight
                  size={14}
                  strokeWidth={2}
                />

              </button>

            )}

          </div>


          {/* ==================================================
              BLOG PREVIEW FOOTER
          ================================================== */}

          <div className={styles.blogPreviewFooter}>

            <div className={styles.blogPreviewFooterLeft}>

              <div className={styles.blogPreviewFooterIcon}>

                <BookOpen
                  size={14}
                  strokeWidth={1.9}
                />

              </div>


              <div>

                <span className={styles.blogPreviewLabel}>
                  Published Blog
                </span>

                <strong className={styles.blogPreviewTitle}>
                  Instagram Marketing for Small Business in India
                </strong>

              </div>

            </div>


            <div className={styles.blogPreviewStatus}>

              <CheckCircle2
                size={12}
                strokeWidth={2}
              />

              Live

            </div>

          </div>

        </motion.div>


        {/* ====================================================
            RIGHT — CONTENT HIGHLIGHTS
        ==================================================== */}

        <motion.div
          className={styles.contentHighlightsPanel}
          variants={containerVariants}
        >

          {/* Header */}

          <motion.div
            className={styles.contentHighlightsHeader}
            variants={itemVariants}
          >

            <span className={styles.contentHighlightsEyebrow}>
              ARTICLE EXPERIENCE
            </span>

            <h3 className={styles.contentHighlightsHeading}>
              Built for Search & Readers
            </h3>

            <p className={styles.contentHighlightsIntro}>
              The article combines SEO-focused structure
              with useful, readable content designed around
              the informational needs of small businesses.
            </p>

          </motion.div>


          {/* Highlights */}

          <div className={styles.contentHighlightsList}>

            {contentHighlights.map((item, index) => {

              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  className={styles.contentHighlightItem}
                  variants={itemVariants}
                  whileHover={{
                    x: 4,
                  }}
                >

                  {/* Number */}

                  <span className={styles.contentHighlightNumber}>
                    0{index + 1}
                  </span>


                  {/* Icon */}

                  <div className={styles.contentHighlightIcon}>

                    <Icon
                      size={15}
                      strokeWidth={1.9}
                    />

                  </div>


                  {/* Content */}

                  <div className={styles.contentHighlightContent}>

                    <div className={styles.contentHighlightTitleRow}>

                      <h4 className={styles.contentHighlightTitle}>
                        {item.title}
                      </h4>


                      <CheckCircle2
                        size={12}
                        className={styles.contentHighlightCheck}
                      />

                    </div>


                    <p className={styles.contentHighlightDescription}>
                      {item.description}
                    </p>

                  </div>

                </motion.div>
              );

            })}

          </div>


          {/* ==================================================
              CONTENT JOURNEY
          ================================================== */}

          <motion.div
            className={styles.contentJourney}
            variants={itemVariants}
          >

            <span className={styles.contentJourneyLabel}>
              Reader Journey
            </span>


            <div className={styles.contentJourneyFlow}>

              <span>
                Discover
              </span>

              <i />

              <span>
                Learn
              </span>

              <i />

              <span>
                Apply
              </span>

              <i />

              <span>
                Act
              </span>

            </div>

          </motion.div>

        </motion.div>

      </div>


      {/* ======================================================
          BOTTOM INFORMATION BAR
      ====================================================== */}

      <motion.div
        className={styles.contentShowcaseFooter}
        variants={itemVariants}
      >

        <div className={styles.contentShowcaseFooterIcon}>

          <FileText
            size={15}
            strokeWidth={2}
          />

        </div>


        <div className={styles.contentShowcaseFooterContent}>

          <span>
            Content Objective
          </span>

          <strong>
            Educate small businesses while creating a
            search-optimized path toward relevant services.
          </strong>

        </div>

      </motion.div>

    </motion.div>
  );
};

export default ContentShowcase;