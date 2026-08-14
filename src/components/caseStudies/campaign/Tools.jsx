import { Card, Title, SimpleGrid } from "@mantine/core";
import { motion } from "framer-motion";
import {
  Monitor,
  Layers,
  Search,
  BarChart3,
  Globe,
  Palette,
  BriefcaseBusiness,
  FileSpreadsheet,
  LineChart,
  Presentation,
  PenTool,
  Database,
  Wrench,
  Image,
  Mail,
  FileText,
  Send,
} from "lucide-react";
import styles from "./GoogleAdsCaseStudy.module.scss"; // Uses the shared CSS Module

const Tools = ({ campaign }) => {
  // Container entrance animation
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 12, scale: 0.92 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 280, damping: 20 },
    },
  };

  // Maps tool names directly to Lucide icons & custom brand accent colors
  const getToolIconConfig = (toolName) => {
  const name = String(toolName).toLowerCase();

  // ---------- Google ----------
  if (name.includes("google ads")) {
    return {
      Icon: Layers,
      color: "#7C3AED",
      bg: "rgba(66,133,244,.15)",
      border: "rgba(66,133,244,.3)",
    };
  }

  if (
    name.includes("keyword planner") ||
    name.includes("keyword research")
  ) {
    return {
      Icon: Search,
      color: "#8B5CF6",
      bg: "rgba(139,92,246,.15)",
      border: "rgba(139,92,246,.3)",
    };
  }

  if (
    name.includes("analytics") ||
    name.includes("ga4")
  ) {
    return {
      Icon: BarChart3,
      color: "#F59E0B",
      bg: "rgba(245,158,11,.15)",
      border: "rgba(245,158,11,.3)",
    };
  }

  if (
    name.includes("search console")
  ) {
    return {
      Icon: Globe,
      color: "#10B981",
      bg: "rgba(16,185,129,.15)",
      border: "rgba(16,185,129,.3)",
    };
  }

  // ---------- LinkedIn ----------

  if (
    name.includes("linkedin campaign manager")
  ) {
    return {
      Icon: BriefcaseBusiness,
      color: "#0A66C2",
      bg: "rgba(10,102,194,.15)",
      border: "rgba(10,102,194,.3)",
    };
  }

  if (
    name.includes("linkedin jobs")
  ) {
    return {
      Icon: BriefcaseBusiness,
      color: "#0A66C2",
      bg: "rgba(10,102,194,.15)",
      border: "rgba(10,102,194,.3)",
    };
  }

  if (
    name.includes("linkedin insight")
  ) {
    return {
      Icon: LineChart,
      color: "#0A66C2",
      bg: "rgba(10,102,194,.15)",
      border: "rgba(10,102,194,.3)",
    };
  }

  if (
    name.includes("lead gen")
  ) {
    return {
      Icon: Database,
      color: "#0A66C2",
      bg: "rgba(10,102,194,.15)",
      border: "rgba(10,102,194,.3)",
    };
  }

  // ---------- Meta ----------

  if (
    name.includes("meta ads") ||
    name.includes("ads manager")
  ) {
    return {
      Icon: Layers,
      color: "#1877F2",
      bg: "rgba(24,119,242,.15)",
      border: "rgba(24,119,242,.3)",
    };
  }

  if (
    name.includes("business suite")
  ) {
    return {
      Icon: Monitor,
      color: "#1877F2",
      bg: "rgba(24,119,242,.15)",
      border: "rgba(24,119,242,.3)",
    };
  }

  // ---------- Email Marketing ----------

if (name.includes("mailchimp")) {
  return {
    Icon: Mail,
    color: "#FFE01B",
    bg: "rgba(255,224,27,.15)",
    border: "rgba(255,224,27,.35)",
  };
}

if (name.includes("wordpress")) {
  return {
    Icon: Globe,
    color: "#21759B",
    bg: "rgba(33,117,155,.15)",
    border: "rgba(33,117,155,.35)",
  };
}

if (
  name.includes("email marketing") ||
  name.includes("email campaign")
) {
  return {
    Icon: Send,
    color: "#10B981",
    bg: "rgba(16,185,129,.15)",
    border: "rgba(16,185,129,.35)",
  };
}

if (name.includes("google docs")) {
  return {
    Icon: FileText,
    color: "#7C3AED",
    bg: "rgba(66,133,244,.15)",
    border: "rgba(66,133,244,.35)",
  };
}

if (name.includes("content marketing")) {
  return {
    Icon: FileText,
    color: "#8B5CF6",
    bg: "rgba(139,92,246,.15)",
    border: "rgba(139,92,246,.35)",
  };
}

  // ---------- SEO ----------

  if (
    name.includes("semrush")
  ) {
    return {
      Icon: LineChart,
      color: "#FF642D",
      bg: "rgba(255,100,45,.15)",
      border: "rgba(255,100,45,.3)",
    };
  }

  if (
    name.includes("ahrefs")
  ) {
    return {
      Icon: Search,
      color: "#FF8800",
      bg: "rgba(255,136,0,.15)",
      border: "rgba(255,136,0,.3)",
    };
  }

  // ---------- Design ----------

  if (
    name.includes("canva")
  ) {
    return {
      Icon: Palette,
      color: "#00C4CC",
      bg: "rgba(0,196,204,.15)",
      border: "rgba(0,196,204,.3)",
    };
  }

  if (
    name.includes("photoshop")
  ) {
    return {
      Icon: Image,
      color: "#31A8FF",
      bg: "rgba(49,168,255,.15)",
      border: "rgba(49,168,255,.3)",
    };
  }

  if (
    name.includes("figma")
  ) {
    return {
      Icon: PenTool,
      color: "#A259FF",
      bg: "rgba(162,89,255,.15)",
      border: "rgba(162,89,255,.3)",
    };
  }

  // ---------- Microsoft ----------

  if (
    name.includes("excel")
  ) {
    return {
      Icon: FileSpreadsheet,
      color: "#217346",
      bg: "rgba(33,115,70,.15)",
      border: "rgba(33,115,70,.3)",
    };
  }

  if (
    name.includes("powerpoint")
  ) {
    return {
      Icon: Presentation,
      color: "#D24726",
      bg: "rgba(210,71,38,.15)",
      border: "rgba(210,71,38,.3)",
    };
  }

  // ---------- Default ----------

  return {
    Icon: Wrench,
    color: "#94A3B8",
    bg: "rgba(148,163,184,.15)",
    border: "rgba(148,163,184,.3)",
  };
};

  // Fallback tools matching your provided reference image if campaign.tools is empty
  const toolsList =
  campaign?.technologies && campaign.technologies.length > 0
    ? campaign.technologies
      : [
          { name: "Google Ads" },
          { name: "Keyword Planner" },
          { name: "Google Analytics 4" },
          { name: "Google Search Console" },
          { name: "Canva" },
        ];

  return (
    <Card p="xl" mb="xl" className={styles.cardContainer}>
      {/* Background Accent Glow */}
      <div className={styles.ambientGlow} />

      {/* Header Section */}
      <div className={styles.sectionHeader}>
        <div className={styles.headerIconBox}>
          <Monitor size={18} />
        </div>
        <Title order={2} className={styles.sectionTitle}>
          Tools Used
        </Title>
      </div>

      {/* Content Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-40px" }}
      >
        <SimpleGrid cols={{ base: 2, sm: 3, md: 5 }} spacing="md">
          {toolsList.map((tool, index) => {
            const toolName = typeof tool === "string" ? tool : tool.name || tool.title;
            const config = getToolIconConfig(toolName);
            const LucideIcon = config.Icon;

            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -4, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={styles.subCard}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "1.25rem 1rem",
                  textAlign: "center",
                  minHeight: "110px",
                }}
              >
                {/* Lucide Icon Container Box */}
                <div
                  style={{
                    width: "2.85rem",
                    height: "2.85rem",
                    borderRadius: "0.75rem",
                    background: config.bg,
                    border: `1px solid ${config.border}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "0.625rem",
                    color: config.color,
                  }}
                >
                  <LucideIcon size={22} />
                </div>

                {/* Tool Name */}
                <span
                  style={{
                    color: "#cbd5e1",
                    fontWeight: 500,
                    fontSize: "0.825rem",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {toolName}
                </span>
              </motion.div>
            );
          })}
        </SimpleGrid>
      </motion.div>
    </Card>
  );
};

export default Tools;