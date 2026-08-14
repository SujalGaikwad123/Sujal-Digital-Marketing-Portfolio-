import React from "react";
import { motion } from "framer-motion";

import {
  Search,
  Globe2,
  CheckCircle2,
  Monitor,
  Smartphone,
  MousePointer2,
  Link2,
  FileText,
  Type,
  Target,
} from "lucide-react";

import styles from "./SEOCaseStudy.module.scss";


// ============================================================
// SEARCH APPEARANCE
// Section 06
// ============================================================

const SearchAppearance = () => {

  // ==========================================================
  // SEARCH APPEARANCE DATA
  // ==========================================================

  const searchData = {
    domain: "sqdigital.mydt.in",

    breadcrumb:
      "sqdigital.mydt.in › instagram-marketing-for-small-business-in-india",

    seoTitle:
      "Instagram Marketing for Small Business in India",

    metaDescription:
      "Learn how Instagram marketing can help small businesses in India build visibility, engage audiences, and grow with an effective content strategy.",

    focusKeyphrase:
      "instagram marketing for small business in india",
  };


  // ==========================================================
  // OPTIMIZATION POINTS
  // ==========================================================

  const searchChecks = [
    {
      title: "Keyword-Focused Title",
      description:
        "The primary topic is clearly communicated through the SEO title.",
      icon: Type,
    },

    {
      title: "Clean URL Structure",
      description:
        "A descriptive URL slug communicates the page topic to users and search engines.",
      icon: Link2,
    },

    {
      title: "Meta Description",
      description:
        "A concise search description summarizes the article and its value for the target audience.",
      icon: FileText,
    },

    {
      title: "Search Intent Alignment",
      description:
        "The search appearance reflects the informational intent behind the target topic.",
      icon: Target,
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
      y: 16,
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
  // COMPONENT
  // ==========================================================

  return (
    <motion.div
      className={`${styles.seoCard} ${styles.searchAppearanceCard}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{
        once: true,
        amount: 0.15,
      }}
    >

      {/* ======================================================
          BACKGROUND
      ====================================================== */}

      <div className={styles.searchAppearanceGlow} />


      {/* ======================================================
          HEADER
      ====================================================== */}

      <motion.div
        className={styles.sectionHeader}
        variants={itemVariants}
      >

        <span className={styles.sectionNumber}>
          06
        </span>


        <div className={styles.sectionIcon}>

          <Search
            size={17}
            strokeWidth={2}
          />

        </div>


        <div>

          <h2 className={styles.sectionTitle}>
            Search Appearance
          </h2>

          <p className={styles.sectionDescription}>
            Previewing how the optimized page information
            is presented within a search result.
          </p>

        </div>

      </motion.div>


      {/* ======================================================
          MAIN GRID
      ====================================================== */}

      <div className={styles.searchAppearanceGrid}>


        {/* ====================================================
            LEFT SIDE — SERP PREVIEW
        ==================================================== */}

        <motion.div
          className={styles.serpPreviewPanel}
          variants={itemVariants}
        >

          {/* Browser toolbar */}

          <div className={styles.serpBrowserHeader}>

            <div className={styles.browserDots}>

              <span />
              <span />
              <span />

            </div>


            <div className={styles.serpBrowserTitle}>

              <Search
                size={12}
                strokeWidth={2}
              />

              <span>
                Google Search Preview
              </span>

            </div>


            <div className={styles.serpDeviceIcons}>

              <Monitor
                size={13}
                strokeWidth={1.8}
              />

              <Smartphone
                size={13}
                strokeWidth={1.8}
              />

            </div>

          </div>


          {/* ==================================================
              GOOGLE STYLE SEARCH AREA
          ================================================== */}

          <div className={styles.serpCanvas}>


            {/* Google Search Bar */}

            <div className={styles.fakeGoogleSearchBar}>

              <Search
                size={14}
                strokeWidth={2}
              />

              <span>
                {searchData.focusKeyphrase}
              </span>

            </div>


            {/* Search label */}

            <div className={styles.serpResultLabel}>

              <span className={styles.serpResultDot} />

              Optimized Search Snippet

            </div>


            {/* =================================================
                SEARCH RESULT
            ================================================= */}

            <div className={styles.googleResult}>


              {/* Website */}

              <div className={styles.googleResultSource}>

                <div className={styles.googleFavicon}>

                  <Globe2
                    size={14}
                    strokeWidth={1.8}
                  />

                </div>


                <div className={styles.googleSourceText}>

                  <span className={styles.googleDomain}>
                    {searchData.domain}
                  </span>

                  <span className={styles.googleBreadcrumb}>
                    {searchData.breadcrumb}
                  </span>

                </div>

              </div>


              {/* SEO Title */}

              <h3 className={styles.googleResultTitle}>
                {searchData.seoTitle}
              </h3>


              {/* Meta description */}

              <p className={styles.googleResultDescription}>
                {searchData.metaDescription}
              </p>


              {/* Visual URL */}

              <div className={styles.serpKeywordMatch}>

                <Search
                  size={11}
                  strokeWidth={2}
                />

                <span>
                  Target topic:
                </span>

                <strong>
                  {searchData.focusKeyphrase}
                </strong>

              </div>

            </div>

          </div>


          {/* ==================================================
              PREVIEW FOOTER
          ================================================== */}

          <div className={styles.serpPreviewFooter}>

            <div className={styles.serpFooterStatus}>

              <CheckCircle2
                size={13}
                strokeWidth={2}
              />

              <span>
                Search snippet configured
              </span>

            </div>


            <span className={styles.serpPreviewNote}>
              Visual SERP Preview
            </span>

          </div>

        </motion.div>


        {/* ====================================================
            RIGHT SIDE — OPTIMIZATION CHECKS
        ==================================================== */}

        <motion.div
          className={styles.searchAppearanceChecks}
          variants={containerVariants}
        >

          <motion.div
            className={styles.searchChecksHeader}
            variants={itemVariants}
          >

            <div className={styles.searchChecksHeaderIcon}>

              <MousePointer2
                size={15}
                strokeWidth={1.9}
              />

            </div>


            <div>

              <span className={styles.searchChecksTitle}>
                SERP Optimization
              </span>

              <span className={styles.searchChecksSubtitle}>
                Search-facing elements
              </span>

            </div>

          </motion.div>


          {/* CHECKS */}

          <div className={styles.searchChecksList}>

            {searchChecks.map((item) => {

              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  className={styles.searchCheckItem}
                  variants={itemVariants}
                  whileHover={{
                    x: 3,
                  }}
                >

                  <div className={styles.searchCheckIcon}>

                    <Icon
                      size={14}
                      strokeWidth={1.9}
                    />

                  </div>


                  <div className={styles.searchCheckContent}>

                    <div className={styles.searchCheckTitleRow}>

                      <h3 className={styles.searchCheckTitle}>
                        {item.title}
                      </h3>


                      <CheckCircle2
                        size={12}
                        className={styles.searchCheckSuccess}
                      />

                    </div>


                    <p className={styles.searchCheckDescription}>
                      {item.description}
                    </p>

                  </div>

                </motion.div>
              );

            })}

          </div>


          {/* ==================================================
              SEARCH INTENT BOX
          ================================================== */}

          <motion.div
            className={styles.serpIntentBox}
            variants={itemVariants}
          >

            <div className={styles.serpIntentTop}>

              <div className={styles.serpIntentIcon}>

                <Target
                  size={15}
                  strokeWidth={2}
                />

              </div>


              <span className={styles.serpIntentLabel}>
                Search Intent
              </span>

            </div>


            <strong className={styles.serpIntentValue}>
              Informational
            </strong>


            <p className={styles.serpIntentDescription}>
              The title and description communicate that
              the page provides educational guidance for
              small businesses researching Instagram
              marketing.
            </p>

          </motion.div>

        </motion.div>

      </div>


      {/* ======================================================
          BOTTOM NOTE
      ====================================================== */}

      <motion.div
        className={styles.searchAppearanceFooter}
        variants={itemVariants}
      >

        <Search
          size={14}
          strokeWidth={2}
        />


        <p>
          Search engines may rewrite titles and descriptions,
          so this represents the configured search appearance
          rather than a guaranteed live SERP display.
        </p>

      </motion.div>

    </motion.div>
  );
};

export default SearchAppearance;