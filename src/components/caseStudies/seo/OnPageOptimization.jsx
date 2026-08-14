import React from "react";
import { motion } from "framer-motion";

import {
  SlidersHorizontal,
  Target,
  Type,
  Link2,
  FileText,
  Heading2,
  Image as ImageIcon,
  ExternalLink,
  Check,
  CheckCircle2,
} from "lucide-react";

import styles from "./SEOCaseStudy.module.scss";


// ============================================================
// ON-PAGE SEO OPTIMIZATION
// Section 04
// ============================================================

const OnPageOptimization = () => {

  // ==========================================================
  // YOAST / ON-PAGE SEO DATA
  // ==========================================================

  const seoData = {
    focusKeyphrase:
      "instagram marketing for small business in india",

    seoTitle:
      "Instagram Marketing for Small Business in India",

    slug:
      "instagram-marketing-for-small-business-in-india",

    metaDescription:
      "Learn how Instagram marketing can help small businesses in India build visibility, engage audiences, and grow with an effective content strategy.",
  };


  // ==========================================================
  // SEO CHECKLIST
  // ==========================================================

  const optimizationItems = [
    {
      title: "Heading Structure",
      description:
        "Organized the article using a clear H1, H2, and H3 hierarchy to improve readability and content structure.",
      icon: Heading2,
    },

    {
      title: "Internal Linking",
      description:
        "Added relevant internal links to connect the blog with related website pages and improve navigation.",
      icon: Link2,
    },

    {
      title: "External Linking",
      description:
        "Used relevant outbound references where appropriate to support the article and provide additional context.",
      icon: ExternalLink,
    },

    {
      title: "Image Alt Text",
      description:
        "Optimized image alt attributes with descriptive and contextually relevant text.",
      icon: ImageIcon,
    },

    {
      title: "Keyword Placement",
      description:
        "Used the focus keyphrase naturally across important SEO locations without unnecessary repetition.",
      icon: Target,
    },

    {
      title: "Content Readability",
      description:
        "Structured paragraphs, subheadings, lists, and transitions to make the long-form article easier to consume.",
      icon: FileText,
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
      className={`${styles.seoCard} ${styles.onPageCard}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{
        once: true,
        amount: 0.12,
      }}
    >

      {/* ======================================================
          DECORATIVE BACKGROUND
      ====================================================== */}

      <div className={styles.onPageGlow} />


      {/* ======================================================
          SECTION HEADER
      ====================================================== */}

      <motion.div
        className={styles.sectionHeader}
        variants={itemVariants}
      >

        <span className={styles.sectionNumber}>
          04
        </span>


        <div className={styles.sectionIcon}>

          <SlidersHorizontal
            size={17}
            strokeWidth={2}
          />

        </div>


        <div>

          <h2 className={styles.sectionTitle}>
            On-Page SEO Optimization
          </h2>

          <p className={styles.sectionDescription}>
            Optimizing the article's key SEO elements,
            content structure, and search appearance.
          </p>

        </div>

      </motion.div>


      {/* ======================================================
          YOAST SEO PANEL
      ====================================================== */}

      <motion.div
        className={styles.yoastPanel}
        variants={itemVariants}
      >

        {/* ====================================================
            PANEL HEADER
        ==================================================== */}

        <div className={styles.yoastPanelHeader}>

          <div className={styles.yoastPanelTitleArea}>

            <div className={styles.yoastLogo}>
              Y
            </div>


            <div>

              <span className={styles.yoastPanelTitle}>
                Yoast SEO
              </span>

              <span className={styles.yoastPanelSubtitle}>
                Search optimization setup
              </span>

            </div>

          </div>


          <div className={styles.yoastStatus}>

            <span className={styles.yoastStatusDot} />

            Optimized

          </div>

        </div>


        {/* ====================================================
            FOCUS KEYPHRASE
        ==================================================== */}

        <div className={styles.onPageField}>

          <div className={styles.onPageFieldHeader}>

            <div className={styles.onPageFieldLabelArea}>

              <Target
                size={13}
                strokeWidth={2}
              />

              <span>
                Focus Keyphrase
              </span>

            </div>


            <div className={styles.onPageFieldCheck}>

              <Check
                size={11}
                strokeWidth={3}
              />

            </div>

          </div>


          <div className={styles.focusKeyphraseValue}>
            {seoData.focusKeyphrase}
          </div>

        </div>


        {/* ====================================================
            SEO TITLE
        ==================================================== */}

        <div className={styles.onPageField}>

          <div className={styles.onPageFieldHeader}>

            <div className={styles.onPageFieldLabelArea}>

              <Type
                size={13}
                strokeWidth={2}
              />

              <span>
                SEO Title
              </span>

            </div>


            <div className={styles.onPageFieldCheck}>

              <Check
                size={11}
                strokeWidth={3}
              />

            </div>

          </div>


          <p className={styles.onPageFieldValue}>
            {seoData.seoTitle}
          </p>


          <div className={styles.seoLengthBar}>

            <div
              className={`${styles.seoLengthFill} ${styles.seoLengthGood}`}
              style={{
                width: "82%",
              }}
            />

          </div>

        </div>


        {/* ====================================================
            SLUG
        ==================================================== */}

        <div className={styles.onPageField}>

          <div className={styles.onPageFieldHeader}>

            <div className={styles.onPageFieldLabelArea}>

              <Link2
                size={13}
                strokeWidth={2}
              />

              <span>
                URL Slug
              </span>

            </div>


            <div className={styles.onPageFieldCheck}>

              <Check
                size={11}
                strokeWidth={3}
              />

            </div>

          </div>


          <p
            className={`${styles.onPageFieldValue} ${styles.slugValue}`}
          >
            /{seoData.slug}/
          </p>

        </div>


        {/* ====================================================
            META DESCRIPTION
        ==================================================== */}

        <div className={styles.onPageField}>

          <div className={styles.onPageFieldHeader}>

            <div className={styles.onPageFieldLabelArea}>

              <FileText
                size={13}
                strokeWidth={2}
              />

              <span>
                Meta Description
              </span>

            </div>


            <div className={styles.onPageFieldCheck}>

              <Check
                size={11}
                strokeWidth={3}
              />

            </div>

          </div>


          <p className={styles.onPageFieldValue}>
            {seoData.metaDescription}
          </p>


          <div className={styles.seoLengthBar}>

            <div
              className={`${styles.seoLengthFill} ${styles.seoLengthGood}`}
              style={{
                width: "88%",
              }}
            />

          </div>

        </div>

      </motion.div>


      {/* ======================================================
          OPTIMIZATION CHECKLIST
      ====================================================== */}

      <motion.div
        className={styles.onPageChecklist}
        variants={containerVariants}
      >

        {optimizationItems.map((item) => {

          const Icon = item.icon;

          return (
            <motion.div
              key={item.title}
              className={styles.onPageChecklistItem}
              variants={itemVariants}
              whileHover={{
                y: -3,
              }}
            >

              {/* Icon */}

              <div className={styles.onPageChecklistIcon}>

                <Icon
                  size={15}
                  strokeWidth={1.9}
                />

              </div>


              {/* Content */}

              <div className={styles.onPageChecklistContent}>

                <div className={styles.onPageChecklistTitleRow}>

                  <h3 className={styles.onPageChecklistTitle}>
                    {item.title}
                  </h3>


                  <CheckCircle2
                    size={13}
                    className={styles.onPageChecklistCheck}
                  />

                </div>


                <p className={styles.onPageChecklistDescription}>
                  {item.description}
                </p>

              </div>

            </motion.div>
          );

        })}

      </motion.div>


      {/* ======================================================
          FOOTER STATUS
      ====================================================== */}

      <motion.div
        className={styles.onPageFooter}
        variants={itemVariants}
      >

        <div className={styles.onPageFooterIcon}>

          <CheckCircle2
            size={15}
            strokeWidth={2.2}
          />

        </div>


        <p>
          Core on-page elements were optimized before
          publishing the article.
        </p>

      </motion.div>

    </motion.div>
  );
};

export default OnPageOptimization;