import React from "react";
import { Container } from "react-bootstrap";


// ======================================================
// SEO CASE STUDY COMPONENTS
// ======================================================

import SEOHero from "../components/caseStudies/seo/SEOHero";

import SEOBrief from "../components/caseStudies/seo/SEOBrief";

import KeywordDirection from "../components/caseStudies/seo/KeywordDirection";

import ContentArchitecture from "../components/caseStudies/seo/ContentArchitecture";

import OnPageOptimization from "../components/caseStudies/seo/OnPageOptimization";

import OptimizationProcess from "../components/caseStudies/seo/OptimizationProcess";

import SearchAppearance from "../components/caseStudies/seo/SearchAppearance";

import ContentShowcase from "../components/caseStudies/seo/ContentShowcase";

import SEOChecklist from "../components/caseStudies/seo/SEOChecklist";

import SEOTools from "../components/caseStudies/seo/SEOTools";

import SEOOutcome from "../components/caseStudies/seo/SEOOutcome";


// ======================================================
// SEO CASE STUDY ASSETS
// ======================================================

import blogPreview from "../assets/campaigns/seo/instagram-marketing/blog-preview.jpeg";


// ======================================================
// SEO PAGE STYLES
// ======================================================

import styles from "../components/caseStudies/seo/SEOCaseStudy.module.scss";
// ======================================================
// SEO CASE STUDY PAGE
// ======================================================

const SEOCaseStudy = () => {

  return (

    <main className={styles.seoCaseStudyPage}>

      <Container className={styles.seoContainer}>


        {/* ==================================================
            HERO SECTION
        ================================================== */}

        <section className={styles.heroSection}>

          <SEOHero />

        </section>


        {/* ==================================================
            01 — THE SEO BRIEF
        ================================================== */}

        <section className={styles.fullWidthSection}>

          <SEOBrief />

        </section>


        {/* ==================================================
            02 — KEYWORD DIRECTION
            03 — CONTENT ARCHITECTURE
        ================================================== */}

        <section className={styles.strategyGrid}>


          {/* ================================================
              02 — KEYWORD DIRECTION
          ================================================ */}

          <div className={styles.keywordColumn}>

            <KeywordDirection />

          </div>


          {/* ================================================
              03 — CONTENT ARCHITECTURE
          ================================================ */}

          <div className={styles.architectureColumn}>

            <ContentArchitecture />

          </div>


        </section>


        {/* ==================================================
            04 — ON-PAGE SEO OPTIMIZATION
            05 — OPTIMIZATION PROCESS
        ================================================== */}

        <section className={styles.optimizationGrid}>


          {/* ================================================
              04 — ON-PAGE SEO OPTIMIZATION
          ================================================ */}

          <div className={styles.onPageColumn}>

            <OnPageOptimization />

          </div>


          {/* ================================================
              05 — OPTIMIZATION PROCESS
          ================================================ */}

          <div className={styles.processColumn}>

            <OptimizationProcess />

          </div>


        </section>


        {/* ==================================================
            06 — SEARCH APPEARANCE PREVIEW
        ================================================== */}

        <section className={styles.fullWidthSection}>

          <SearchAppearance />

        </section>


        {/* ==================================================
            07 — CONTENT SHOWCASE
        ================================================== */}

        <section className={styles.fullWidthSection}>

          <ContentShowcase
            image={blogPreview}
            blogUrl="https://sqdigital.mydt.in/instagram-marketing-for-small-business-in-india/"
          />

        </section>


        {/* ==================================================
            08 — SEO CHECKLIST
        ================================================== */}

        <section className={styles.fullWidthSection}>

          <SEOChecklist />

        </section>


        {/* ==================================================
            BOTTOM GRID

            09 — TOOLS USED
            10 — KEY LEARNINGS & OUTCOME
        ================================================== */}

        <section className={styles.bottomGrid}>


          {/* ================================================
              09 — TOOLS USED
          ================================================ */}

          <div className={styles.toolsColumn}>

            <SEOTools />

          </div>


          {/* ================================================
              10 — KEY LEARNINGS & OUTCOME
          ================================================ */}

          <div className={styles.outcomeColumn}>

            <SEOOutcome />

          </div>


        </section>


      </Container>

    </main>

  );
};


export default SEOCaseStudy;