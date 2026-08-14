import { useEffect } from "react";

import { Container, Row, Col, Button } from "react-bootstrap";
import { Tabs } from "@mantine/core";

import {
  useSearchParams,
  useLocation,
  useNavigate,
} from "react-router-dom";

import { ArrowLeft } from "lucide-react";

import CategoryCard from "../components/caseStudies/CategoryCard";
import InternshipProjects from "../components/caseStudies/InternshipProjects";
import LearningProjects from "../components/caseStudies/LearningProjects";

// ======================================================
// AI VIDEOS
// ======================================================

import AIVideos from "../components/aiVideos/AIVideos";

import { categories } from "../data/categories";

import "../styles/caseStudies.css";
import "../styles/portfolio.css";

const CaseStudies = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const location = useLocation();
  const navigate = useNavigate();

  // ======================================================
  // ACTIVE TAB
  // ======================================================

  const activeTab =
    searchParams.get("tab") || "case-studies";

  // ======================================================
  // CHECK IF THIS IS STANDALONE CASE STUDIES PAGE
  // ======================================================

  const isStandalonePage =
    location.pathname === "/case-studies";

  // ======================================================
  // RETURN TO PROJECTS SECTION
  // When coming back from a project detail page
  // ======================================================

  useEffect(() => {
    if (!location.state?.scrollToProjects) {
      return;
    }

    const timer = setTimeout(() => {
      const projectsSection =
        document.getElementById("portfolio-projects");

      if (projectsSection) {
        projectsSection.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }

      // Remove temporary navigation state
      navigate(
        location.pathname + location.search,
        {
          replace: true,
          state: {},
        }
      );
    }, 150);

    return () => clearTimeout(timer);
  }, [
    location.state,
    location.pathname,
    location.search,
    navigate,
  ]);

  // ======================================================
  // BACK TO HOME
  // Return to Home -> My Work / Projects section
  // ======================================================

  const handleBackToHome = () => {
    navigate("/", {
      state: {
        scrollToProjects: true,
      },
    });
  };

  // ======================================================
  // RENDER
  // ======================================================

  return (
    <section className="case-studies-page">

      <Container>

        {/* ==================================================
            BACK BUTTON
        ================================================== */}

        {isStandalonePage && (
          <Button
            variant="link"
            className="portfolio-back-btn"
            onClick={handleBackToHome}
          >
            <ArrowLeft size={18} />
            Back to Home
          </Button>
        )}

        {/* ==================================================
            HERO / PORTFOLIO HEADER
        ================================================== */}

        <div className="portfolio-header text-center">

          <span className="portfolio-tag">
            MY WORK
          </span>

          <h1 className="portfolio-title">
            Digital Marketing{" "}
            <span>Case Studies</span>
          </h1>

          <p className="portfolio-description">
            Explore real client campaigns, live performance marketing projects and internship work across Google Ads, Meta Ads, SEO, Email Marketing, Linkedin Ads, Analytics and Digital Marketing.
          </p>

        </div>

        {/* ==================================================
            PROJECTS / TABS
        ================================================== */}

        <div id="portfolio-projects">

          <Tabs
            value={activeTab}
            onChange={(value) => {
              setSearchParams({
                tab: value,
              });
            }}
            variant="outline"
            radius="xl"
          >

            {/* ==================================================
                TAB LIST
            ================================================== */}

            <Tabs.List
              grow
              mb="xl"
              className="portfolio-tabs"
            >

              <Tabs.Tab value="case-studies">
                Case Studies
              </Tabs.Tab>

              <Tabs.Tab value="internship">
                Internship & Live Projects
              </Tabs.Tab>

              {/* ==================================================
                  AI VIDEOS
              ================================================== */}

              <Tabs.Tab value="ai-videos">
                AI Videos
              </Tabs.Tab>

            </Tabs.List>

            {/* ==================================================
                CASE STUDIES
            ================================================== */}

            <Tabs.Panel
              value="case-studies"
              pt="xl"
            >

              <Row className="g-4">

                {categories.map((item) => (
                  <Col
                    key={item.id}
                    lg={4}
                    md={6}
                    sm={12}
                  >
                    <CategoryCard {...item} />
                  </Col>
                ))}

              </Row>

            </Tabs.Panel>

            {/* ==================================================
                INTERNSHIP & LIVE PROJECTS
            ================================================== */}

            <Tabs.Panel
              value="internship"
              pt="xl"
            >

              <InternshipProjects />

            </Tabs.Panel>


            <Tabs.Panel
              value="learning"
              pt="xl"
            >

              <LearningProjects />

            </Tabs.Panel>

            {/* ==================================================
                AI VIDEOS
            ================================================== */}

            <Tabs.Panel
              value="ai-videos"
              pt="xl"
            >

              <AIVideos />

            </Tabs.Panel>

          </Tabs>

        </div>

      </Container>

    </section>
  );
};

export default CaseStudies;