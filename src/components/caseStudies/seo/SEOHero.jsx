import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import {
  ArrowUpRight,
  CalendarDays,
  FileText,
  Search,
  PenTool,
  Globe2,
  CheckCircle2,
  ArrowLeft,
} from "lucide-react";

import styles from "./SEOCaseStudy.module.scss";

import blogPreview from "../../../assets/campaigns/seo/instagram-marketing/cover-image.jpeg";


// ============================================================
// SEO HERO
// ============================================================

const SEOHero = () => {

  const navigate = useNavigate();
  // ==========================================================
  // REAL PROJECT INFORMATION
  // ==========================================================

  const project = {
    badge: "SEO CASE STUDY",

    title: "Instagram Marketing for Small Business in India",

    description:
      "A long-form SEO blog optimized for informational search intent to educate, engage, and support organic business growth.",

    publishedDate: "June 27, 2026",

    platform: "WordPress",

    articleUrl:
      "https://sqdigital.mydt.in/instagram-marketing-for-small-business-in-india/",

    tags: [
      {
        label: "SEO",
        icon: Search,
      },
      {
        label: "Content Marketing",
        icon: PenTool,
      },
      {
        label: "On-Page SEO",
        icon: CheckCircle2,
      },
      {
        label: "WordPress",
        icon: Globe2,
      },
      {
        label: "Yoast SEO",
        icon: FileText,
      },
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
      y: 18,
    },

    show: {
      opacity: 1,
      y: 0,

      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };


  const imageVariants = {
    hidden: {
      opacity: 0,
      x: 30,
      scale: 0.97,
    },

    show: {
      opacity: 1,
      x: 0,
      scale: 1,

      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };


  // ==========================================================
  // COMPONENT
  // ==========================================================

  return (
    <motion.div
      className={`${styles.seoCard} ${styles.heroCard}`}
      initial="hidden"
      animate="show"
      variants={containerVariants}
    >
      <motion.div variants={itemVariants}>

  <button
    className={styles.backButton}
    onClick={() => navigate("/case-studies?tab=case-studies")}
  >
    <ArrowLeft size={18} />

    <span>
      Back to Case Studies
    </span>
  </button>

</motion.div>

      {/* ======================================================
          DECORATIVE BACKGROUND
      ====================================================== */}

      <div className={styles.heroGlowBlue} />

      <div className={styles.heroGlowPurple} />

      <div className={styles.heroGridPattern} />


      {/* ======================================================
          HERO GRID
      ====================================================== */}

      <div className={styles.heroGrid}>

        {/* ====================================================
            LEFT SIDE
        ==================================================== */}

        <motion.div
          className={styles.heroContent}
          variants={containerVariants}
        >

          {/* SEO CASE STUDY BADGE */}

          <motion.div variants={itemVariants}>

            <div className={styles.statusTag}>

              <span className={styles.statusDot} />

              {project.badge}

            </div>

          </motion.div>


          {/* TITLE */}

          <motion.h1
            variants={itemVariants}
            className={styles.heroTitle}
          >
            Instagram Marketing
            <br />
            for Small Business in India
          </motion.h1>


          {/* DESCRIPTION */}

          <motion.p
            variants={itemVariants}
            className={styles.heroDescription}
          >
            {project.description}
          </motion.p>


          {/* ==================================================
              TAGS
          ================================================== */}

          <motion.div
            variants={itemVariants}
            className={styles.tags}
          >

            {project.tags.map((tag, index) => {

              const Icon = tag.icon;

              return (
                <div
                  className={styles.tag}
                  key={index}
                >

                  <Icon size={12} />

                  <span>
                    {tag.label}
                  </span>

                </div>
              );

            })}

          </motion.div>


          {/* ==================================================
              PROJECT META
          ================================================== */}

          <motion.div
            variants={itemVariants}
            className={styles.heroMeta}
          >

            {/* PUBLISHED DATE */}

            <div className={styles.heroMetaItem}>

              <div className={styles.heroMetaIcon}>

                <CalendarDays size={18} />

              </div>


              <div>

                <span className={styles.heroMetaLabel}>
                  Published On
                </span>

                <strong className={styles.heroMetaValue}>
                  {project.publishedDate}
                </strong>

              </div>

            </div>


            {/* PLATFORM */}

            <div className={styles.heroMetaItem}>

              <div className={styles.heroMetaIcon}>

                <Globe2 size={18} />

              </div>


              <div>

                <span className={styles.heroMetaLabel}>
                  Platform
                </span>

                <strong className={styles.heroMetaValue}>
                  {project.platform}
                </strong>

              </div>

            </div>

          </motion.div>


          {/* ==================================================
              CTA
          ================================================== */}

          <motion.div
            variants={itemVariants}
            className={styles.heroActions}
          >

            <a
              href={project.articleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primaryButton}
            >

              <span>
                View Live Article
              </span>

              <ArrowUpRight size={17} />

            </a>

          </motion.div>

        </motion.div>


        {/* ====================================================
            RIGHT SIDE — BLOG PREVIEW
        ==================================================== */}

        <motion.div
          className={styles.heroVisual}
          variants={imageVariants}
        >

          {/* floating glow */}

          <div className={styles.heroVisualGlow} />


          {/* BROWSER */}

          <div className={styles.heroBrowser}>

            {/* Browser Top */}

            <div className={styles.heroBrowserTop}>

              <div className={styles.browserDots}>

                <span className={styles.browserDotRed} />

                <span className={styles.browserDotYellow} />

                <span className={styles.browserDotGreen} />

              </div>


              <div className={styles.browserAddress}>

                <Globe2 size={11} />

                <span>
                  sqdigital.mydt.in
                </span>

              </div>

            </div>


            {/* Blog screenshot */}

            <div className={styles.heroBrowserBody}>

              <img
                src={blogPreview}
                alt="Instagram Marketing for Small Business in India SEO blog"
                className={styles.heroBlogImage}
              />

            </div>

          </div>


          {/* ==================================================
              SMALL FLOATING SEO STATUS
          ================================================== */}

          <motion.div
            className={styles.heroSeoStatus}
            initial={{
              opacity: 0,
              y: 15,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.8,
              duration: 0.5,
            }}
          >

            <div className={styles.heroSeoStatusIcon}>

              <CheckCircle2 size={15} />

            </div>


            <div>

              <span className={styles.heroSeoStatusLabel}>
                On-Page SEO
              </span>

              <strong className={styles.heroSeoStatusValue}>
                Optimized
              </strong>

            </div>

          </motion.div>

        </motion.div>

      </div>

    </motion.div>
  );
};

export default SEOHero;