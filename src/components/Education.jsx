import React from "react";
import "./Education.css";
import { FaGraduationCap } from "react-icons/fa";
import { motion } from "framer-motion";

// ======================================================
// EDUCATION DATA
// ======================================================

const educationData = [
 
  {
    id: 1,
    status: "Recently Completed",
    degree: "Master of Computer Applications (MCA)",
    college: "Pillai College of Engineering and Technology, Mumbai",
    year: "2024 - 2026",
    description:
      "Advanced studies in computer applications with a focus on software development, web technologies, data, programming, and emerging technologies, along with an interest in applying technology to digital marketing and business growth.",
  },

  {
    id: 2,
    status: "Completed",
    degree: "Bachelor of Computer Applications (BCA)",
    college: "Kisan Veer Mahavidyalaya, Wai",
    year: "2021 - 2024",
    description:
      "Built a strong foundation in computer applications, programming, databases, web technologies, and software development, while developing an interest in digital marketing, online business, and technology-driven growth.",
  },
];

// ======================================================
// EDUCATION COMPONENT
// ======================================================

const Education = () => {
  return (
    <section id="education" className="education-section">

      {/* ==================================================
          SECTION HEADER
      ================================================== */}

      <motion.div
        className="education-header"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >

        <span className="education-label">
          ACADEMIC BACKGROUND
        </span>

        <h2 className="education-title">
          Education
        </h2>

        <p className="education-subtitle">
          My academic journey and foundation in technology,
          software development, and digital growth.
        </p>

      </motion.div>

      {/* ==================================================
          EDUCATION TIMELINE
      ================================================== */}

      <div className="education-timeline">

        {educationData.map((education, index) => (

          <motion.div
            className="education-item"
            key={education.id}
            initial={{
              opacity: 0,
              x: index % 2 === 0 ? -50 : 50,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.7,
              delay: index * 0.15,
            }}
            viewport={{ once: true, amount: 0.2 }}
          >

            {/* ==================================================
                TIMELINE ICON
            ================================================== */}

            <div className="education-icon">

              <FaGraduationCap />

            </div>

            {/* ==================================================
                EDUCATION CARD
            ================================================== */}

            <div className="education-card">

              {/* Status */}

              <span className="education-status">
                {education.status}
              </span>

              {/* Degree */}

              <h3 className="education-degree">
                {education.degree}
              </h3>

              {/* College */}

              <h4 className="education-college">
                {education.college}
              </h4>

              {/* Year */}

              <div className="education-year">
                {education.year}
              </div>

              {/* Description */}

              <p className="education-description">
                {education.description}
              </p>

            </div>

          </motion.div>

        ))}

      </div>

    </section>
  );
};

export default Education;