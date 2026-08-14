import React from "react";
import { motion } from "framer-motion";

import {
  ClipboardCheck,
  Target,
  Type,
  Link2,
  FileText,
  Heading1,
  ListTree,
  ExternalLink,
  Image as ImageIcon,
  BookOpenCheck,
  HelpCircle,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import styles from "./SEOCaseStudy.module.scss";


// ============================================================
// SEO CHECKLIST
// Section 08
// ============================================================

const SEOChecklist = () => {

  // ==========================================================
  // SEO CHECKLIST DATA
  // ==========================================================

  const checklistItems = [
    {
      title: "Focus Keyphrase",
      value: "Configured",
      description:
        "Primary focus keyphrase defined for the article.",
      icon: Target,
      category: "Keyword",
    },

    {
      title: "SEO Title",
      value: "Optimized",
      description:
        "Search-focused title created around the main topic.",
      icon: Type,
      category: "Metadata",
    },

    {
      title: "URL Slug",
      value: "Optimized",
      description:
        "Descriptive URL structure aligned with the article topic.",
      icon: Link2,
      category: "Metadata",
    },

    {
      title: "Meta Description",
      value: "Added",
      description:
        "Search description written to summarize the article clearly.",
      icon: FileText,
      category: "Metadata",
    },

    {
      title: "Heading Structure",
      value: "Structured",
      description:
        "Content organized using a logical heading hierarchy.",
      icon: Heading1,
      category: "Content",
    },

    {
      title: "Keyword Placement",
      value: "Reviewed",
      description:
        "Primary topic incorporated naturally throughout relevant sections.",
      icon: Sparkles,
      category: "Keyword",
    },

    {
      title: "Internal Linking",
      value: "Added",
      description:
        "Relevant internal pages connected within the article where appropriate.",
      icon: ListTree,
      category: "Links",
    },

    {
      title: "External Linking",
      value: "Added",
      description:
        "Relevant external references included where they support the content.",
      icon: ExternalLink,
      category: "Links",
    },

    {
      title: "Image Alt Text",
      value: "Optimized",
      description:
        "Descriptive alternative text applied to relevant article images.",
      icon: ImageIcon,
      category: "Media",
    },

    {
      title: "Readability",
      value: "Reviewed",
      description:
        "Paragraph structure and readability were reviewed before publishing.",
      icon: BookOpenCheck,
      category: "Content",
    },

    {
      title: "FAQ Section",
      value: "Included",
      description:
        "Frequently asked questions added to address related reader concerns.",
      icon: HelpCircle,
      category: "Content",
    },

    {
      title: "Yoast SEO Review",
      value: "Completed",
      description:
        "Relevant Yoast SEO recommendations reviewed before final publishing.",
      icon: ShieldCheck,
      category: "Review",
    },
  ];


  // ==========================================================
  // SUMMARY DATA
  // ==========================================================

  const summaryItems = [
    {
      label: "Keyword",
      value: "Targeted",
    },
    {
      label: "Metadata",
      value: "Configured",
    },
    {
      label: "Content",
      value: "Structured",
    },
    {
      label: "Links",
      value: "Reviewed",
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
        staggerChildren: 0.055,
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
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };


  // ==========================================================
  // COMPONENT
  // ==========================================================

  return (
    <motion.div
      className={`${styles.seoCard} ${styles.seoChecklistCard}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{
        once: true,
        amount: 0.1,
      }}
    >

      {/* ======================================================
          BACKGROUND EFFECTS
      ====================================================== */}

      <div className={styles.seoChecklistGlow} />

      <div className={styles.seoChecklistGridPattern} />


      {/* ======================================================
          SECTION HEADER
      ====================================================== */}

      <motion.div
        className={styles.sectionHeader}
        variants={itemVariants}
      >

        <span className={styles.sectionNumber}>
          08
        </span>


        <div className={styles.sectionIcon}>

          <ClipboardCheck
            size={17}
            strokeWidth={2}
          />

        </div>


        <div>

          <h2 className={styles.sectionTitle}>
            SEO Checklist
          </h2>

          <p className={styles.sectionDescription}>
            A final review of the on-page SEO elements
            implemented before publishing the article.
          </p>

        </div>

      </motion.div>


      {/* ======================================================
          TOP SUMMARY BAR
      ====================================================== */}

      <motion.div
        className={styles.seoChecklistSummary}
        variants={itemVariants}
      >

        {/* LEFT */}

        <div className={styles.seoChecklistSummaryStatus}>

          <div className={styles.seoChecklistSummaryIcon}>

            <CheckCircle2
              size={18}
              strokeWidth={2.2}
            />

          </div>


          <div>

            <span className={styles.seoChecklistSummaryLabel}>
              Optimization Review
            </span>

            <strong className={styles.seoChecklistSummaryValue}>
              Core On-Page Elements Completed
            </strong>

          </div>

        </div>


        {/* RIGHT */}

        <div className={styles.seoChecklistSummaryItems}>

          {summaryItems.map((item) => (

            <div
              key={item.label}
              className={styles.seoChecklistSummaryItem}
            >

              <span>
                {item.label}
              </span>

              <strong>
                {item.value}
              </strong>

            </div>

          ))}

        </div>

      </motion.div>


      {/* ======================================================
          CHECKLIST GRID
      ====================================================== */}

      <motion.div
        className={styles.seoChecklistGrid}
        variants={containerVariants}
      >

        {checklistItems.map((item, index) => {

          const Icon = item.icon;

          return (
            <motion.div
              key={item.title}
              className={styles.seoChecklistItem}
              variants={itemVariants}
              whileHover={{
                y: -3,
              }}
            >

              {/* ==============================================
                  TOP ROW
              ============================================== */}

              <div className={styles.seoChecklistItemTop}>

                <div className={styles.seoChecklistItemIdentity}>

                  {/* Number */}

                  <span className={styles.seoChecklistNumber}>
                    {String(index + 1).padStart(2, "0")}
                  </span>


                  {/* Icon */}

                  <div className={styles.seoChecklistItemIcon}>

                    <Icon
                      size={15}
                      strokeWidth={1.9}
                    />

                  </div>

                </div>


                {/* Status */}

                <div className={styles.seoChecklistStatus}>

                  <CheckCircle2
                    size={12}
                    strokeWidth={2.2}
                  />

                  <span>
                    {item.value}
                  </span>

                </div>

              </div>


              {/* ==============================================
                  CONTENT
              ============================================== */}

              <div className={styles.seoChecklistItemContent}>

                <div className={styles.seoChecklistTitleRow}>

                  <h3 className={styles.seoChecklistItemTitle}>
                    {item.title}
                  </h3>


                  <span className={styles.seoChecklistCategory}>
                    {item.category}
                  </span>

                </div>


                <p className={styles.seoChecklistDescription}>
                  {item.description}
                </p>

              </div>


              {/* ==============================================
                  BOTTOM DECORATIVE LINE
              ============================================== */}

              <div className={styles.seoChecklistItemLine} />

            </motion.div>
          );

        })}

      </motion.div>


      {/* ======================================================
          FINAL STATUS
      ====================================================== */}

      <motion.div
        className={styles.seoChecklistFinal}
        variants={itemVariants}
      >

        <div className={styles.seoChecklistFinalLeft}>

          <div className={styles.seoChecklistFinalIcon}>

            <ShieldCheck
              size={17}
              strokeWidth={2}
            />

          </div>


          <div>

            <span className={styles.seoChecklistFinalLabel}>
              Final Review
            </span>

            <strong className={styles.seoChecklistFinalTitle}>
              Article Prepared for Publishing
            </strong>

          </div>

        </div>


        <div className={styles.seoChecklistFinalBadge}>

          <CheckCircle2
            size={12}
            strokeWidth={2.2}
          />

          Completed

        </div>

      </motion.div>

    </motion.div>
  );
};

export default SEOChecklist;