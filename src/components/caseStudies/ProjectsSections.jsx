import { Card, Title, Text, Stack } from "@mantine/core";
import { motion } from "framer-motion";
import { FolderKanban } from "lucide-react";

import Gallery from "./campaign/Gallery";
import styles from "./campaign/GoogleAdsCaseStudy.module.scss";

const ProjectSections = ({ campaign }) => {
  const sections = campaign?.sections || [];

  if (!sections.length) return null;

  return (
    <>
      {sections.map((section, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true }}
        >
          <Card
            p="xl"
            mb="xl"
            radius="xl"
            className={styles.cardContainer}
          >
            {/* Header */}

            <div className={styles.sectionHeader}>
              <div className={styles.headerIconBox}>
                <FolderKanban size={18} />
              </div>

              <Title
                order={2}
                className={styles.sectionTitle}
              >
                {section.title}
              </Title>
            </div>

            {/* Description */}

            <Stack gap="sm" mb="xl">
              <Text
                style={{
                  color: "#94A3B8",
                  lineHeight: 1.8,
                  fontSize: "0.95rem",
                }}
              >
                {section.description}
              </Text>
            </Stack>

            {/* Optional Highlights */}

            {section.highlights?.length > 0 && (
              <div
                style={{
                  marginBottom: "1.5rem",
                }}
              >
                <Title
                  order={4}
                  style={{
                    color: "#fff",
                    marginBottom: "12px",
                  }}
                >
                  Key Highlights
                </Title>

                <ul
                  style={{
                    color: "#CBD5E1",
                    paddingLeft: "20px",
                    lineHeight: "1.8",
                  }}
                >
                  {section.highlights.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Gallery */}

            {section.images?.length > 0 && (
              <Gallery
                campaign={{
                  screenshots: section.images,
                }}
              />
            )}
          </Card>
        </motion.div>
      ))}
    </>
  );
};

export default ProjectSections;