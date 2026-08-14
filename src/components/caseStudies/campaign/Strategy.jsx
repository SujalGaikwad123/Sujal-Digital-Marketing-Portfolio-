import { Card, Title, SimpleGrid } from "@mantine/core";
import { motion } from "framer-motion";
import { Compass, ArrowRight, CheckCircle } from "lucide-react";
import styles from "./GoogleAdsCaseStudy.module.scss"; // Uses the shared CSS Module

const Strategy = ({ campaign }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 16, scale: 0.95 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 280, damping: 22 },
    },
  };

  // ✅ Supports both strategy and process
  const processSteps =
    campaign?.strategy && campaign.strategy.length > 0
      ? campaign.strategy
      : campaign?.process || [];

  return (
    <Card p="xl" mb="xl" className={styles.cardContainer}>
      {/* Background Ambient Glow */}
      <div className={styles.ambientGlow} />

      {/* Header Section */}
      <div className={styles.sectionHeader}>
        <div className={styles.headerIconBox}>
          <Compass size={18} />
        </div>
        <Title order={2} className={styles.sectionTitle}>
          Campaign Strategy & Process
        </Title>
      </div>

      {/* Content Grid */}
      {processSteps.length === 0 ? (
        <div
          className={styles.subCard}
          style={{ textAlign: "center", padding: "2rem" }}
        >
          <p
            style={{
              color: "#94a3b8",
              margin: 0,
              fontSize: "0.875rem",
            }}
          >
            No strategy steps provided for this campaign.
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
              md: processSteps.length > 4 ? 4 : processSteps.length,
            }}
            spacing="md"
          >
            {processSteps.map((step, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
              >
                <motion.div
                  variants={itemVariants}
                  whileHover={{ y: -4 }}
                  className={styles.subCard}
                  style={{
                    flex: 1,
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: "0.75rem",
                    }}
                  >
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
                        fontWeight: 700,
                        fontSize: "0.85rem",
                        border: "1px solid rgba(99, 102, 241, 0.3)",
                      }}
                    >
                      {index + 1}
                    </div>

                    <CheckCircle
                      size={14}
                      color="#34d399"
                      opacity={0.6}
                    />
                  </div>

                  <div
                    style={{
                      color: "#ffffff",
                      fontWeight: 700,
                      fontSize: "0.95rem",
                      marginBottom: "0.375rem",
                    }}
                  >
                    {step.title}
                  </div>

                  <div
                    style={{
                      color: "#94a3b8",
                      fontSize: "0.8125rem",
                      lineHeight: 1.5,
                      flex: 1,
                    }}
                  >
                    {step.description}
                  </div>
                </motion.div>

                {index < processSteps.length - 1 && (
                  <ArrowRight
                    size={16}
                    color="#475569"
                    style={{
                      flexShrink: 0,
                      display: "none",
                      "@media (minWidth: 768px)": {
                        display: "block",
                      },
                    }}
                  />
                )}
              </div>
            ))}
          </SimpleGrid>
        </motion.div>
      )}
    </Card>
  );
};

export default Strategy;