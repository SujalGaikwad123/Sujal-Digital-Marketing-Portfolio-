import { Container, Row, Col } from "react-bootstrap";
import { motion } from "framer-motion";
import {
  Lightbulb,
  TrendingUp,
  Award,
  Target,
  CheckCircle2,
} from "lucide-react";

import "./InternshipLearnings.scss";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: .6,
    },
  },
};

const InternshipLearnings = ({ project }) => {

  return (

    <section className="internship-learnings">

      <Container>

        <motion.div
          className="learnings-heading"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >

          <span>

            Professional Growth

          </span>

          <h2>

            Key Learnings

          </h2>

          <p>

            This internship helped me build practical
            digital marketing skills by working on
            real business projects, campaigns and
            marketing strategies.

          </p>

        </motion.div>

        <Row className="g-4">

          {project.learnings?.map((learning, index) => (

            <Col
              lg={6}
              key={index}
            >

              <motion.div

                className="learning-card"

                variants={fadeUp}

                initial="hidden"

                whileInView="show"

                viewport={{ once: true }}

                transition={{
                  delay: index * .08,
                }}

              >

                <div className="learning-icon">

                  {index === 0 && <Lightbulb size={28} />}
                  {index === 1 && <TrendingUp size={28} />}
                  {index === 2 && <Target size={28} />}
                  {index === 3 && <Award size={28} />}

                </div>

                <div className="learning-content">

                  <h3>

                    {learning.title}

                  </h3>

                  <p>

                    {learning.description}

                  </p>

                  <div className="learning-points">

                    {learning.points?.map((point, i) => (

                      <div
                        key={i}
                        className="point"
                      >

                        <CheckCircle2
                          size={18}
                        />

                        <span>

                          {point}

                        </span>

                      </div>

                    ))}

                  </div>

                </div>

              </motion.div>

            </Col>

          ))}

        </Row>

                {(!project.learnings || project.learnings.length === 0) && (

          <div className="empty-learnings">

            <Lightbulb
              size={70}
              strokeWidth={1.4}
            />

            <h3>

              Learnings Coming Soon

            </h3>

            <p>

              Professional learnings, challenges,
              achievements and growth throughout
              the internship will appear here.

            </p>

          </div>

        )}

      </Container>

    </section>

  );

};

export default InternshipLearnings;