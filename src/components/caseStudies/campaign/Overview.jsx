import { Card, Title, Text, SimpleGrid } from "@mantine/core";
import { motion } from "framer-motion";
import { Target, Flag, Users } from "lucide-react";

import styles from "./Overview.module.scss";

const Overview = ({ campaign }) => {
  const objective = campaign?.objectiveSection || {};
  return (
    <Card
      shadow="md"
      radius="xl"
      p="xl"
      mb="xl"
      withBorder
      className={styles.overviewCard}
    >
      <div className={styles.glowTopRight} />

      {/* Header */}

      <div className={styles.headerContainer}>
        <div className={styles.headerLeft}>
          <div className={styles.iconBox}>
            <Target size={20} />
          </div>

          <Title order={2} className={styles.overviewTitle}>
            {objective.title}
          </Title>
        </div>
      </div>

      <SimpleGrid cols={{ base: 1, md: 3 }} spacing="xl">
        {/* Objective */}

        <motion.div whileHover={{ y: -5 }} className={styles.infoCard}>
          <div className={styles.cardHeader}>
            <Target size={18} />
            <span>Campaign Objective</span>
          </div>

          <Title order={4}>{objective.title}</Title>

          <Text mt="sm">{objective.description}</Text>
        </motion.div>

        {/* Goal */}

        <motion.div whileHover={{ y: -5 }} className={styles.infoCard}>
          <div className={styles.cardHeader}>
            <Flag size={18} />
            <span>Primary Goal</span>
          </div>

          <Title order={4}>{objective.primaryGoal?.title}</Title>

          <Text mt="sm">{objective.primaryGoal?.description}</Text>
        </motion.div>

        {/* Audience */}

        <motion.div whileHover={{ y: -5 }} className={styles.infoCard}>
          <div className={styles.cardHeader}>
            <Users size={18} />
            <span>Target Audience</span>
          </div>

          {objective.targetAudience?.description?.map((item, index) => (
            <Text key={index} className={styles.audienceItem}>
              {item}
            </Text>
          ))}
        </motion.div>
      </SimpleGrid>
    </Card>
  );
};

export default Overview;