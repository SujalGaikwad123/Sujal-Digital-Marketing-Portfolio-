import React from "react";
import { motion } from "framer-motion";

import {
  Trophy,
  Brain,
  Target,
  Search,
  FileText,
  LayoutList,
  Tags,
  Link2,
  Users,
  CheckCircle2,
  ArrowUpRight,
  Sparkles,
  BookOpenCheck,
} from "lucide-react";

import styles from "./SEOCaseStudy.module.scss";


// ============================================================
// SEO OUTCOME
// Section 10
// ============================================================

const SEOOutcome = () => {

  // ==========================================================
  // KEY LEARNINGS
  // ==========================================================

  const learnings = [
    {
      number: "01",
      title: "Search Intent Comes First",
      description:
        "Keyword selection becomes more effective when the content is built around what the searcher actually wants to understand.",
      icon: Search,
    },

    {
      number: "02",
      title: "Structure Improves Content",
      description:
        "A clear heading hierarchy and logical content flow make long-form articles easier for readers to navigate and understand.",
      icon: LayoutList,
    },

    {
      number: "03",
      title: "SEO Goes Beyond Keywords",
      description:
        "Effective on-page optimization also involves metadata, URLs, internal links, external references, images, and readability.",
      icon: Tags,
    },

    {
      number: "04",
      title: "Reader Experience Matters",
      description:
        "SEO content should remain useful, readable, and actionable instead of forcing keywords into every section.",
      icon: Users,
    },
  ];


  // ==========================================================
  // PROJECT OUTCOME
  // ==========================================================

  const outcomes = [
    {
      label: "Keyword Direction",
      status: "Completed",
      icon: Target,
    },

    {
      label: "Content Structure",
      status: "Completed",
      icon: LayoutList,
    },

    {
      label: "On-Page Optimization",
      status: "Completed",
      icon: Tags,
    },

    {
      label: "Metadata Setup",
      status: "Completed",
      icon: FileText,
    },

    {
      label: "Link Optimization",
      status: "Completed",
      icon: Link2,
    },

    {
      label: "Article Publishing",
      status: "Completed",
      icon: BookOpenCheck,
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
        staggerChildren: 0.07,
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
        duration: 0.42,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };


  // ==========================================================
  // COMPONENT
  // ==========================================================

  return (
    <motion.div
      className={`${styles.seoCard} ${styles.seoOutcomeCard}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{
        once: true,
        amount: 0.12,
      }}
    >

      {/* ======================================================
          BACKGROUND
      ====================================================== */}

      <div className={styles.seoOutcomeGlow} />

      <div className={styles.seoOutcomeGridPattern} />


      {/* ======================================================
          HEADER
      ====================================================== */}

      <motion.div
        className={styles.sectionHeader}
        variants={itemVariants}
      >

        <span className={styles.sectionNumber}>
          10
        </span>


        <div className={styles.sectionIcon}>

          <Trophy
            size={17}
            strokeWidth={2}
          />

        </div>


        <div>

          <h2 className={styles.sectionTitle}>
            Key Learnings & Outcome
          </h2>

          <p className={styles.sectionDescription}>
            Practical SEO insights gained while taking the
            article from keyword research and content planning
            through optimization and publishing.
          </p>

        </div>

      </motion.div>


      {/* ======================================================
          PROJECT COMPLETION STATUS
      ====================================================== */}

      <motion.div
        className={styles.seoOutcomeStatus}
        variants={itemVariants}
      >

        <div className={styles.seoOutcomeStatusLeft}>

          <div className={styles.seoOutcomeStatusIcon}>

            <CheckCircle2
              size={18}
              strokeWidth={2.2}
            />

          </div>


          <div>

            <span className={styles.seoOutcomeStatusLabel}>
              Project Status
            </span>

            <strong className={styles.seoOutcomeStatusTitle}>
              SEO Article Published
            </strong>

          </div>

        </div>


        <div className={styles.seoOutcomeStatusBadge}>

          <span className={styles.seoOutcomeStatusDot} />

          Completed

        </div>

      </motion.div>


      {/* ======================================================
          LEARNING INTRO
      ====================================================== */}

      <motion.div
        className={styles.seoOutcomeIntro}
        variants={itemVariants}
      >

        <div className={styles.seoOutcomeIntroIcon}>

          <Brain
            size={16}
            strokeWidth={1.9}
          />

        </div>


        <div>

          <span className={styles.seoOutcomeIntroEyebrow}>
            PRACTICAL LEARNINGS
          </span>

          <h3 className={styles.seoOutcomeIntroTitle}>
            What This SEO Project Reinforced
          </h3>

        </div>

      </motion.div>


      {/* ======================================================
          LEARNINGS
      ====================================================== */}

      <motion.div
        className={styles.seoOutcomeLearnings}
        variants={containerVariants}
      >

        {learnings.map((learning) => {

          const Icon = learning.icon;

          return (
            <motion.div
              key={learning.number}
              className={styles.seoOutcomeLearning}
              variants={itemVariants}
              whileHover={{
                x: 3,
              }}
            >

              {/* Number */}

              <span className={styles.seoOutcomeLearningNumber}>
                {learning.number}
              </span>


              {/* Icon */}

              <div className={styles.seoOutcomeLearningIcon}>

                <Icon
                  size={14}
                  strokeWidth={1.9}
                />

              </div>


              {/* Content */}

              <div className={styles.seoOutcomeLearningContent}>

                <div className={styles.seoOutcomeLearningHeading}>

                  <h4>
                    {learning.title}
                  </h4>


                  <CheckCircle2
                    size={12}
                    strokeWidth={2}
                  />

                </div>


                <p>
                  {learning.description}
                </p>

              </div>

            </motion.div>
          );

        })}

      </motion.div>


      {/* ======================================================
          OUTCOME DIVIDER
      ====================================================== */}

      <motion.div
        className={styles.seoOutcomeDivider}
        variants={itemVariants}
      >

        <span>
          Project Deliverables
        </span>

      </motion.div>


      {/* ======================================================
          OUTCOME GRID
      ====================================================== */}

      <motion.div
        className={styles.seoOutcomeDeliverables}
        variants={containerVariants}
      >

        {outcomes.map((outcome) => {

          const Icon = outcome.icon;

          return (
            <motion.div
              key={outcome.label}
              className={styles.seoOutcomeDeliverable}
              variants={itemVariants}
            >

              <div className={styles.seoOutcomeDeliverableIcon}>

                <Icon
                  size={13}
                  strokeWidth={1.9}
                />

              </div>


              <div className={styles.seoOutcomeDeliverableContent}>

                <span>
                  {outcome.label}
                </span>

                <strong>
                  {outcome.status}
                </strong>

              </div>


              <CheckCircle2
                size={12}
                strokeWidth={2.2}
                className={styles.seoOutcomeDeliverableCheck}
              />

            </motion.div>
          );

        })}

      </motion.div>


      {/* ======================================================
          FINAL TAKEAWAY
      ====================================================== */}

      <motion.div
        className={styles.seoOutcomeTakeaway}
        variants={itemVariants}
      >

        <div className={styles.seoOutcomeTakeawayTop}>

          <div className={styles.seoOutcomeTakeawayIcon}>

            <Sparkles
              size={15}
              strokeWidth={2}
            />

          </div>


          <span>
            Final Takeaway
          </span>

        </div>


        <p>
          This project strengthened my practical understanding
          of how keyword research, search intent, content
          architecture, metadata, readability, linking, and
          publishing work together in an on-page SEO workflow.
        </p>


        <div className={styles.seoOutcomeTakeawayFooter}>

          <span>
            Research
          </span>

          <ArrowUpRight size={11} />

          <span>
            Structure
          </span>

          <ArrowUpRight size={11} />

          <span>
            Optimize
          </span>

          <ArrowUpRight size={11} />

          <span>
            Publish
          </span>

        </div>

      </motion.div>

    </motion.div>
  );
};


export default SEOOutcome;