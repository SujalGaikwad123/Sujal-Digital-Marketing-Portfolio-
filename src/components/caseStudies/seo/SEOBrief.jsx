import React from "react";
import { motion } from "framer-motion";

import {
  Users,
  Search,
  FileText,
  TrendingUp,
} from "lucide-react";

import styles from "./SEOCaseStudy.module.scss";


// ============================================================
// SEO BRIEF
// Section 01
// ============================================================

const SEOBrief = () => {

  // ==========================================================
  // PROJECT BRIEF DATA
  // ==========================================================

  const briefData = {
    description:
      "Create an informative, search-optimized article targeting small businesses looking to use Instagram for growth.",

    items: [
      {
        title: "Target Audience",
        value: "Small Businesses in India",
        icon: Users,
        iconClass: styles.iconBlue,
      },

      {
        title: "Search Intent",
        value: "Informational",
        icon: Search,
        iconClass: styles.iconPurple,
      },

      {
        title: "Content Type",
        value: "Long-form Guide",
        icon: FileText,
        iconClass: styles.iconBlue,
      },

      {
        title: "Goal",
        value: "Educate, Engage & Drive Conversions",
        icon: TrendingUp,
        iconClass: styles.iconGreen,
      },
    ],
  };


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
  // COMPONENT
  // ==========================================================

  return (
    <motion.div
      className={`${styles.seoCard} ${styles.briefCard}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{
        once: true,
        amount: 0.2,
      }}
    >

      {/* Decorative glow */}

      <div className={styles.briefGlow} />


      {/* ======================================================
          MAIN GRID
      ====================================================== */}

      <div className={styles.briefGrid}>

        {/* ====================================================
            LEFT — PROJECT BRIEF
        ==================================================== */}

        <motion.div
          className={styles.briefIntro}
          variants={itemVariants}
        >

          {/* Section heading */}

          <div className={styles.sectionHeader}>

            <span className={styles.sectionNumber}>
              01
            </span>

            <div>

              <h2 className={styles.sectionTitle}>
                The SEO Brief
              </h2>

            </div>

          </div>


          {/* Description */}

          <p className={styles.briefDescription}>
            {briefData.description}
          </p>

        </motion.div>


        {/* ====================================================
            RIGHT — BRIEF INFORMATION
        ==================================================== */}

        <motion.div
          className={styles.briefInfoGrid}
          variants={containerVariants}
        >

          {briefData.items.map((item, index) => {

            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                className={`${styles.briefInfoCard} ${styles.interactiveCard}`}
                variants={itemVariants}
                whileHover={{
                  y: -4,
                }}
              >

                {/* Icon */}

                <div
                  className={`${styles.briefIconBox} ${item.iconClass}`}
                >
                  <Icon
                    size={20}
                    strokeWidth={1.8}
                  />
                </div>


                {/* Content */}

                <div className={styles.briefInfoContent}>

                  <span className={styles.briefInfoLabel}>
                    {item.title}
                  </span>

                  <p className={styles.briefInfoValue}>
                    {item.value}
                  </p>

                </div>


                {/* Card number decoration */}

                <span className={styles.briefCardIndex}>
                  0{index + 1}
                </span>

              </motion.div>
            );

          })}

        </motion.div>

      </div>

    </motion.div>
  );
};

export default SEOBrief;