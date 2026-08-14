import React from "react";
import { motion } from "framer-motion";

import {
  Search,
  Target,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

import styles from "./SEOCaseStudy.module.scss";


// ============================================================
// KEYWORD DIRECTION
// Section 02
// ============================================================

const KeywordDirection = () => {

  // ==========================================================
  // KEYWORD DATA
  // ==========================================================

  const keywordData = {
    primaryKeyword:
      "Instagram Marketing for Small Business in India",

    searchIntent: "Informational",

    supportingKeywords: [
      "Instagram Marketing",
      "Small Business India",
      "Instagram Reels",
      "Instagram Strategy",
      "Content Strategy",
      "Instagram Hashtags",
    ],
  };


  // ==========================================================
  // ANIMATION VARIANTS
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
      y: 15,
      scale: 0.96,
    },

    show: {
      opacity: 1,
      y: 0,
      scale: 1,

      transition: {
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };


  const centerVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8,
    },

    show: {
      opacity: 1,
      scale: 1,

      transition: {
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };


  // ==========================================================
  // COMPONENT
  // ==========================================================

  return (
    <motion.div
      className={`${styles.seoCard} ${styles.keywordDirectionCard}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{
        once: true,
        amount: 0.2,
      }}
    >

      {/* ======================================================
          DECORATIVE BACKGROUND
      ====================================================== */}

      <div className={styles.keywordDirectionGlow} />


      {/* ======================================================
          SECTION HEADER
      ====================================================== */}

      <motion.div
        className={styles.sectionHeader}
        variants={itemVariants}
      >

        <span className={styles.sectionNumber}>
          02
        </span>


        <div className={styles.sectionIcon}>

          <Search
            size={17}
            strokeWidth={2}
          />

        </div>


        <div>

          <h2 className={styles.sectionTitle}>
            Keyword Direction
          </h2>

          <p className={styles.sectionDescription}>
            Defining the primary search topic and related
            keyword themes for the article.
          </p>

        </div>

      </motion.div>


      {/* ======================================================
          KEYWORD VISUALIZATION
      ====================================================== */}

      <div className={styles.keywordMap}>


        {/* ====================================================
            DECORATIVE ORBITS
        ==================================================== */}

        <div className={styles.keywordOrbitOne} />

        <div className={styles.keywordOrbitTwo} />


        {/* ====================================================
            CONNECTION LINES
        ==================================================== */}

        <div
          className={`${styles.keywordConnector} ${styles.connectorTopLeft}`}
        />

        <div
          className={`${styles.keywordConnector} ${styles.connectorTopRight}`}
        />

        <div
          className={`${styles.keywordConnector} ${styles.connectorMiddleLeft}`}
        />

        <div
          className={`${styles.keywordConnector} ${styles.connectorMiddleRight}`}
        />

        <div
          className={`${styles.keywordConnector} ${styles.connectorBottomLeft}`}
        />

        <div
          className={`${styles.keywordConnector} ${styles.connectorBottomRight}`}
        />


        {/* ====================================================
            TOP KEYWORDS
        ==================================================== */}

        <motion.div
          className={`${styles.keywordNode} ${styles.keywordNodeTopLeft}`}
          variants={itemVariants}
        >

          <Sparkles size={12} />

          <span>
            {keywordData.supportingKeywords[0]}
          </span>

        </motion.div>


        <motion.div
          className={`${styles.keywordNode} ${styles.keywordNodeTopRight}`}
          variants={itemVariants}
        >

          <Sparkles size={12} />

          <span>
            {keywordData.supportingKeywords[1]}
          </span>

        </motion.div>


        {/* ====================================================
            MIDDLE KEYWORDS
        ==================================================== */}

        <motion.div
          className={`${styles.keywordNode} ${styles.keywordNodeMiddleLeft}`}
          variants={itemVariants}
        >

          <Sparkles size={12} />

          <span>
            {keywordData.supportingKeywords[2]}
          </span>

        </motion.div>


        <motion.div
          className={`${styles.keywordNode} ${styles.keywordNodeMiddleRight}`}
          variants={itemVariants}
        >

          <Sparkles size={12} />

          <span>
            {keywordData.supportingKeywords[3]}
          </span>

        </motion.div>


        {/* ====================================================
            BOTTOM KEYWORDS
        ==================================================== */}

        <motion.div
          className={`${styles.keywordNode} ${styles.keywordNodeBottomLeft}`}
          variants={itemVariants}
        >

          <Sparkles size={12} />

          <span>
            {keywordData.supportingKeywords[4]}
          </span>

        </motion.div>


        <motion.div
          className={`${styles.keywordNode} ${styles.keywordNodeBottomRight}`}
          variants={itemVariants}
        >

          <Sparkles size={12} />

          <span>
            {keywordData.supportingKeywords[5]}
          </span>

        </motion.div>


        {/* ====================================================
            PRIMARY KEYWORD

            IMPORTANT:
            Outer DIV controls positioning.
            Inner motion.div controls animation.

            This prevents Framer Motion from overriding
            translate(-50%, -50%).
        ==================================================== */}

        <div className={styles.primaryKeywordPositioner}>

          <motion.div
            className={styles.primaryKeywordNode}
            variants={centerVariants}
          >

            <div className={styles.primaryKeywordInner}>

              <div className={styles.primaryKeywordIcon}>

                <Target
                  size={20}
                  strokeWidth={1.8}
                />

              </div>


              <span className={styles.primaryKeywordLabel}>
                Primary Keyword
              </span>


              <strong className={styles.primaryKeywordText}>
                {keywordData.primaryKeyword}
              </strong>

            </div>

          </motion.div>

        </div>


      </div>


      {/* ======================================================
          SEARCH INTENT
      ====================================================== */}

      <motion.div
        className={styles.keywordIntent}
        variants={itemVariants}
      >

        <div className={styles.keywordIntentLeft}>

          <div className={styles.keywordIntentIcon}>

            <CheckCircle2
              size={15}
              strokeWidth={2}
            />

          </div>


          <span className={styles.keywordIntentLabel}>
            Search Intent
          </span>

        </div>


        <div className={styles.keywordIntentLine} />


        <span className={styles.keywordIntentValue}>
          {keywordData.searchIntent}
        </span>

      </motion.div>

    </motion.div>
  );
};


export default KeywordDirection;