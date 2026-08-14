import React from "react";
import { motion } from "framer-motion";

import {
  Wrench,
  Search,
  FileText,
  Palette,
  Target,
  Settings2,
  CheckCircle2,
  ArrowRight,
  Layers3,
  PenTool,
  Globe2,
  ShieldCheck,
} from "lucide-react";

import styles from "./SEOCaseStudy.module.scss";

// ============================================================
// SEO TOOLS
// Section 09
// ============================================================

const SEOTools = () => {

  // ==========================================================
  // TOOL DATA
  // ==========================================================

  const tools = [
    {
      name: "WordPress",
      category: "CMS",
      description:
        "Used to create, format, manage, and publish the final SEO blog article.",
      icon: Globe2,
      purpose: "Publishing",
    },

    {
      name: "Yoast SEO",
      category: "On-Page SEO",
      description:
        "Used to configure and review the focus keyphrase, SEO title, meta description, readability, and other on-page elements.",
      icon: ShieldCheck,
      purpose: "Optimization",
    },

    {
      name: "Google Search",
      category: "SERP Research",
      description:
        "Used to understand the topic, search landscape, related queries, and informational search intent.",
      icon: Search,
      purpose: "Research",
    },

    {
      name: "Google Keyword Planner",
      category: "Keyword Research",
      description:
        "Used as part of the keyword research process to evaluate relevant keyword ideas around the article topic.",
      icon: Target,
      purpose: "Keywords",
    },

    {
      name: "Canva",
      category: "Creative",
      description:
        "Used to prepare supporting visual assets and graphics for the blog content where required.",
      icon: Palette,
      purpose: "Visuals",
    },

    {
      name: "Google Docs",
      category: "Content",
      description:
        "Used during content drafting, editing, organization, and review before publishing.",
      icon: FileText,
      purpose: "Writing",
    },
  ];


  // ==========================================================
  // WORKFLOW
  // ==========================================================

  const workflow = [
    {
      label: "Research",
      icon: Search,
    },
    {
      label: "Write",
      icon: PenTool,
    },
    {
      label: "Optimize",
      icon: Settings2,
    },
    {
      label: "Publish",
      icon: Globe2,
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
      className={`${styles.seoCard} ${styles.seoToolsCard}`}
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

      <div className={styles.seoToolsGlow} />

      <div className={styles.seoToolsGridPattern} />


      {/* ======================================================
          HEADER
      ====================================================== */}

      <motion.div
        className={styles.sectionHeader}
        variants={itemVariants}
      >

        <span className={styles.sectionNumber}>
          09
        </span>


        <div className={styles.sectionIcon}>

          <Wrench
            size={17}
            strokeWidth={2}
          />

        </div>


        <div>

          <h2 className={styles.sectionTitle}>
            Tools Used
          </h2>

          <p className={styles.sectionDescription}>
            The tools used across research, content creation,
            on-page optimization, visual preparation, and
            publishing.
          </p>

        </div>

      </motion.div>


      {/* ======================================================
          WORKFLOW BAR
      ====================================================== */}

      <motion.div
        className={styles.seoToolsWorkflow}
        variants={itemVariants}
      >

        <div className={styles.seoToolsWorkflowHeader}>

          <div className={styles.seoToolsWorkflowHeaderIcon}>

            <Layers3
              size={14}
              strokeWidth={2}
            />

          </div>


          <div>

            <span className={styles.seoToolsWorkflowLabel}>
              SEO Workflow
            </span>

            <strong className={styles.seoToolsWorkflowTitle}>
              From Research to Publishing
            </strong>

          </div>

        </div>


        <div className={styles.seoToolsWorkflowSteps}>

          {workflow.map((step, index) => {

            const Icon = step.icon;

            return (
              <React.Fragment key={step.label}>

                <div className={styles.seoToolsWorkflowStep}>

                  <div className={styles.seoToolsWorkflowStepIcon}>

                    <Icon
                      size={13}
                      strokeWidth={1.9}
                    />

                  </div>

                  <span>
                    {step.label}
                  </span>

                </div>


                {index < workflow.length - 1 && (

                  <ArrowRight
                    size={12}
                    strokeWidth={1.8}
                    className={styles.seoToolsWorkflowArrow}
                  />

                )}

              </React.Fragment>
            );

          })}

        </div>

      </motion.div>


      {/* ======================================================
          TOOLS GRID
      ====================================================== */}

      <motion.div
        className={styles.seoToolsGrid}
        variants={containerVariants}
      >

        {tools.map((tool, index) => {

          const Icon = tool.icon;

          return (
            <motion.div
              key={tool.name}
              className={styles.seoToolItem}
              variants={itemVariants}
              whileHover={{
                y: -4,
              }}
            >

              {/* ==============================================
                  TOP
              ============================================== */}

              <div className={styles.seoToolTop}>

                <div className={styles.seoToolIdentity}>

                  <span className={styles.seoToolNumber}>
                    {String(index + 1).padStart(2, "0")}
                  </span>


                  <div className={styles.seoToolIcon}>

                    <Icon
                      size={17}
                      strokeWidth={1.9}
                    />

                  </div>

                </div>


                <div className={styles.seoToolStatus}>

                  <CheckCircle2
                    size={11}
                    strokeWidth={2.2}
                  />

                  Used

                </div>

              </div>


              {/* ==============================================
                  TOOL NAME
              ============================================== */}

              <div className={styles.seoToolHeading}>

                <span className={styles.seoToolCategory}>
                  {tool.category}
                </span>


                <h3 className={styles.seoToolName}>
                  {tool.name}
                </h3>

              </div>


              {/* ==============================================
                  DESCRIPTION
              ============================================== */}

              <p className={styles.seoToolDescription}>
                {tool.description}
              </p>


              {/* ==============================================
                  PURPOSE
              ============================================== */}

              <div className={styles.seoToolPurpose}>

                <span>
                  Purpose
                </span>

                <strong>
                  {tool.purpose}
                </strong>

              </div>


              {/* Bottom accent */}

              <div className={styles.seoToolAccent} />

            </motion.div>
          );

        })}

      </motion.div>


      {/* ======================================================
          FOOTER
      ====================================================== */}

      <motion.div
        className={styles.seoToolsFooter}
        variants={itemVariants}
      >

        <div className={styles.seoToolsFooterIcon}>

          <CheckCircle2
            size={15}
            strokeWidth={2}
          />

        </div>


        <div>

          <span className={styles.seoToolsFooterLabel}>
            Workflow Stack
          </span>

          <strong className={styles.seoToolsFooterValue}>
            Research → Content → Optimization → Publishing
          </strong>

        </div>

      </motion.div>

    </motion.div>
  );
};


export default SEOTools;