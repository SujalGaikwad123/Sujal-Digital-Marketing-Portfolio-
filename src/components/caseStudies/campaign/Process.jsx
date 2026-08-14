import { Card, Title, SimpleGrid } from "@mantine/core";
import { motion } from "framer-motion";
import {
  Activity,
  Search,
  Settings,
  FileText,
  Target,
  TrendingUp,
  ArrowRight,
} from "lucide-react";

import styles from "./GoogleAdsCaseStudy.module.scss";

const Process = ({ campaign }) => {
  const steps = campaign?.workflow || [];

  const icons = [
    Search,
    Settings,
    FileText,
    Target,
    TrendingUp,
    Activity,
  ];

  if (!steps.length) return null;

  return (
    <Card p="xl" mb="lg" className={styles.cardContainer}>
      <div className={styles.sectionHeader}>
        <div className={styles.headerIconBox}>
          <Activity size={18} />
        </div>

        <Title order={2} className={styles.sectionTitle}>
          What I Did (Process)
        </Title>
      </div>

      <SimpleGrid
        cols={{ base: 1, sm: 2, md: Math.min(steps.length, 5) }}
        spacing="md"
      >
        {steps.map((step, index) => {
          const Icon = icons[index] || Activity;

          return (
            <motion.div
              key={index}
              whileHover={{ y: -5 }}
              className={styles.subCard}
            >
              <div
                style={{
                  background: "rgba(99,102,241,0.15)",
                  width: "2.25rem",
                  height: "2.25rem",
                  borderRadius: "0.5rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "0.75rem",
                  color: "#818cf8",
                }}
              >
                <Icon size={18} />
              </div>

              <div
                style={{
                  color: "#ffffff",
                  fontWeight: 600,
                  fontSize: "0.9rem",
                  marginBottom: "0.35rem",
                }}
              >
                {step.step}
              </div>

              <div
                style={{
                  color: "#94a3b8",
                  fontSize: "0.78rem",
                  lineHeight: 1.5,
                }}
              >
                {step.description}
              </div>
            </motion.div>
          );
        })}
      </SimpleGrid>
    </Card>
  );
};

export default Process;