import { Card, Title, SimpleGrid } from "@mantine/core";
import { motion } from "framer-motion";
import {
  Search,
  Globe,
  Wallet,
  Zap,
  MapPin,
  Calendar,
  Info,
} from "lucide-react";

import styles from "./GoogleAdsCaseStudy.module.scss";

const Details = ({ campaign }) => {
  if (!campaign?.details) return null;

  const detailsList = [
    {
      label: "Campaign Type",
      value: campaign.details.campaignType,
      icon: Search,
    },
    {
      label: "Network",
      value: campaign.details.network,
      icon: Globe,
    },
    {
      label: "Budget",
      value: campaign.details.budget,
      icon: Wallet,
    },
    {
      label: "Bidding Strategy",
      value: campaign.details.bidding,
      icon: Zap,
    },
    {
      label: "Location",
      value: campaign.details.location,
      icon: MapPin,
    },
    {
      label: "Duration",
      value: campaign.details.duration,
      icon: Calendar,
    },
  ];

  return (
    <Card
      p="xl"
      mb="lg"
      className={styles.cardContainer}
    >
      <div className={styles.sectionHeader}>
        <div className={styles.headerIconBox}>
          <Info size={18} />
        </div>

        <Title
          order={2}
          className={styles.sectionTitle}
        >
          Campaign Details
        </Title>
      </div>

      <SimpleGrid
        cols={{ base: 2, sm: 3, md: 6 }}
        spacing="md"
      >
        {detailsList.map((item) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.label}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className={styles.subCard}
            >
              <div className={styles.iconLabelGroup}>
                <Icon
                  size={15}
                  color="#818cf8"
                />

                <span>{item.label}</span>
              </div>

              <div className={styles.valueText}>
                {item.value}
              </div>
            </motion.div>
          );
        })}
      </SimpleGrid>
    </Card>
  );
};

export default Details;