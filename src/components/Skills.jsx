import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import "./Skills.css";

import { motion } from "framer-motion";

import {
  FaGoogle,
  FaFacebook,
  FaLinkedin,
  FaReact,
} from "react-icons/fa";

import { SiCanva } from "react-icons/si";

import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpenCheck,
  ChartNoAxesCombined,
  Code2,
  FileBarChart,
  FileSearch,
  Gauge,
  Goal,
  Layers3,
  Mail,
  Megaphone,
  Palette,
  SearchCheck,
  Sparkles,
  Share2,
  Tag,
  Target,
  UserPlus,
  UsersRound,
  KeyRound,
} from "lucide-react";


// ============================================================
// SKILLS SECTION
// ============================================================

export const Skills = () => {

  // ==========================================================
  // SKILLS DATA
  //
  // Each card contains:
  // - Main capability
  // - Professional discipline
  // - Practical application areas
  // - A unique icon matching the skill
  // ==========================================================

  const skills = [

    // ========================================================
    // PERFORMANCE MARKETING
    // ========================================================

    {
      name: "Google Ads",
      category: "Performance Marketing",
      capabilities: [
        "Campaign Setup",
        "Audience Targeting",
        "Optimization",
      ],
      icon: <FaGoogle />,
    },

    {
      name: "Meta Ads",
      category: "Paid Social",
      capabilities: [
        "Lead Generation",
        "Audience Testing",
        "Campaign Optimization",
      ],
      icon: <FaFacebook />,
    },

    {
      name: "LinkedIn Ads",
      category: "B2B Advertising",
      capabilities: [
        "Audience Targeting",
        "Campaign Management",
        "Lead Generation",
      ],
      icon: <FaLinkedin />,
    },

    {
      name: "Campaign Management",
      category: "Performance Marketing",
      capabilities: [
        "Campaign Planning",
        "Budget Monitoring",
        "Performance Optimization",
      ],
      icon: <Megaphone />,
    },

    {
      name: "Lead Generation",
      category: "Acquisition & Conversion",
      capabilities: [
        "Lead Campaigns",
        "Audience Segmentation",
        "Lead Qualification",
      ],
      icon: <UserPlus />,
    },

    {
      name: "Conversion Tracking",
      category: "Measurement",
      capabilities: [
        "Conversion Events",
        "Campaign Tracking",
        "Performance Measurement",
      ],
      icon: <Goal />,
    },


    // ========================================================
    // SEO & ORGANIC GROWTH
    // ========================================================

    {
      name: "SEO",
      category: "Organic Search",
      capabilities: [
        "Search Optimization",
        "Keyword Strategy",
        "Content Optimization",
      ],
      icon: <SearchCheck />,
    },

    {
      name: "On-Page SEO",
      category: "SEO Optimization",
      capabilities: [
        "Meta Optimization",
        "Content Structure",
        "Internal Linking",
      ],
      icon: <FileSearch />,
    },

    {
      name: "Keyword Research",
      category: "Search Strategy",
      capabilities: [
        "Keyword Discovery",
        "Search Intent",
        "Keyword Mapping",
      ],
      icon: <KeyRound />,
    },

    {
      name: "Technical SEO",
      category: "Technical Optimization",
      capabilities: [
        "Technical Audits",
        "Indexing Basics",
        "Site Optimization",
      ],
      icon: <Gauge />,
    },


    // ========================================================
    // ANALYTICS & TRACKING
    // ========================================================

    {
      name: "Google Analytics 4",
      category: "Marketing Analytics",
      capabilities: [
        "Traffic Analysis",
        "User Behaviour",
        "Conversion Insights",
      ],
      icon: <BarChart3 />,
    },

    {
      name: "Google Tag Manager",
      category: "Tracking & Measurement",
      capabilities: [
        "Tag Management",
        "Event Tracking",
        "Conversion Tracking",
      ],
      icon: <Tag />,
    },

    {
      name: "Marketing Analytics",
      category: "Performance Analysis",
      capabilities: [
        "KPI Tracking",
        "Performance Reporting",
        "Data Visualization",
      ],
      icon: <ChartNoAxesCombined />,
    },

    {
      name: "Reporting & Analysis",
      category: "Performance Insights",
      capabilities: [
        "Campaign Reporting",
        "Data Interpretation",
        "Optimization Insights",
      ],
      icon: <FileBarChart />,
    },


    // ========================================================
    // SOCIAL MEDIA & CONTENT
    // ========================================================

    {
      name: "Social Media Marketing",
      category: "Social Growth",
      capabilities: [
        "Content Strategy",
        "Content Scheduling",
        "Audience Engagement",
      ],
      icon: <Share2 />,
    },

    {
      name: "Content Marketing",
      category: "Content Strategy",
      capabilities: [
        "Content Planning",
        "Audience Research",
        "Content Optimization",
      ],
      icon: <BookOpenCheck />,
    },

    {
      name: "Email Marketing",
      category: "Lifecycle Marketing",
      capabilities: [
        "Campaign Planning",
        "Audience Segmentation",
        "Performance Tracking",
      ],
      icon: <Mail />,
    },

    {
      name: "Canva",
      category: "Creative & Content",
      capabilities: [
        "Social Creatives",
        "Ad Design",
        "Marketing Assets",
      ],
      icon: <SiCanva />,
    },

    {
      name: "AI-Assisted Marketing",
      category: "Research & Productivity",
      capabilities: [
        "Marketing Research",
        "Content Ideation",
        "Workflow Assistance",
      ],
      icon: <Sparkles />,
    },


    // ========================================================
    // TECHNICAL BACKGROUND
    // ========================================================

    {
      name: "Technical Background",
      category: "Web & Technology",
      capabilities: [
        "React & JavaScript",
        "HTML & CSS",
        "REST APIs",
      ],
      icon: <Code2 />,
    },


    // ========================================================
    // PROFESSIONAL STRENGTHS
    // ========================================================

    {
      name: "Professional Strengths",
      category: "Work & Collaboration",
      capabilities: [
        "Client Communication",
        "Team Collaboration",
        "Analytical Thinking",
      ],
      icon: <UsersRound />,
    },

  ];


  // ==========================================================
  // CAROUSEL STATE
  // ==========================================================

  const [activeIndex, setActiveIndex] = useState(0);

  const [isPaused, setIsPaused] = useState(false);

  const touchStartX = useRef(null);


  // ==========================================================
  // NEXT SLIDE
  // ==========================================================

  const nextSlide = useCallback(() => {
    setActiveIndex((current) =>
      (current + 1) % skills.length
    );
  }, [skills.length]);


  // ==========================================================
  // PREVIOUS SLIDE
  // ==========================================================

  const previousSlide = useCallback(() => {
    setActiveIndex((current) =>
      (current - 1 + skills.length) % skills.length
    );
  }, [skills.length]);


  // ==========================================================
  // AUTO PLAY
  // ==========================================================

  useEffect(() => {

    if (isPaused) {
      return undefined;
    }

    const interval = window.setInterval(() => {
      nextSlide();
    }, 3200);

    return () => {
      window.clearInterval(interval);
    };

  }, [isPaused, nextSlide]);


  // ==========================================================
  // KEYBOARD NAVIGATION
  // ==========================================================

  useEffect(() => {

    const handleKeyDown = (event) => {

      if (event.key === "ArrowRight") {
        nextSlide();
      }

      if (event.key === "ArrowLeft") {
        previousSlide();
      }

    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };

  }, [nextSlide, previousSlide]);


  // ==========================================================
  // CALCULATE CARD POSITION
  // ==========================================================

  const getRelativePosition = (index) => {

    let difference = index - activeIndex;

    const total = skills.length;

    if (difference > total / 2) {
      difference -= total;
    }

    if (difference < -total / 2) {
      difference += total;
    }

    return difference;
  };


  // ==========================================================
  // CARD POSITION CLASS
  // ==========================================================

  const getCardPositionClass = (position) => {

    if (position === 0) {
      return "skill-card-active";
    }

    if (position === -1) {
      return "skill-card-left-1";
    }

    if (position === -2) {
      return "skill-card-left-2";
    }

    if (position === -3) {
      return "skill-card-left-3";
    }

    if (position === 1) {
      return "skill-card-right-1";
    }

    if (position === 2) {
      return "skill-card-right-2";
    }

    if (position === 3) {
      return "skill-card-right-3";
    }

    return "skill-card-hidden";
  };


  // ==========================================================
  // TOUCH / SWIPE
  // ==========================================================

  const handleTouchStart = (event) => {

    touchStartX.current =
      event.touches[0].clientX;
  };


  const handleTouchEnd = (event) => {

    if (touchStartX.current === null) {
      return;
    }

    const touchEndX =
      event.changedTouches[0].clientX;

    const difference =
      touchStartX.current - touchEndX;

    if (Math.abs(difference) > 50) {

      if (difference > 0) {
        nextSlide();
      } else {
        previousSlide();
      }
    }

    touchStartX.current = null;
  };


  // ==========================================================
  // COMPONENT
  // ==========================================================

  return (

    <section
      className="skill"
      id="skills"
    >

      {/* ======================================================
          BACKGROUND EFFECTS
      ====================================================== */}

      <div className="skills-background">

        <div className="skills-glow skills-glow-left" />

        <div className="skills-glow skills-glow-center" />

        <div className="skills-glow skills-glow-right" />

      </div>


      <div className="skills-container">


        {/* ====================================================
            SECTION HEADER
        ==================================================== */}

        <motion.div
          className="skills-header"

          initial={{
            opacity: 0,
            y: 35,
          }}

          whileInView={{
            opacity: 1,
            y: 0,
          }}

          transition={{
            duration: 0.7,
          }}

          viewport={{
            once: true,
            amount: 0.3,
          }}
        >

          <div className="skills-top-symbol">

            <span />

            <span />

          </div>


          <div className="skills-eyebrow">

            <span className="skills-eyebrow-dot" />

            <span>
              MY EXPERTISE
            </span>

            <span className="skills-eyebrow-dot" />

          </div>


          <h2 className="skills-title">

            Skills That{" "}

            <span>
              Drive Results
            </span>

          </h2>


          <p className="skills-description">

            A practical blend of performance marketing,
            SEO, analytics, content strategy, and technical
            expertise used to create, measure, and optimize
            digital growth initiatives.

          </p>

        </motion.div>


        {/* ====================================================
            CAROUSEL
        ==================================================== */}

        <motion.div
          className="skills-carousel-wrapper"

          initial={{
            opacity: 0,
            y: 45,
          }}

          whileInView={{
            opacity: 1,
            y: 0,
          }}

          transition={{
            duration: 0.8,
            delay: 0.15,
          }}

          viewport={{
            once: true,
            amount: 0.15,
          }}

          onMouseEnter={() =>
            setIsPaused(true)
          }

          onMouseLeave={() =>
            setIsPaused(false)
          }

          onTouchStart={handleTouchStart}

          onTouchEnd={handleTouchEnd}
        >


          {/* ==================================================
              PREVIOUS BUTTON
          ================================================== */}

          <button
            type="button"
            className="skills-arrow skills-arrow-left"
            onClick={previousSlide}
            aria-label="Previous skill"
          >

            <ArrowLeft
              size={22}
              strokeWidth={1.5}
            />

          </button>


          {/* ==================================================
              CARDS
          ================================================== */}

          <div className="skills-stage">

            {skills.map((skill, index) => {

              const position =
                getRelativePosition(index);

              const positionClass =
                getCardPositionClass(position);

              const isVisible =
                Math.abs(position) <= 3;

              const isActive =
                position === 0;

              return (

                <div
                  key={`${skill.name}-${index}`}

                  className={`
                    skill-card
                    ${positionClass}
                  `}

                  aria-hidden={!isVisible}

                  onClick={() => {

                    if (isVisible) {
                      setActiveIndex(index);
                    }

                  }}
                >

                  <div className="skill-card-inner">


                    {/* ==================================================
                        ICON
                    ================================================== */}

                    <div className="skill-icon">
                      {skill.icon}
                    </div>


                    {/* ==================================================
                        NAME
                    ================================================== */}

                    <h3 className="skill-name">
                      {skill.name}
                    </h3>


                    {/* ==================================================
                        CATEGORY
                    ================================================== */}

                    <span className="skill-category">
                      {skill.category}
                    </span>


                    {/* ==================================================
                        CAPABILITIES
                    ================================================== */}

                    <div className="skill-capabilities">

                      {skill.capabilities.map(
                        (capability, capabilityIndex) => (

                          <span
                            key={`${skill.name}-${capabilityIndex}`}
                            className="skill-capability"
                          >
                            {capability}
                          </span>

                        )
                      )}

                    </div>


                    {/* ==================================================
                        ACTIVE GLOW
                    ================================================== */}

                    {isActive && (
                      <div className="skill-active-glow" />
                    )}

                  </div>

                </div>

              );

            })}

          </div>


          {/* ==================================================
              NEXT BUTTON
          ================================================== */}

          <button
            type="button"
            className="skills-arrow skills-arrow-right"
            onClick={nextSlide}
            aria-label="Next skill"
          >

            <ArrowRight
              size={22}
              strokeWidth={1.5}
            />

          </button>

        </motion.div>


        {/* ====================================================
            PAGINATION
        ==================================================== */}

        <div className="skills-pagination">

          {skills.map((skill, index) => (

            <button
              type="button"

              key={`skill-dot-${skill.name}`}

              className={
                index === activeIndex
                  ? "skill-dot skill-dot-active"
                  : "skill-dot"
              }

              onClick={() =>
                setActiveIndex(index)
              }

              aria-label={`Show ${skill.name}`}
            />

          ))}

        </div>


      </div>

    </section>
  );
};


export default Skills;