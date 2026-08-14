import React from "react";
import { motion } from "framer-motion";

import {
  ArrowRight,
  Megaphone,
  Search,
  PenTool,
  Mail,
  Users,
  BarChart3,
  Globe,
  ArrowBigDownIcon,
} from "lucide-react";

import "./About.css";

// ============================================================
// MARKETING SKILLS
// ============================================================

const marketingSkills = [
  {
    id: 1,
    title: "Paid Advertising",
    description: "Google Ads, Meta Ads",
    icon: Megaphone,
  },
  {
    id: 2,
    title: "SEO",
    description: "On-Page, Off-Page, Technical SEO",
    icon: Search,
  },
  {
    id: 3,
    title: "Content Marketing",
    description: "Content Strategy, Copywriting",
    icon: PenTool,
  },
  {
    id: 4,
    title: "Email Marketing",
    description: "Campaigns, Lead Nurturing",
    icon: Mail,
  },
  {
    id: 5,
    title: "Social Media Marketing",
    description: "Strategy, Engagement, Brand Growth",
    icon: Users,
  },
  {
    id: 6,
    title: "Analytics",
    description: "GA4, Search Console, Tracking",
    icon: BarChart3,
  },
];

// ============================================================
// FLOATING PLATFORM ICONS
// ============================================================

const platformIcons = [
  {
    id: 1,
    name: "Google Ads",
    className: "platform-google",
    positionClass: "platform-position-top-left",
    type: "google",
  },
  {
    id: 2,
    name: "Meta",
    className: "platform-meta",
    positionClass: "platform-position-top-right",
    type: "meta",
  },
  {
    id: 3,
    name: "Instagram",
    className: "platform-instagram",
    positionClass: "platform-position-bottom-left",
    type: "instagram",
  },
  {
    id: 4,
    name: "Facebook",
    className: "platform-facebook",
    positionClass: "platform-position-bottom-right",
    type: "facebook",
  },
];

// ============================================================
// ANIMATION VARIANTS
// ============================================================

const contentVariants = {
  hidden: {
    opacity: 0,
    x: -40,
  },

  visible: {
    opacity: 1,
    x: 0,

    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const imageVariants = {
  hidden: {
    opacity: 0,
    scale: 0.94,
    x: 30,
  },

  visible: {
    opacity: 1,
    scale: 1,
    x: 0,

    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// ============================================================
// PLATFORM MARK COMPONENT
// ============================================================

const PlatformMark = ({ type }) => {
  switch (type) {
    case "google":
      return (
        <span className="platform-mark platform-mark-google">
          G
        </span>
      );

    case "meta":
      return (
        <span className="platform-mark platform-mark-meta">
          ∞
        </span>
      );

    case "instagram":
      return (
        <span className="platform-mark platform-mark-instagram">
          ◎
        </span>
      );

    case "facebook":
      return (
        <span className="platform-mark platform-mark-facebook">
          f
        </span>
      );

    default:
      return <Globe size={25} strokeWidth={1.8} />;
  }
};

// ============================================================
// ABOUT COMPONENT
// ============================================================

const About = () => {
  return (
    <section id="about" className="about">

      {/* ======================================================
          BACKGROUND
      ====================================================== */}

      <div
        className="about-background"
        aria-hidden="true"
      >
        <div className="about-glow about-glow-left" />

        <div className="about-glow about-glow-right" />

        <div className="about-dots about-dots-top" />

        <div className="about-dots about-dots-bottom" />
      </div>

      {/* ======================================================
          MAIN CONTAINER
      ====================================================== */}

      <div className="about-container">

        {/* ====================================================
            LEFT CONTENT
        ==================================================== */}

        <motion.div
          className="about-content"
          variants={contentVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
        >

          {/* ================= EYEBROW ================= */}

          <motion.div
            className="about-eyebrow"
            variants={itemVariants}
          >
            <span className="about-eyebrow-dot" />

            ABOUT ME
          </motion.div>

          {/* ================= MAIN TITLE ================= */}

          <motion.h2
            className="about-title"
            variants={itemVariants}
          >
            <span className="about-title-main">
              Digital Marketing
            </span>

            <span className="about-title-gradient">
              Executive
            </span>
          </motion.h2>

          {/* ================= PERSONAL NAME ================= */}

          <motion.div
            className="about-person-name"
            variants={itemVariants}
          >
            Sujal Gaikwad
          </motion.div>

          {/* ================= DECORATIVE LINE ================= */}

          <motion.div
            className="about-title-line"
            variants={itemVariants}
          />

          {/* ================= DESCRIPTION ================= */}

          <motion.p
            className="about-description"
            variants={itemVariants}
          >
            I’m a Digital Marketing professional with hands-on
            experience in Google Ads, Meta Ads, SEO, social media,
            lead generation, and marketing analytics. With experience
            in web development and a technical background, I bring a
            data-driven approach to campaign planning, performance
            analysis, and digital growth. I enjoy combining marketing
            strategy, creativity, and technology to build practical
            solutions that deliver measurable results.
          </motion.p>

          {/* ==================================================
              PERSONAL INFORMATION
          ================================================== */}

          <motion.div
            className="about-info-card"
            variants={itemVariants}
          >

            {/* ================= NAME ================= */}

            <div className="about-info-row">

              <div className="about-info-icon">
                <Users
                  size={20}
                  strokeWidth={1.8}
                />
              </div>

              <div className="about-info-label">
                Name
              </div>

              <div className="about-info-separator">
                :
              </div>

              <div className="about-info-value">
                Sujal Gaikwad
              </div>

            </div>

            {/* ================= ROLE ================= */}

            <div className="about-info-row">

              <div className="about-info-icon">
                <Globe
                  size={20}
                  strokeWidth={1.8}
                />
              </div>

              <div className="about-info-label">
                Role
              </div>

              <div className="about-info-separator">
                :
              </div>

              <div className="about-info-value">
                Digital Marketing Executive
              </div>

            </div>

            {/* ================= LOCATION ================= */}

            <div className="about-info-row">

              <div className="about-info-icon">
                <Globe
                  size={20}
                  strokeWidth={1.8}
                />
              </div>

              <div className="about-info-label">
                Location
              </div>

              <div className="about-info-separator">
                :
              </div>

              <div className="about-info-value">
                India
              </div>

            </div>

            {/* ================= EMAIL ================= */}

            <div className="about-info-row">

              <div className="about-info-icon">
                <Mail
                  size={20}
                  strokeWidth={1.8}
                />
              </div>

              <div className="about-info-label">
                Email
              </div>

              <div className="about-info-separator">
                :
              </div>

              <div className="about-info-value">
                sujalgaikwad2026@gmail.com
              </div>

            </div>

            {/* ================= CONTACT ================= */}

            <div className="about-info-row">

              <div className="about-info-icon">
                <ArrowRight
                  size={20}
                  strokeWidth={1.8}
                />
              </div>

              <div className="about-info-label">
                Contact
              </div>

              <div className="about-info-separator">
                :
              </div>

              <div className="about-info-value">
                +91 9689202275
              </div>

            </div>

          </motion.div>

        </motion.div>

        {/* ====================================================
            RIGHT SIDE
        ==================================================== */}

        <motion.div
          className="about-visual"
          variants={imageVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
        >

          {/* ==================================================
              PORTRAIT AREA
          ================================================== */}

          <div className="about-photo-wrapper">

            {/* Decorative glow */}

            <div className="about-photo-glow" />

            {/* =================================================
                CIRCULAR PORTRAIT
            ================================================= */}

            <div className="about-photo-card">

              <img
                src="/images/profile.png"
                alt="Sujal Gaikwad - Digital Marketing Executive"
                className="about-photo"
              />

            </div>

            {/* =================================================
                FLOATING MARKETING PLATFORM ICONS
            ================================================= */}

            {platformIcons.map((platform) => {
              return (
                <motion.div
                  key={platform.id}
                  className={`about-platform-icon ${platform.className} ${platform.positionClass}`}
                  title={platform.name}
                  animate={{
                    y: [0, -7, 0],
                  }}
                  transition={{
                    duration: 3.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: platform.id * 0.35,
                  }}
                >
                  <PlatformMark
                    type={platform.type}
                  />
                </motion.div>
              );
            })}

          </div>

          {/* ==================================================
              VIEW MY WORK / EXPLORE MY WORK BUTTON
          ================================================== */}

          <motion.button
            type="button"
            className="about-primary-button"
            whileHover={{
              y: -4,
              scale: 1.025,
            }}
            whileTap={{
              scale: 0.975,
            }}
            transition={{
              type: "spring",
              stiffness: 350,
              damping: 22,
            }}
            onClick={() =>
              document
                .getElementById("my-work")
                ?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                })
            }
          >

            <span className="about-primary-button-text">
              Explore My Work
            </span>

            <span
              className="about-primary-button-icon"
              aria-hidden="true"
            >
              <ArrowBigDownIcon
                size={19}
                strokeWidth={2.2}
              />
            </span>

            <span
              className="about-primary-button-shine"
              aria-hidden="true"
            />

          </motion.button>

        </motion.div>

      </div>

      {/* ======================================================
          MARKETING SKILLS — FULL WIDTH HORIZONTAL STRIP
      ====================================================== */}

      <motion.div
        className="about-skills-strip"
        initial={{
          opacity: 0,
          y: 30,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
          amount: 0.15,
        }}
        transition={{
          duration: 0.7,
          delay: 0.15,
          ease: [0.22, 1, 0.36, 1],
        }}
      >

        <div className="about-skills-row">

          {marketingSkills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <motion.div
                className="about-skill-item"
                key={skill.id}
                initial={{
                  opacity: 0,
                  y: 15,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.45,
                  delay: 0.2 + index * 0.07,
                }}
              >

                {/* ================= ICON ================= */}

                <div className="about-skill-icon">

                  <Icon
                    size={21}
                    strokeWidth={1.8}
                  />

                </div>

                {/* ================= CONTENT ================= */}

                <div className="about-skill-content">

                  <h4>
                    {skill.title}
                  </h4>

                  <p>
                    {skill.description}
                  </p>

                  <span className="about-skill-line" />

                </div>

              </motion.div>
            );
          })}

        </div>

      </motion.div>

    </section>
  );
};

export default About;