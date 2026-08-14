import React from "react";
import { motion } from "framer-motion";

import {
  Workflow,
  Search,
  FileSearch,
  PenLine,
  SlidersHorizontal,
  CheckCircle2,
  Send,
  ArrowDown,
} from "lucide-react";

import styles from "./SEOCaseStudy.module.scss";


// ============================================================
// OPTIMIZATION PROCESS
// Section 05
// ============================================================

const OptimizationProcess = () => {

  // ==========================================================
  // PROCESS DATA
  // ==========================================================

  const processSteps = [
    {
      number: "01",
      title: "Keyword Targeting",
      description:
        "Selected the primary focus keyphrase and supporting keyword themes based on the topic and informational search intent.",
      icon: Search,
    },

    {
      number: "02",
      title: "Content Structure Review",
      description:
        "Organized the article into a logical heading structure covering the main topic, supporting sections, FAQs, and conclusion.",
      icon: FileSearch,
    },

    {
      number: "03",
      title: "Content Optimization",
      description:
        "Refined the article for natural keyword placement, readability, useful information, and a clear user-focused content flow.",
      icon: PenLine,
    },

    {
      number: "04",
      title: "On-Page SEO Setup",
      description:
        "Configured the focus keyphrase, SEO title, URL slug, meta description, links, image alt text, and heading hierarchy.",
      icon: SlidersHorizontal,
    },

    {
      number: "05",
      title: "Yoast SEO Review",
      description:
        "Reviewed the article using Yoast SEO and improved relevant optimization and readability recommendations before publishing.",
      icon: CheckCircle2,
    },

    {
      number: "06",
      title: "Final Review & Publish",
      description:
        "Checked the final article presentation, links, metadata, content formatting, and page experience before publishing.",
      icon: Send,
    },
  ];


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
        staggerChildren: 0.09,
      },
    },
  };


  const stepVariants = {
    hidden: {
      opacity: 0,
      x: 18,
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
      className={`${styles.seoCard} ${styles.optimizationProcessCard}`}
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

      <div className={styles.processGlow} />

      <div className={styles.processGridPattern} />


      {/* ======================================================
          SECTION HEADER
      ====================================================== */}

      <motion.div
        className={styles.sectionHeader}
        variants={stepVariants}
      >

        <span className={styles.sectionNumber}>
          05
        </span>


        <div className={styles.sectionIcon}>

          <Workflow
            size={17}
            strokeWidth={2}
          />

        </div>


        <div>

          <h2 className={styles.sectionTitle}>
            Optimization Process
          </h2>

          <p className={styles.sectionDescription}>
            A structured workflow used to prepare,
            optimize, review, and publish the SEO article.
          </p>

        </div>

      </motion.div>


      {/* ======================================================
          PROCESS TIMELINE
      ====================================================== */}

      <motion.div
        className={styles.processTimeline}
        variants={containerVariants}
      >

        {processSteps.map((step, index) => {

          const Icon = step.icon;

          const isLast =
            index === processSteps.length - 1;

          return (
            <motion.div
              key={step.number}
              className={styles.processStepWrapper}
              variants={stepVariants}
            >

              {/* ==============================================
                  PROCESS STEP
              ============================================== */}

              <motion.div
                className={`${styles.processStep} ${
                  isLast
                    ? styles.processStepFinal
                    : ""
                }`}
                whileHover={{
                  x: 4,
                }}
              >

                {/* ============================================
                    LEFT TIMELINE
                ============================================ */}

                <div className={styles.processStepMarker}>

                  <div
                    className={`${styles.processStepNumber} ${
                      isLast
                        ? styles.processStepNumberFinal
                        : ""
                    }`}
                  >
                    {step.number}
                  </div>


                  {!isLast && (

                    <div
                      className={
                        styles.processVerticalLine
                      }
                    />

                  )}

                </div>


                {/* ============================================
                    STEP CARD
                ============================================ */}

                <div className={styles.processStepCard}>

                  {/* Icon */}

                  <div
                    className={`${styles.processStepIcon} ${
                      isLast
                        ? styles.processStepIconFinal
                        : ""
                    }`}
                  >

                    <Icon
                      size={17}
                      strokeWidth={1.9}
                    />

                  </div>


                  {/* Content */}

                  <div className={styles.processStepContent}>

                    <div className={styles.processStepTitleRow}>

                      <h3 className={styles.processStepTitle}>
                        {step.title}
                      </h3>


                      {isLast && (

                        <span
                          className={
                            styles.processPublishedBadge
                          }
                        >
                          READY
                        </span>

                      )}

                    </div>


                    <p
                      className={
                        styles.processStepDescription
                      }
                    >
                      {step.description}
                    </p>

                  </div>

                </div>

              </motion.div>


              {/* ==============================================
                  SMALL ARROW
              ============================================== */}

              {!isLast && (

                <div className={styles.processArrow}>

                  <ArrowDown
                    size={12}
                    strokeWidth={2}
                  />

                </div>

              )}

            </motion.div>
          );

        })}

      </motion.div>


      {/* ======================================================
          PROCESS RESULT
      ====================================================== */}

      <motion.div
        className={styles.processResult}
        variants={stepVariants}
      >

        <div className={styles.processResultIcon}>

          <CheckCircle2
            size={17}
            strokeWidth={2.2}
          />

        </div>


        <div className={styles.processResultContent}>

          <span className={styles.processResultLabel}>
            Final Output
          </span>

          <strong className={styles.processResultValue}>
            SEO-Optimized Long-Form Blog
          </strong>

        </div>

      </motion.div>

    </motion.div>
  );
};

export default OptimizationProcess;