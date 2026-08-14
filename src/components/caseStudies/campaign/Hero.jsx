import { Card, Title, Text, Group } from "@mantine/core";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Layers,
  BriefcaseBusiness,
  Megaphone,
  Search,
  BarChart3,
  Mail,
} from "lucide-react";
import styles from "./GoogleAdsCaseStudy.module.scss";

const Hero = ({ campaign, onPrev, onNext }) => {
  const projectConfig = {
    "google-ads": {
      text: "GOOGLE ADS PROJECT",
      color: "#7C3AED",
      bg: "rgba(66,133,244,0.15)",
      border: "rgba(66,133,244,0.3)",
      Icon: Layers,
    },

    "meta-ads": {
      text: "META ADS PROJECT",
      color: "#EC4899",
      bg: "rgba(236,72,153,0.15)",
      border: "rgba(236,72,153,0.3)",
      Icon: Megaphone,
    },

    "linkedin-ads": {
      text: "LINKEDIN ADS PROJECT",
      color: "#7C3AED",
      bg: "rgba(10,102,194,0.15)",
      border: "rgba(10,102,194,0.3)",
      Icon: BriefcaseBusiness,
    },

    "email-marketing": {
      text: "EMAIL MARKETING PROJECT",
      color: "#7C3AED",
      bg: "rgba(92, 54, 119, 0.15)",
      border: "rgba(72, 30, 85, 0.3)",
      Icon: Mail,
    },

    seo: {
      text: "SEO PROJECT",
      color: "#7C3AED",
      bg: "rgba(34,197,94,0.15)",
      border: "rgba(34,197,94,0.3)",
      Icon: Search,
    },

    analytics: {
      text: "ANALYTICS PROJECT",
      color: "#F59E0B",
      bg: "rgba(245,158,11,0.15)",
      border: "rgba(245,158,11,0.3)",
      Icon: BarChart3,
    },

    "internship-projects": {
      text: "LIVE PERFORMANCE MARKETING",
      color: "#7C3AED",
      bg: "linear-gradient(135deg,#2563EB,#7C3AED)",
      border: "rgba(124,58,237,.45)",
      Icon: BriefcaseBusiness,
    },
  };

  const currentProject =
    projectConfig[campaign?.categorySlug] || projectConfig["google-ads"];

  const HeroIcon = currentProject.Icon;

  return (
    <Card p="xl" mb="lg" className={styles.cardContainer}>
      <div className={styles.ambientGlow} />

      {/* Top Navigation */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "1.5rem",
        }}
      >
        <button
          onClick={onPrev}
          style={{
            background: "none",
            border: "none",
            color: "#94a3b8",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            fontSize: "0.9rem",
            fontWeight: 500,
          }}
        >
          <ArrowLeft size={16} />
          Back to Case Studies
        </button>

        <span
          className={styles.tagBadge}
          style={{
            background:
              campaign?.slug === "digital-trainee-live-performance-marketing"
                ? "linear-gradient(135deg,#2563EB,#7C3AED)"
                : currentProject.bg,
            color: "#fff",
            border: `1px solid ${currentProject.border}`,
            boxShadow:
              campaign?.slug === "digital-trainee-live-performance-marketing"
                ? "0 8px 24px rgba(124,58,237,.35)"
                : "none",
          }}
        >
          {campaign?.slug === "digital-trainee-live-performance-marketing"
            ? "⭐ LIVE PERFORMANCE PROJECT"
            : currentProject.text}
        </span>

        <button
          onClick={() => onNext && onNext()}
          disabled={!onNext}
          style={{
            background: "none",
            border: "none",
            color: !onNext ? "#64748b" : "#94a3b8",
            cursor: !onNext ? "not-allowed" : "pointer",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            fontSize: "0.9rem",
            fontWeight: 500,
            opacity: !onNext ? 0.5 : 1,
          }}
        >
          Next Project
          <ArrowRight size={16} />
        </button>
      </div>

      {/* Main Hero */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "2rem",
        }}
      >
        <div style={{ flex: 1 }}>
          <Title
            order={1}
            style={{
              fontSize: "2.5rem",
              fontWeight: 800,
              color: "#ffffff",
              marginBottom: "0.5rem",
              lineHeight: 1.1,
            }}
          >
            {campaign?.business}
          </Title>

          <Text
            style={{
              color: "#94a3b8",
              fontSize: "1.1rem",
              marginBottom: "1.75rem",
            }}
          >
            {campaign?.slug === "digital-trainee-live-performance-marketing"
              ? "Live Google Ads • Meta Ads • Google Analytics 4 • Search Console"
              : campaign?.campaignName}
          </Text>

          <Group gap="xs">
            {campaign?.tags?.map((tag, index) => (
              <span key={index} className={styles.tagBadge}>
                {tag}
              </span>
            ))}
          </Group>
        </div>

        <motion.div
          whileHover={{
            scale: 1.05,
            rotate: 4,
          }}
          transition={{
            duration: 0.25,
          }}
          style={{
            width: "120px",
            height: "120px",
            borderRadius: "24px",
            background: `linear-gradient(135deg, ${currentProject.bg}, rgba(255,255,255,0.03))`,
            border: `1px solid ${currentProject.border}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <HeroIcon size={54} color={currentProject.color} strokeWidth={1.8} />
        </motion.div>
      </div>
    </Card>
  );
};

export default Hero;