import { Card, Title, SimpleGrid } from "@mantine/core";
import { motion } from "framer-motion";
import { Lightbulb, CheckCircle2, Sparkles } from "lucide-react";
import styles from "./GoogleAdsCaseStudy.module.scss"; // Uses the shared CSS Module

const Learnings = ({ campaign }) => {
  // Stagger animation configuration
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
    hidden: { opacity: 0, y: 12, scale: 0.96 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 280, damping: 20 },
    },
  };

  const learningsList = campaign?.learnings || [];

  return (
    <Card p="xl" mb="xl" className={styles.cardContainer}>
      {/* Background Accent Glow */}
      <div className={styles.ambientGlow} />

      {/* Header Section */}
      <div className={styles.sectionHeader}>
        <div className={styles.headerIconBox}>
          <Lightbulb size={18} />
        </div>
        <Title order={2} className={styles.sectionTitle}>
          Key Learnings
        </Title>

        {learningsList.length > 0 && (
          <span
            className={styles.tagBadge}
            style={{
              marginLeft: "auto",
              background: "rgba(99, 102, 241, 0.12)",
              color: "#818cf8",
              borderColor: "rgba(99, 102, 241, 0.25)",
            }}
          >
            <Sparkles size={12} /> {learningsList.length} Insights
          </span>
        )}
      </div>

      {/* Content Grid */}
      {learningsList.length === 0 ? (
        <div
          className={styles.subCard}
          style={{ textAlign: "center", padding: "2rem" }}
        >
          <p style={{ color: "#94a3b8", margin: 0, fontSize: "0.875rem" }}>
            No key learnings recorded for this campaign.
          </p>
        </div>
      ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
        >
          <SimpleGrid
            cols={{
              base: 1,
              sm: 2,
              md: learningsList.length >= 3 ? 3 : learningsList.length,
            }}
            spacing="md"
          >
            {learningsList.map((item, index) => {
              const learningText =
                typeof item === "string" ? item : item.text || item.title;

              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ y: -4 }}
                  className={styles.subCard}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.875rem",
                    height: "100%",
                    minHeight: "78px",
                  }}
                >
                  {/* Glowing Check Icon Box */}
                  <div
                    style={{
                      width: "2rem",
                      height: "2rem",
                      borderRadius: "0.5rem",
                      background: "rgba(99, 102, 241, 0.15)",
                      color: "#818cf8",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      marginTop: "0.125rem",
                      border: "1px solid rgba(99, 102, 241, 0.3)",
                    }}
                  >
                    <CheckCircle2 size={16} />
                  </div>

                  {/* Learning Text */}
                  <span
                    style={{
                      color: "#cbd5e1",
                      fontSize: "0.85rem",
                      lineHeight: 1.5,
                      fontWeight: 500,
                    }}
                  >
                    {learningText}
                  </span>
                </motion.div>
              );
            })}
          </SimpleGrid>
        </motion.div>
      )}
    </Card>
  );
};

export default Learnings;