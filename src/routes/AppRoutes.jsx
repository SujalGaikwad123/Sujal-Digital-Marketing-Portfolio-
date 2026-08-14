import { BrowserRouter, Routes, Route } from "react-router-dom";

import ScrollToTop from "../components/ScrollToTop";

// ======================================================
// MAIN WEBSITE
// ======================================================

import App from "../App";

// ======================================================
// CASE STUDIES
// ======================================================

import CaseStudies from "../pages/CaseStudies";
import CategoryPage from "../pages/CategoryPage";
import CampaignDetail from "../pages/CampaignDetail";
import SEOCaseStudy from "../pages/SEOCaseStudy";

// ======================================================
// BLOG
// ======================================================

import Blog from "../pages/Blog";
import BackToTop from "../components/BackToTop";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      {/* ==================================================
          GLOBAL SCROLL RESET
          ================================================== */}

      <BackToTop />

      <ScrollToTop />

      <Routes>
        {/* ==================================================
            HOME
            ================================================== */}

        <Route path="/" element={<App />} />

        {/* ==================================================
            STANDALONE CASE STUDIES / PORTFOLIO
            ================================================== */}

        <Route path="/case-studies" element={<CaseStudies />} />

        {/* ==================================================
            SEO CASE STUDY DETAIL
            ================================================== */}

        <Route path="/case-studies/seo/:slug" element={<SEOCaseStudy />} />

        {/* ==================================================
            CATEGORY PAGE
            ================================================== */}

        <Route path="/case-studies/:category" element={<CategoryPage />} />

        {/* ==================================================
            CAMPAIGN / PROJECT DETAIL
            ================================================== */}

        <Route
          path="/case-studies/:category/:slug"
          element={<CampaignDetail />}
        />

        {/* ==================================================
            BLOG
            ================================================== */}

        <Route path="/blog" element={<Blog />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
