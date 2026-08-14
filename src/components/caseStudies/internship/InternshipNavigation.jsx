import { Link } from "react-router-dom";
import { Container, Button } from "react-bootstrap";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  LayoutGrid,
} from "lucide-react";

import "./InternshipNavigations.scss";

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

const InternshipNavigation = ({
  previousProject,
  nextProject,
}) => {
  return (
    <section className="internship-navigation">

      <Container>

        <motion.div
          className="navigation-wrapper"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >

          {/* ==================================================
              PREVIOUS PROJECT
          ================================================== */}

          <div className="navigation-side">

            {previousProject ? (

              <Link
                to={`/case-studies/${previousProject.categorySlug}/${previousProject.slug}`}
                className="navigation-card"
              >

                <ArrowLeft size={22} />

                <div>

                  <small>
                    Previous Project
                  </small>

                  <h4>
                    {previousProject.campaignName}
                  </h4>

                </div>

              </Link>

            ) : (

              <div />

            )}

          </div>

          {/* ==================================================
              BACK TO INTERNSHIP & LIVE PROJECTS
          ================================================== */}

          <Button
            as={Link}
            to="/case-studies?tab=internship"
            state={{
              scrollToProjects: true,
            }}
            className="back-button"
          >

            <LayoutGrid size={18} />

            All Case Studies

          </Button>

          {/* ==================================================
              NEXT PROJECT
          ================================================== */}

          <div className="navigation-side right">

            {nextProject ? (

              <Link
                to={`/case-studies/${nextProject.categorySlug}/${nextProject.slug}`}
                className="navigation-card"
              >

                <div>

                  <small>
                    Next Project
                  </small>

                  <h4>
                    {nextProject.campaignName}
                  </h4>

                </div>

                <ArrowRight size={22} />

              </Link>

            ) : (

              <div />

            )}

          </div>

        </motion.div>

      </Container>

    </section>
  );
};

export default InternshipNavigation;