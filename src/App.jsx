import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";

// ======================================================
// MAIN WEBSITE COMPONENTS
// ======================================================

import { NavBar } from "./components/NavBar";
import { Banner } from "./components/Banner";
import About from "./components/About";
import { Skills } from "./components/Skills";
import CaseStudies from "./pages/CaseStudies";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import Experience from "./components/Experience";
import Certifications from "./components/Certifications";
import Education from "./components/Education";
import BackToTop from "./components/BackToTop";

// ======================================================
// APP
// ======================================================

function App() {
  const location = useLocation();

  // ======================================================
  // RETURN TO MY WORK / PROJECTS SECTION
  // ======================================================

  useEffect(() => {
    if (!location.state?.scrollToProjects) {
      return;
    }

    const timer = setTimeout(() => {
      const projectsSection = document.getElementById("my-work");

      if (projectsSection) {
        projectsSection.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }

      // Clear temporary navigation state
      window.history.replaceState(
        {},
        "",
        window.location.pathname + window.location.search,
      );
    }, 150);

    return () => clearTimeout(timer);
  }, [location.state]);

  return (
    <div>
      {/* ==================================================
          GLOBAL NAVBAR
      ================================================== */}

      <NavBar />

      {/* ==================================================
          HOME PAGE CONTENT
      ================================================== */}

      <Banner />

      <About />

      <Skills />

      {/* ==================================================
          EXPERIENCE
      ================================================== */}

      <section id="experience">
        <Experience />
      </section>

      {/* ==================================================
          CERTIFICATIONS
      ================================================== */}

      <section id="certifications">
        <Certifications />
      </section>

      {/* ==================================================
    EDUCATION
================================================== */}

      <section id="education">
        <Education />
      </section>

      {/* ==================================================
    MY WORK / PROJECTS
================================================== */}

      <section id="my-work">
        <CaseStudies />
      </section>

      {/* ==================================================
          CONTACT
      ================================================== */}

      <section id="connect">
        <Contact />
      </section>

      {/* ==================================================
          BACK TO TOP
      ================================================== */}

      <BackToTop />

      {/* ==================================================
          GLOBAL FOOTER
      ================================================== */}

      <Footer />
    </div>
  );
}

export default App;
