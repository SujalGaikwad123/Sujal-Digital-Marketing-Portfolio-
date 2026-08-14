import {
  Card,
  Badge,
  Button,
  Group,
  Image,
  Stack,
  Text,
  Title,
  Box,
} from "@mantine/core";

import { Link } from "react-router-dom";

const CampaignCard = ({ campaign, category }) => {
  const hasSubCampaigns =
    Array.isArray(campaign.subCampaigns) &&
    campaign.subCampaigns.length > 0;

  return (
    <Card
      shadow="xl"
      radius="xl"
      withBorder
      padding={0}
      h="100%"
      className="campaign-card"
      style={{
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* ==================================================
          IMAGE
      ================================================== */}

      <Card.Section className="campaign-card-image">
        <Image
          src={
            campaign.heroImage ||
            campaign.coverImage ||
            campaign.hero?.image
          }
          alt={campaign.campaignName || campaign.business}
          height={240}
        />

        <div className="campaign-overlay"></div>

        <Badge
          className="campaign-type-badge"
          radius="xl"
          variant="filled"
          color={
            campaign.categorySlug === "internship-projects"
              ? "violet"
              : undefined
          }
        >
          {hasSubCampaigns
            ? `${campaign.subCampaigns.length} CAMPAIGNS`
            : campaign.campaignType}
        </Badge>
      </Card.Section>

      {/* ==================================================
          CONTENT
      ================================================== */}

      <Stack
        gap="md"
        p="lg"
        className="campaign-card-content"
        style={{
          flex: 1,
        }}
      >
        <Group justify="space-between" align="flex-start">
          <Box>
            <Text
              size="sm"
              c="dimmed"
              fw={500}
              mb={4}
            >
              {campaign.business}
            </Text>

            <Title
              order={3}
              className="campaign-title"
            >
              {campaign.campaignName}
            </Title>
          </Box>
        </Group>

        <Text
          c="dimmed"
          size="sm"
          className="campaign-subtitle"
        >
          {campaign.subtitle}
        </Text>

        {/* ==================================================
            TAGS
        ================================================== */}

        <Group gap="xs" wrap="wrap">
          {campaign.tags?.slice(0, 4).map((tag) => (
            <Badge
              key={tag}
              variant="light"
              radius="xl"
              size="sm"
            >
              {tag}
            </Badge>
          ))}
        </Group>

        {/* ==================================================
            BUTTON
        ================================================== */}

        <Button
          component={Link}
          to={`/case-studies/${category}/${campaign.slug}`}
          fullWidth
          radius="md"
          size="md"
          className="campaign-btn"
          mt="auto"
        >
          {hasSubCampaigns
            ? "View Campaigns →"
            : "Explore Project →"}
        </Button>
      </Stack>
    </Card>
  );
};

export default CampaignCard;