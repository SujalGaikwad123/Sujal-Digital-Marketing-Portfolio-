import React from "react";
import { motion } from "framer-motion";

import {
  LayoutList,
  BookOpen,
  Lightbulb,
  ListChecks,
  AlertTriangle,
  CircleHelp,
  MousePointerClick,
  ArrowDown,
} from "lucide-react";

import styles from "./SEOCaseStudy.module.scss";


// ============================================================
// CONTENT ARCHITECTURE
// Section 03
// ============================================================

const ContentArchitecture = () => {

  // ==========================================================
  // ARTICLE STRUCTURE
  // ==========================================================

  const architectureData = [
    {
      number: "01",
      title: "Introduction",
      description:
        "Introduces Instagram marketing and explains why it matters for small businesses in India.",
      icon: BookOpen,
      type: "opening",
    },

    {
      number: "02",
      title: "Benefits of Instagram Marketing",
      description:
        "Explains how Instagram can support visibility, engagement, brand awareness, and business growth.",
      icon: Lightbulb,
      type: "benefits",
    },

    {
      number: "03",
      title: "Step-by-Step Instagram Strategy",
      description:
        "The core section of the article covering actionable Instagram marketing strategies for small businesses.",
      icon: ListChecks,
      type: "strategy",
      highlight: true,
    },

    {
      number: "04",
      title: "Common Mistakes to Avoid",
      description:
        "Highlights mistakes that can reduce reach, engagement, consistency, and overall Instagram performance.",
      icon: AlertTriangle,
      type: "mistakes",
    },

    {
      number: "05",
      title: "Frequently Asked Questions",
      description:
        "Answers common questions related to Instagram marketing for small businesses.",
      icon: CircleHelp,
      type: "faq",
    },

    {
      number: "06",
      title: "Conclusion & CTA",
      description:
        "Summarizes the key takeaways and guides readers toward the next relevant action.",
      icon: MousePointerClick,
      type: "cta",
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
        staggerChildren: 0.09,
      },
    },
  };


  const itemVariants = {
    hidden: {
      opacity: 0,
      x: 20,
    },

    show: {
      opacity: 1,
      x: 0,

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
      className={`${styles.seoCard} ${styles.architectureCard}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{
        once: true,
        amount: 0.15,
      }}
    >

      {/* ======================================================
          DECORATIVE BACKGROUND
      ====================================================== */}

      <div className={styles.architectureGlow} />


      {/* ======================================================
          HEADER
      ====================================================== */}

      <motion.div
        className={styles.sectionHeader}
        variants={itemVariants}
      >

        <span className={styles.sectionNumber}>
          03
        </span>


        <div className={styles.sectionIcon}>

          <LayoutList
            size={17}
            strokeWidth={2}
          />

        </div>


        <div>

          <h2 className={styles.sectionTitle}>
            Content Architecture
          </h2>

          <p className={styles.sectionDescription}>
            Structuring the article into a logical,
            search-friendly content journey.
          </p>

        </div>

      </motion.div>


      {/* ======================================================
          ARCHITECTURE FLOW
      ====================================================== */}

      <motion.div
        className={styles.architectureFlow}
        variants={containerVariants}
      >

        {architectureData.map((item, index) => {

          const Icon = item.icon;

          const isLast =
            index === architectureData.length - 1;

          return (
            <React.Fragment key={item.number}>

              {/* ==============================================
                  CONTENT STEP
              ============================================== */}

              <motion.div
                className={`${styles.architectureItem} ${
                  item.highlight
                    ? styles.architectureItemHighlight
                    : ""
                }`}
                variants={itemVariants}
                whileHover={{
                  x: 4,
                }}
              >

                {/* Step number */}

                <div className={styles.architectureNumber}>
                  {item.number}
                </div>


                {/* Icon */}

                <div
                  className={`${styles.architectureIcon} ${
                    item.highlight
                      ? styles.architectureIconHighlight
                      : ""
                  }`}
                >

                  <Icon
                    size={17}
                    strokeWidth={1.9}
                  />

                </div>


                {/* Content */}

                <div className={styles.architectureContent}>

                  <div className={styles.architectureTitleRow}>

                    <h3 className={styles.architectureTitle}>
                      {item.title}
                    </h3>


                    {item.highlight && (

                      <span
                        className={
                          styles.architectureCoreBadge
                        }
                      >
                        CORE CONTENT
                      </span>

                    )}

                  </div>


                  <p className={styles.architectureDescription}>
                    {item.description}
                  </p>

                </div>

              </motion.div>


              {/* ==============================================
                  CONNECTOR
              ============================================== */}

              {!isLast && (

                <div className={styles.architectureConnector}>

                  <div
                    className={
                      styles.architectureConnectorLine
                    }
                  />

                  <div
                    className={
                      styles.architectureConnectorArrow
                    }
                  >

                    <ArrowDown
                      size={11}
                      strokeWidth={2}
                    />

                  </div>

                </div>

              )}

            </React.Fragment>
          );

        })}

      </motion.div>


      {/* ======================================================
          BOTTOM SUMMARY
      ====================================================== */}

      <motion.div
        className={styles.architectureSummary}
        variants={itemVariants}
      >

        <div className={styles.architectureSummaryDot} />


        <p>
          <strong>Content Flow:</strong>
          {" "}
          Awareness → Education → Actionable Strategy →
          Problem Prevention → FAQs → Conversion
        </p>

      </motion.div>

    </motion.div>
  );
};

export default ContentArchitecture;