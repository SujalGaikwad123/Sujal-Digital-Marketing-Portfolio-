import { Row, Col } from "react-bootstrap";

const learningProjects = [
  {
    title: "Google Ads Practice",
    description: "Created Search, Display and Performance Max campaigns."
  },
  {
    title: "Meta Ads Practice",
    description: "Built lead generation and awareness campaigns."
  },
  {
    title: "SEO Practice",
    description: "Performed keyword research and technical SEO audits."
  },
  {
    title: "Google Analytics Practice",
    description: "Created reports and dashboards using GA4."
  },
  {
    title: "Google Ads Certification",
    description: "Certification (Coming Soon)"
  },
  {
    title: "Meta Blueprint",
    description: "Certification (Coming Soon)"
  }
];

const LearningProjects = () => {
  return (
    <Row>

      {learningProjects.map((project, index) => (

        <Col
          key={index}
          lg={4}
          md={6}
          sm={12}
          className="mb-4"
        >

          <div className="category-card">

            <h4>{project.title}</h4>

            <p>{project.description}</p>

          </div>

        </Col>

      ))}

    </Row>
  );
};

export default LearningProjects;