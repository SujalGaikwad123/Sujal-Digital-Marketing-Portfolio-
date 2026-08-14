import {
  Card,
  Image,
  Text,
  Title,
  Button,
} from "@mantine/core";

import { Link } from "react-router-dom";

const CategoryCard = ({
  title,
  description,
  image,
  link,
}) => {
  return (
    <Card
      className="portfolio-category-card"
      radius="xl"
      withBorder
      padding={0}
      h="100%"
    >
      {/* ================= IMAGE ================= */}

      <div className="portfolio-card-image">

        <Image
          src={image}
          alt={title}
          height={430}
          fit="cover"
        />

        <div className="portfolio-card-overlay"></div>

      </div>

      {/* ================= CONTENT ================= */}

      <div className="portfolio-card-content">

        <div className="portfolio-card-text">

          <Title
            order={2}
            className="portfolio-card-title"
          >
            {title}
          </Title>

          {/* Accent Line */}
          <div className="portfolio-card-accent"></div>

          <Text
            className="portfolio-card-description"
          >
            {description}
          </Text>

        </div>

        <Button
          component={Link}
          to={link}
          variant="transparent"
          className="portfolio-card-button"
        >
          Explore Case Studies

          <span className="portfolio-arrow">
            →
          </span>

        </Button>

      </div>

    </Card>
  );
};

export default CategoryCard;