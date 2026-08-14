import { Container, Row, Col } from "react-bootstrap";
import { motion } from "framer-motion";
import { CheckCircle2, Wrench } from "lucide-react";

import {
  SiMeta,
  SiGoogleads,
  SiCanva,
  SiWordpress,
  SiGoogledocs,
  SiGooglesheets,
  SiOpenai,
  SiGoogleanalytics,
} from "react-icons/si";

import {
  FileSpreadsheet,
  Search,
  BarChart3,
} from "lucide-react";

import "./InternshipTools.scss";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },

  show: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.6,
    },
  },
};

const toolIcons = {
  "Meta Ads Manager": SiMeta,

  "Google Search": Search,

"Google Ads Transparency Center": SiGoogleads,

"Digital Trainee SEO Audit Tool": Search,

  "Google Ads": SiGoogleads,

  Canva: SiCanva,

  WordPress: SiWordpress,

  "Google Docs": SiGoogledocs,

  "Google Sheets": SiGooglesheets,

  ChatGPT: SiOpenai,

  "Google Analytics 4": SiGoogleanalytics,

  "Microsoft Excel": FileSpreadsheet,

  "Google Search Console": Search,

  "Looker Studio": BarChart3,
};

const InternshipTools = ({ project }) => {
  // Supports BOTH structures

  const tools = Array.isArray(project.tools)
    ? project.tools
    : project.tools?.items || [];

  const title =
    !Array.isArray(project.tools) && project.tools?.title
      ? project.tools.title
      : "Tools & Technologies";

  const description =
    !Array.isArray(project.tools) && project.tools?.description
      ? project.tools.description
      : "Industry-standard digital marketing, analytics and productivity tools used throughout the internship project.";

  return (
    <section className="internship-tools">
      <Container>
        <motion.div
          className="tools-heading"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <span>Skills Applied</span>

          <h2>{title}</h2>

          <p>{description}</p>
        </motion.div>

        <Row className="g-4">
          {tools.map((tool, index) => (
            <Col lg={4} md={6} key={index}>
              <motion.div
                className="tool-card h-100"
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.08,
                }}
              >
                <div className="tool-top">
                  {(() => {
                    const Icon = toolIcons[tool.name];

                    return Icon ? (
                      <Icon size={46} />
                    ) : (
                      <Wrench size={42} />
                    );
                  })()}
                </div>

                <h3>{tool.name}</h3>

                <p>{tool.description}</p>

                {tool.tasks && tool.tasks.length > 0 && (
                  <div className="tool-features">
                    {tool.tasks.map((task, i) => (
                      <div key={i} className="feature">
                        <CheckCircle2 size={17} />

                        <span>{task}</span>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default InternshipTools;