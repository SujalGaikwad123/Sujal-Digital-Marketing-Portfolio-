import {
  BriefcaseBusiness,
  Code2,
  Megaphone,
  CheckCircle2,
} from "lucide-react";

import "./Experience.css";

const Experience = () => {
  const experiences = [
    {
      type: "Digital Marketing Internship",
      period: "3 Months",
      title: "Digital Marketing Intern",
      company: "Digitize Brand",
      location: "India",
      description:
        "Worked on practical digital marketing activities with a focus on paid advertising, social media marketing, lead generation, content, and campaign-related tasks.",
      contributions: [
        "Worked with Meta Ads and lead generation campaigns.",
        "Supported social media marketing and content-related activities.",
        "Worked on audience research and campaign planning.",
        "Gained practical exposure to Google Ads and performance marketing.",
        "Worked with marketing analytics and campaign performance data.",
      ],
      skills: [
        "Meta Ads",
        "Google Ads",
        "Lead Generation",
        "SMM",
        "Marketing Analytics",
      ],
      icon: Megaphone,
      featured: true,
    },

    {
      type: "IT / Software Development Internship",
      period: "4 Months",
      title: "Full Stack Developer Intern",
      company: "Eccentric Infotech Private Limited.",
      location: "India",
      description:
        "Worked on business application development with a focus on frontend development, data-driven interfaces, reporting, and user experience. The experience also strengthened my analytical and technical understanding, which I now apply to digital marketing, performance analysis, and data-driven decision making.",
      contributions: [
        "Developed responsive and user-friendly application interfaces using React, JavaScript, TailwindCSS, and reusable components.",
        "Worked with business data and reporting interfaces, gaining practical experience in understanding and presenting data clearly.",
        "Created data visualizations using Recharts, strengthening my ability to analyze metrics and communicate performance insights visually.",
        "Worked with REST APIs, debugging, and application functionality, building strong problem-solving and technical troubleshooting skills.",
        "Developed an understanding of user experience, business requirements, and data-driven decision making that supports my current focus on digital marketing and marketing analytics.",
      ],
      skills: [
        "React",
        "JavaScript",
        "MERN Stack",
        "REST APIs",
        "Data Visualization",
        "Marketing Analytics",
        "UI/UX",
        "TailwindCSS",
        "Git",
        "GitHub",
      ],
      icon: Code2,
      featured: false,
    },
  ];

  return (
    <section className="experience-section" id="experience">
      {/* ==================================================
          SECTION HEADER
      ================================================== */}

      <div className="experience-heading">
        <span className="experience-eyebrow">
          My Journey
        </span>

        <h2>Experience</h2>

        <p>
          My professional experience across digital marketing,
          technology, analytics, and data-driven digital experiences.
        </p>
      </div>

      {/* ==================================================
          TIMELINE
      ================================================== */}

      <div className="experience-timeline">
        {/* Gradient Timeline Line */}
        <div className="experience-line"></div>

        {experiences.map((experience, index) => {
          const Icon = experience.icon;

          return (
            <div
              className={`experience-item ${
                index % 2 === 0
                  ? "experience-item-left"
                  : "experience-item-right"
              }`}
              key={`${experience.company}-${experience.title}`}
            >
              {/* ==================================================
                  EXPERIENCE CARD
              ================================================== */}

              <div className="experience-card">
                {/* Card Top */}
                <div className="experience-card-top">
                  <span className="experience-type">
                    {experience.type}
                  </span>

                  <span className="experience-period">
                    {experience.period}
                  </span>
                </div>

                {/* Title */}
                <h3>{experience.title}</h3>

                {/* Company */}
                <div className="experience-company">
                  {experience.company}
                </div>

                {/* Location */}
                <div className="experience-location">
                  {experience.location}
                </div>

                {/* Description */}
                <p className="experience-description">
                  {experience.description}
                </p>

                {/* Contributions */}
                <div className="experience-contributions">
                  <h4>Key Contributions</h4>

                  <ul>
                    {experience.contributions.map(
                      (contribution, contributionIndex) => (
                        <li key={contributionIndex}>
                          <span className="contribution-dot">
                            <CheckCircle2 size={11} />
                          </span>

                          <span>{contribution}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>

                {/* Skills */}
                <div className="experience-skills">
                  {experience.skills.map((skill) => (
                    <span
                      className="experience-skill"
                      key={skill}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* ==================================================
                  TIMELINE MARKER
              ================================================== */}

              <div className="experience-marker">
                <div className="experience-marker-glow"></div>

                <div className="experience-marker-icon">
                  <Icon
                    size={21}
                    strokeWidth={1.8}
                  />
                </div>
              </div>

              {/* ==================================================
                  EMPTY SIDE
              ================================================== */}

              <div className="experience-spacer"></div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Experience;