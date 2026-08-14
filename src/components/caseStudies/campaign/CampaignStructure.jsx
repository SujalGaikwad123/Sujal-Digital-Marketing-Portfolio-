import { useState } from "react";
import {
  Accordion,
  Badge,
  Box,
  Button,
  Card,
  Grid,
  Group,
  Image,
  List,
  Stack,
  Text,
  Title,
} from "@mantine/core";

import { X } from "lucide-react";

import { ExternalLink, Maximize2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import styles from "./CampaignStructure.module.scss";

const CampaignStructure = ({ campaign }) => {
  const [selectedImage, setSelectedImage] = useState(null);

  if (!campaign?.campaignStructure?.length) return null;

  // Check whether the current campaign is a Meta Ads campaign
  const isMeta = campaign?.category === "meta-ads";

  return (
    <section className={styles.section}>
      <Title order={2} className={styles.heading}>
        Campaign Structure
      </Title>

      <Text className={styles.subheading}>
        The campaign was divided into dedicated ad groups based on product
        categories to improve keyword relevance, Quality Score and landing page
        experience.
      </Text>

      <Accordion variant="separated" radius="lg" className={styles.accordion}>
        {campaign.campaignStructure.map((group) => (
          <Accordion.Item
            key={group.id}
            value={group.id}
            className={styles.accordionItem}
          >
            <Accordion.Control>
              <Group justify="space-between">
                <Group gap="md">
                  <Text
                    size="30px"
                    style={{
                      fontFamily:
                        '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif',
                    }}
                  >
                    {group.icon}
                  </Text>

                  <Box>
                    <Text fw={700} size="lg">
                      {group.title}
                    </Text>

                    <Text size="sm" c="dimmed">
                      Dedicated Search Ad Group
                    </Text>
                  </Box>
                </Group>
              </Group>
            </Accordion.Control>

            <Accordion.Panel>
              <Grid gutter="xl">
                {/* Left Column */}

                <Grid.Col span={{ base: 12, md: 6 }}>
                  <Stack>
                    <Card withBorder radius="lg" className={styles.infoCard}>
                      <Title order={4}>🎯 Objective</Title>

                      <Text mt="md">{group.objective}</Text>
                    </Card>

                    <Card withBorder radius="lg" className={styles.infoCard}>
                      <Title order={4}>👥 Target Audience</Title>

                      <List mt="md" spacing="sm">
                        {group.audience.map((item) => (
                          <List.Item key={item}>✅ {item}</List.Item>
                        ))}
                      </List>
                    </Card>
                  </Stack>
                </Grid.Col>

                {/* Right Column */}

                <Grid.Col span={{ base: 12, md: 6 }}>
                  <Stack>
                    <Card withBorder radius="lg" className={styles.infoCard}>
                      <Title order={4}>🌐 Landing Page</Title>

                      <Text size="sm" c="dimmed" mt="xs" mb="md">
                        Every ad group directs users to a relevant landing page
                        for a better user experience.
                      </Text>

                      <Button
                        component="a"
                        href={group.landingPage}
                        target="_blank"
                        rel="noopener noreferrer"
                        radius="md"
                        rightSection={<ExternalLink size={16} />}
                      >
                        Open Landing Page
                      </Button>
                    </Card>

                    <Card withBorder radius="lg" className={styles.infoCard}>
                      <Title order={4}>🏷 Match Types</Title>

                      <Group mt="md">
                        {group.matchTypes.map((type) => (
                          <Badge
                            key={type}
                            size="lg"
                            radius="xl"
                            variant="light"
                          >
                            {type}
                          </Badge>
                        ))}
                      </Group>
                    </Card>
                  </Stack>
                </Grid.Col>
              </Grid>

              {/* Strategy */}

              <Card withBorder radius="lg" mt="xl" className={styles.infoCard}>
                <Title order={4}>📈 Strategy</Title>

                <List mt="md" spacing="sm">
                  {group.strategy.map((item) => (
                    <List.Item key={item}>✅ {item}</List.Item>
                  ))}
                </List>
              </Card>

              {/* ================= META AD SETS ================= */}

              {campaign?.category === "meta-ads" &&
                campaign?.slug === "hobbit-villa" &&
                group.id === "campaign" && (
                  <Card
                    withBorder
                    radius="lg"
                    mt="xl"
                    className={styles.infoCard}
                  >
                    <Title order={4}>📍 Campaign Ad Sets</Title>

                    <Grid mt="md" gutter="md">
                      {/* Mumbai */}

                      <Grid.Col span={{ base: 12, md: 6 }}>
                        <Card withBorder radius="md" p="md">
                          <Title order={5}>📍 Mumbai Ad Set</Title>

                          <List mt="sm" spacing="xs">
                            <List.Item>Location: Mumbai</List.Item>
                            <List.Item>Age: 18+</List.Item>
                            <List.Item>Luxury Resorts</List.Item>
                            <List.Item>Weekend Getaways</List.Item>
                            <List.Item>Instagram Messages</List.Item>
                          </List>
                        </Card>
                      </Grid.Col>

                      {/* Pune */}

                      <Grid.Col span={{ base: 12, md: 6 }}>
                        <Card withBorder radius="md" p="md">
                          <Title order={5}>📍 Pune Ad Set</Title>

                          <List mt="sm" spacing="xs">
                            <List.Item>Location: Pune</List.Item>
                            <List.Item>Age: 18+</List.Item>
                            <List.Item>Luxury Resorts</List.Item>
                            <List.Item>Weekend Getaways</List.Item>
                            <List.Item>Instagram Messages</List.Item>
                          </List>
                        </Card>
                      </Grid.Col>
                    </Grid>
                  </Card>
                )}

              {/* Screenshots */}

              <Box mt={40}>
                <Title order={3} mb="lg">
                  Campaign Assets
                </Title>

                <div className={styles.assetsGrid}>
                  {group.screenshots.keywordConfiguration && (
                    <div className={styles.assetItem}>
                      <motion.div
                        whileHover={{
                          y: -6,
                        }}
                      >
                        <Card
                          withBorder
                          radius="lg"
                          className={styles.imageCard}
                        >
                          <div
                            className={styles.imageWrapper}
                            onClick={() =>
                              setSelectedImage({
                                src: group.screenshots.keywordConfiguration,
                                alt: "Keyword Configuration",
                              })
                            }
                          >
                            <img
                              src={group.screenshots.keywordConfiguration}
                              alt="Keyword Configuration"
                              className={styles.assetImage}
                            />

                            <div className={styles.overlay}>
                              <Maximize2 size={22} />
                            </div>
                          </div>

                          <Text fw={700} mt="md">
                            {group.screenshots.keywordConfigurationTitle ||
                              group.screenshots.conversionSettingsTitle ||
                              (isMeta
                                ? "Conversion Settings"
                                : "Keyword Configuration")}
                          </Text>

                          <Text size="sm" c="dimmed">
                            Click to enlarge
                          </Text>
                        </Card>
                      </motion.div>
                    </div>
                  )}

                  {group.screenshots.keywordResearch && (
                    <div className={styles.assetItem}>
                      {" "}
                      <motion.div
                        whileHover={{
                          y: -6,
                        }}
                      >
                        <Card
                          withBorder
                          radius="lg"
                          className={styles.imageCard}
                        >
                          <div
                            className={styles.imageWrapper}
                            onClick={() =>
                              setSelectedImage({
                                src: group.screenshots.keywordResearch,
                                alt: "Keyword Research",
                              })
                            }
                          >
                            <img
                              src={group.screenshots.keywordResearch}
                              alt="Keyword Research"
                              className={styles.assetImage}
                            />

                            <div className={styles.overlay}>
                              <Maximize2 size={22} />
                            </div>
                          </div>

                          <Text fw={700} mt="md">
                            {group.screenshots.keywordResearchTitle ||
                              group.screenshots.adPreviewTitle ||
                              (isMeta ? "Ad Preview" : "Keyword Research")}
                          </Text>

                          <Text size="sm" c="dimmed">
                            Click to enlarge
                          </Text>
                        </Card>
                      </motion.div>
                    </div>
                  )}

                  {group.screenshots.adPreview && (
                    <div className={styles.assetItem}>
                      {" "}
                      <motion.div
                        whileHover={{
                          y: -6,
                        }}
                      >
                        <Card
                          withBorder
                          radius="lg"
                          className={styles.imageCard}
                        >
                          <div
                            className={styles.imageWrapper}
                            onClick={() =>
                              setSelectedImage({
                                src: group.screenshots.adPreview,
                                alt: "Responsive Search Ad",
                              })
                            }
                          >
                            <img
                              src={group.screenshots.adPreview}
                              alt="Responsive Search Ad"
                              className={styles.assetImage}
                            />

                            <div className={styles.overlay}>
                              <Maximize2 size={22} />
                            </div>
                          </div>

                          <Text fw={700} mt="md">
                            {group.screenshots.responsiveAdTitle ||
                              group.screenshots.adPreviewTitle ||
                              (isMeta ? "Ad Preview" : "Responsive Search Ad")}
                          </Text>

                          <Text size="sm" c="dimmed">
                            Click to enlarge
                          </Text>
                        </Card>
                      </motion.div>
                    </div>
                  )}
                </div>
              </Box>
            </Accordion.Panel>
          </Accordion.Item>
        ))}
      </Accordion>

      {/* Image Lightbox */}

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className={styles.modalBackdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              className={styles.modalContent}
              initial={{
                opacity: 0,
                scale: 0.9,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                scale: 0.9,
              }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 25,
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className={styles.closeButton}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedImage(null);
                }}
              >
                <X size={20} />
              </button>

              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className={styles.modalImage}
              />

              <Text ta="center" mt="md" fw={600} c="white">
                {selectedImage.alt}
              </Text>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default CampaignStructure;
