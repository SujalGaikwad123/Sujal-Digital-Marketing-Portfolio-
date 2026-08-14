import { useState } from "react";

import {
  Award,
  ExternalLink,
  FileCheck2,
  GraduationCap,
  X,
  ChevronRight,
  BriefcaseBusiness,
  CalendarDays,
} from "lucide-react";

import "./Certifications.css";

// ======================================================
// CERTIFICATION & CREDENTIAL DATA
// ======================================================

const certifications = [
  // ====================================================
  // DIGITAL MARKETING
  // ====================================================

  {
    id: 1,
    category: "Digital Marketing",
    status: "Completed",
    provider: "Digital Trainee",
    title:
      "AI Powered & Performance Driven Practical Agency Style Digital Marketing Course",
    description:
      "Completed an AI-powered, performance-driven practical digital marketing course with an agency-style approach.",
    issueDate: "August 7, 2026",
    certificateId: "DT9864",
    type: "Professional Certification",
    accent: "marketing",
    logo: "DM",
    file: "/Certifications/DT-Master-Program-certificate.pdf",
    featured: true,
  },

  {
    id: 2,
    category: "Technology",
    status: "Completed",
    provider: "Digital Trainee",
    title: "Website Design Using Wordpress",
    description:
      "Completed a practical Website Design program using WordPress.",
    issueDate: "August 7, 2026",
    certificateId: "DT9864",
    type: "Course Completion",
    accent: "web",
    logo: "WP",
    file: "/Certifications/Dt-Website-Design-Certificate.pdf",
    featured: true,
  },

  // ====================================================
  // DESIGN & CREATIVE
  // ====================================================

  {
    id: 3,
    category: "Design & Creative",
    status: "Completed",
    provider: "Digital Trainee",
    title: "Graphics & Video Editing Using Canva",
    description:
      "Completed a Graphics & Video Editing program using Canva.",
    issueDate: "August 7, 2026",
    certificateId: "DT9864",
    type: "Course Completion",
    accent: "marketing",
    logo: "CV",
    file: "/Certifications/DT-Graphics-&-Video-Editing-certificate.pdf",
    featured: true,
  },

  {
    id: 4,
    category: "Digital Marketing",
    status: "Earned",
    provider: "Google",
    title: "Google Ads Search Certification",
    description:
      "Professional certification focused on Google Ads Search campaigns, campaign optimization, and search advertising fundamentals.",
    issueDate: "August 6, 2026",
    certificateId: "190838544",
    type: "Professional Certification",
    accent: "google",
    logo: "G",
    file: "/Certifications/GoogleAdsCertificate.pdf",
    featured: true,
  },

  // ====================================================
  // EXPERIENCE & INTERNSHIPS
  // ====================================================

  {
    id: 5,
    category: "Experience & Internships",
    status: "Completed",
    provider: "Digitize Brand Hub (India) Pvt Ltd",
    title: "Digital Marketing Internship",
    description:
      "Completed an internship as a Digital Marketing Intern at Digitize Brand Hub (India) Pvt Ltd from May 7, 2026 to August 7, 2026.",
    issueDate: "August 7, 2026",
    certificateId: "DB9864",
    type: "Internship Credential",
    accent: "ihsuk",
    logo: "DM",
    file: "/Certifications/Internship-certificate.pdf",
    featured: true,
  },

 {
  id: 6,
  category: "Experience & Internships",
  status: "Completed",
  provider: "Eccentric Infotech Private Limited",
  title: "Full-Stack Development Internship",
  description:
    "Successfully completed a Full Stack Developer internship at Eccentric Infotech Private Limited, gaining practical exposure to full stack web application development, responsive UI development, backend modules and APIs, database integration, debugging, testing, and deployment support.",
  issueDate: "April 30, 2026",
  certificateId: "Internship Completion Certificate",
  type: "Internship Credential",
  accent: "ihsuk",
  logo: "EI",
  file:"/Certifications/Eccentric-Infotech-Full-Stack-Internship-Certificate.pdf",
  featured: false,
},

  // ====================================================
  // ANALYTICS
  // ====================================================

  {
    id: 7,
    category: "Analytics",
    status: "Completed",
    provider: "Deloitte / Forage",
    title: "Data Analytics Job Simulation",
    description:
      "Completed practical tasks involving data analysis and forensic technology through Deloitte's job simulation.",
    issueDate: "March 10, 2025",
    certificateId: "",
    type: "Job Simulation",
    accent: "deloitte",
    logo: "D",
    file: "/Certifications/Data Analytics.pdf",
    featured: false,
  },

  // ====================================================
  // TECHNOLOGY
  // ====================================================

  {
    id: 8,
    category: "Technology",
    status: "Certified",
    provider: "NPTEL",
    title: "Programming In Java",
    description:
      "NPTEL online certification for successfully completing the 12-week Programming In Java course with a consolidated score of 85%.",
    issueDate: "October 2025",
    certificateId: "NPTEL25CS110S465200182",
    type: "Professional Certification",
    accent: "nptel",
    logo: "NP",
    file: "/Certifications/Programming In Java.pdf",
    featured: true,
  },

  {
    id: 9,
    category: "Technology",
    status: "Certified",
    provider: "NPTEL",
    title: "Fundamentals of Object Oriented Programming",
    description:
      "NPTEL online certification for successfully completing the 12-week Fundamentals of Object Oriented Programming course with a consolidated score of 69%.",
    issueDate: "April 2025",
    certificateId: "NPTEL25CS34S652302336",
    type: "Professional Certification",
    accent: "nptel",
    logo: "NP",
    file: "/Certifications/Fundamentals of Object Oriented Programming.pdf",
    featured: true,
  },

  // ====================================================
  // RESEARCH & PUBLICATIONS
  // ====================================================

  {
    id: 10,
    category: "Research & Publications",
    status: "Published",
    provider:
      "International Journal for Research Trends and Innovation (IJRTI)",
    title:
      "A Blockchain System for Secure Academic Credit Transfer and Certificate Verification",
    description:
      "Research paper published in the International Journal for Research Trends and Innovation (IJRTI), focusing on blockchain-based academic credit transfer and certificate verification.",
    issueDate: "March 2026",
    certificateId: "IJRTI2603130",
    type: "Research Paper Publication",
    accent: "ijrti",
    logo: "IJ",
    file: "/Certifications/IJRTI.pdf",
    featured: true,
  },
];

// ======================================================
// FILTERS
// ======================================================

const filters = [
  "All",
  "Digital Marketing",
  "Design & Creative",
  "Experience & Internships",
  "Analytics",
  "Technology",
  "Research & Publications",
];

// ======================================================
// COMPONENT
// ======================================================

const Certifications = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  // ====================================================
  // FILTER CERTIFICATIONS
  // ====================================================

  const filteredCertificates =
    activeFilter === "All"
      ? certifications
      : certifications.filter(
          (certificate) => certificate.category === activeFilter
        );

  // ====================================================
  // EARNED CERTIFICATION COUNT
  // ====================================================

  const earnedCount = certifications.filter(
    (certificate) =>
      certificate.status === "Earned" ||
      certificate.status === "Certified" ||
      certificate.status === "Completed"
  ).length;

  // ====================================================
  // OPEN CERTIFICATE
  // ====================================================

  const openCertificate = (certificate) => {
    if (!certificate.file) {
      return;
    }

    setSelectedCertificate(certificate);

    // Prevent background page scrolling
    document.body.style.overflow = "hidden";
  };

  // ====================================================
  // CLOSE CERTIFICATE
  // ====================================================

  const closeCertificate = () => {
    setSelectedCertificate(null);

    // Restore background scrolling
    document.body.style.overflow = "";
  };

  // ====================================================
  // KEYBOARD SUPPORT
  // ====================================================

  const handleKeyDown = (event) => {
    if (event.key === "Escape") {
      closeCertificate();
    }
  };

  return (
    <section className="certifications-section">
      {/* ==================================================
          BACKGROUND GLOWS
      ================================================== */}

      <div className="certification-glow certification-glow-one"></div>

      <div className="certification-glow certification-glow-two"></div>

      <div className="container">
        {/* ==================================================
            SECTION HEADER
        ================================================== */}

        <div className="certifications-header">
          <span className="certifications-eyebrow">
            <Award size={15} />
            My Credentials
          </span>

          <h2 className="certifications-title">
            Certifications &amp; Credentials
          </h2>

          <p className="certifications-description">
            Professional certifications, job simulations, technical
            credentials, and internship achievements that reflect my
            continuous learning journey across digital marketing,
            analytics, and technology.
          </p>
        </div>

        {/* ==================================================
            FILTERS
        ================================================== */}

        <div className="certification-filters">
          {filters.map((filter) => (
            <button
              type="button"
              key={filter}
              className={`certification-filter ${
                activeFilter === filter ? "active" : ""
              }`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* ==================================================
            CERTIFICATION GRID
        ================================================== */}

        <div className="certifications-grid">
          {filteredCertificates.map((certificate) => (
            <article
              className={`certification-card ${
                certificate.featured
                  ? "certification-card-featured"
                  : ""
              } ${
                certificate.category === "Experience & Internships"
                  ? "certification-card-experience"
                  : ""
              } ${
                !certificate.file
                  ? "certification-card-placeholder"
                  : ""
              }`}
              key={certificate.id}
            >
              {/* ==================================================
                  CERTIFICATE IMAGE / PDF
              ================================================== */}

              <div className="certification-preview">
                {/* ==================================================
                    ACTUAL PDF CERTIFICATE

                    PDF IS ALWAYS VISIBLE BY DEFAULT
                ================================================== */}

                {certificate.file ? (
                  <iframe
                    src={`${encodeURI(
                      certificate.file
                    )}#toolbar=0&navpanes=0&scrollbar=0&page=1&view=Fit`}
                    title={`${certificate.title} certificate preview`}
                    className="certification-pdf-preview"
                    loading="lazy"
                  />
                ) : (
                  /* ==================================================
                     PLACEHOLDER FOR FUTURE CERTIFICATES
                  ================================================== */

                  <div
                    className={`certification-placeholder-preview certification-placeholder-${certificate.accent}`}
                  >
                    <div className="placeholder-logo">
                      {certificate.logo}
                    </div>

                    <span className="placeholder-category">
                      DIGITAL MARKETING
                    </span>

                    <h3>{certificate.title}</h3>
                  </div>
                )}
              </div>

              {/* ==================================================
                  HOVER OVERLAY
                  COVERS THE COMPLETE CARD INCLUDING TITLE
              ================================================== */}

              <div className="certification-hover-overlay">
                <div className="certification-hover-content">
                  {/* Provider */}

                  <span className="certification-hover-provider">
                    {certificate.provider}
                  </span>

                  {/* Title */}

                  <h3 className="certification-hover-title">
                    {certificate.title}
                  </h3>

                  {/* Description */}

                  <p className="certification-hover-description">
                    {certificate.description}
                  </p>

                  {/* Issue Date */}

                  {certificate.issueDate && (
                    <div className="certification-hover-date">
                      <CalendarDays size={14} />

                      <span>
                        Issued {certificate.issueDate}
                      </span>
                    </div>
                  )}

                  {/* ==================================================
                      VIEW CREDENTIAL
                  ================================================== */}

                  {certificate.file && (
                    <button
                      type="button"
                      className="certificate-view-button"
                      onClick={() =>
                        openCertificate(certificate)
                      }
                    >
                      <span>View Credential</span>

                      <ExternalLink size={16} />
                    </button>
                  )}
                </div>
              </div>

              {/* ==================================================
                  CERTIFICATE TITLE
                  EXTRA SPACE BELOW THE CERTIFICATE IMAGE
              ================================================== */}

              <div className="certification-title-bottom">
                {certificate.title}
              </div>
            </article>
          ))}
        </div>

        {/* ==================================================
            CREDENTIAL SUMMARY
        ================================================== */}

        <div className="certification-summary">
          <div className="summary-item">
            <div className="summary-icon">
              <Award size={23} />
            </div>

            <div>
              <strong>{earnedCount}</strong>
              <span>Credentials &amp; Achievements</span>
            </div>
          </div>

          <div className="summary-divider"></div>

          <div className="summary-item">
            <div className="summary-icon">
              <BriefcaseBusiness size={23} />
            </div>

            <div>
              <strong>Experience</strong>
              <span>Internship Credential</span>
            </div>
          </div>

          <div className="summary-divider"></div>

          <div className="summary-item">
            <div className="summary-icon">
              <GraduationCap size={23} />
            </div>

            <div>
              <strong>Continuous</strong>
              <span>Learning Journey</span>
            </div>
          </div>
        </div>
      </div>

      {/* ==================================================
          CERTIFICATE PREVIEW MODAL
      ================================================== */}

      {selectedCertificate && (
        <div
          className="certificate-modal-overlay"
          onClick={closeCertificate}
          onKeyDown={handleKeyDown}
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedCertificate.title} certificate preview`}
          tabIndex="-1"
        >
          <div
            className="certificate-modal"
            onClick={(event) => event.stopPropagation()}
          >
            {/* ==================================================
                MODAL HEADER
            ================================================== */}

            <div className="certificate-modal-header">
              <div className="certificate-modal-heading">
                <span>{selectedCertificate.provider}</span>

                <h3>{selectedCertificate.title}</h3>
              </div>

              <button
                type="button"
                className="certificate-modal-close"
                onClick={closeCertificate}
                aria-label="Close certificate preview"
              >
                <X size={21} />
              </button>
            </div>

            {/* ==================================================
                FULL CERTIFICATE VIEW
            ================================================== */}

            <div className="certificate-modal-body">
              <div className="certificate-fit-container">
                <iframe
                  src={`${encodeURI(
                    selectedCertificate.file
                  )}#toolbar=0&navpanes=0&scrollbar=0&page=1&view=Fit&zoom=page-fit`}
                  title={`${selectedCertificate.title} Certificate`}
                  className="certificate-frame"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Certifications;