import { Container, Row, Col, Badge, Button } from "react-bootstrap";
import { motion } from "framer-motion";

import {
  BarChart3,
  TrendingUp,
  Users,
  MousePointerClick,
  Globe,
  Activity,
  Eye,
  Download,
  ArrowUpRight,
} from "lucide-react";

import "./AnalyticsReport.scss";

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

const AnalyticsReport = ({ project }) => {

  if (!project.analyticsReport) return null;

  const report = project.analyticsReport;

  return (

<section className="analytics-report">

<Container>

{/* ============================
Heading
============================ */}

<motion.div

className="analytics-heading"

variants={fadeUp}

initial="hidden"

whileInView="show"

viewport={{ once: true }}

>

<Badge>

Google Analytics 4

</Badge>

<h2>

Campaign Analytics Report

</h2>

<p>

A complete performance report analysing user behaviour, traffic sources,
engagement metrics, campaign effectiveness and conversion insights collected
through Google Analytics 4.

</p>

</motion.div>

{/* ============================
Overview Cards
============================ */}

<Row className="g-4 analytics-overview">

{report.overview.map((item,index)=>(

<Col

lg={3}

md={6}

key={index}

>

<motion.div

className="overview-card"

variants={fadeUp}

initial="hidden"

whileInView="show"

transition={{

delay:index*.08

}}

viewport={{ once:true }}

>

<div className="overview-icon">

{

item.icon==="users" && <Users/>

}

{

item.icon==="sessions" && <Activity/>

}

{

item.icon==="traffic" && <TrendingUp/>

}

{

item.icon==="views" && <Eye/>

}

</div>

<h3>

{item.value}

</h3>

<span>

{item.label}

</span>

<div className="overview-growth">

<ArrowUpRight size={16}/>

{item.growth}

</div>

</motion.div>

</Col>

))}

</Row>

{/* ============================================
        Traffic Sources
============================================ */}

<motion.div
  className="analytics-section"
  variants={fadeUp}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true }}
>

  <div className="section-header">

    <h3>

      <Globe size={26} />

      Traffic Sources

    </h3>

    <p>

      Identify where your website visitors originated and evaluate the
      effectiveness of each acquisition channel.

    </p>

  </div>

  <Row className="g-4">

    {report.trafficSources.map((source, index) => (

      <Col
        lg={4}
        md={6}
        key={index}
      >

        <motion.div
          className="traffic-card"
          variants={fadeUp}
          transition={{
            delay: index * .08,
          }}
        >

          <div className="traffic-top">

            <h4>

              {source.channel}

            </h4>

            <Badge bg="primary">

              {source.percentage}

            </Badge>

          </div>

          <div className="traffic-value">

            {source.sessions}

          </div>

          <small>

            Sessions

          </small>

          <div className="traffic-progress">

            <div
              className="progress-fill"
              style={{
                width: source.percentage,
              }}
            />

          </div>

        </motion.div>

      </Col>

    ))}

  </Row>

</motion.div>

{/* ============================================
        Device Breakdown
============================================ */}

<motion.div
  className="analytics-section"
  variants={fadeUp}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true }}
>

  <div className="section-header">

    <h3>

      <BarChart3 size={26} />

      Device Breakdown

    </h3>

    <p>

      Understand which devices users prefer when visiting the website.

    </p>

  </div>

  <Row className="g-4">

    {report.devices.map((device, index) => (

      <Col
        md={4}
        key={index}
      >

        <motion.div
          className="device-card"
          variants={fadeUp}
          transition={{
            delay: index * .08,
          }}
        >

          <h4>

            {device.name}

          </h4>

          <h2>

            {device.users}

          </h2>

          <span>

            {device.percentage}

          </span>

        </motion.div>

      </Col>

    ))}

  </Row>

</motion.div>

{/* ============================================
        Audience Insights
============================================ */}

<motion.div
  className="analytics-section"
  variants={fadeUp}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true }}
>

  <div className="section-header">

    <h3>

      <Users size={26} />

      Audience Insights

    </h3>

    <p>

      Demographic analysis showing the primary audience interacting with
      the campaign.

    </p>

  </div>

  <Row className="g-4">

    {report.audience.map((item, index) => (

      <Col
        lg={3}
        md={6}
        key={index}
      >

        <motion.div
          className="audience-card"
          variants={fadeUp}
          transition={{
            delay: index * .08,
          }}
        >

          <h2>

            {item.value}

          </h2>

          <span>

            {item.label}

          </span>

        </motion.div>

      </Col>

    ))}

  </Row>

</motion.div>
{/* ============================================
        Conversion Funnel
============================================ */}

<motion.div
  className="analytics-section"
  variants={fadeUp}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true }}
>

  <div className="section-header">

    <h3>

      <MousePointerClick size={26} />

      Conversion Funnel

    </h3>

    <p>

      Visual representation of the customer journey from visitors to
      successful conversions.

    </p>

  </div>

  <div className="conversion-funnel">

    {report.funnel.map((step, index) => (

      <motion.div
        className="funnel-card"
        key={index}
        variants={fadeUp}
        transition={{
          delay: index * .08,
        }}
      >

        <span>

          Step {index + 1}

        </span>

        <h3>

          {step.stage}

        </h3>

        <h2>

          {step.value}

        </h2>

        <small>

          {step.description}

        </small>

      </motion.div>

    ))}

  </div>

</motion.div>

{/* ============================================
        Campaign Performance
============================================ */}

<motion.div
  className="analytics-section"
  variants={fadeUp}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true }}
>

  <div className="section-header">

    <h3>

      <TrendingUp size={26} />

      Campaign Performance

    </h3>

    <p>

      Key performance indicators measured throughout the advertising campaign.

    </p>

  </div>

  <div className="performance-table">

    <table>

      <thead>

        <tr>

          <th>Metric</th>

          <th>Value</th>

          <th>Status</th>

        </tr>

      </thead>

      <tbody>

        {report.performance.map((metric, index) => (

          <tr key={index}>

            <td>

              {metric.metric}

            </td>

            <td>

              {metric.value}

            </td>

            <td>

              <Badge bg="success">

                {metric.status}

              </Badge>

            </td>

          </tr>

        ))}

      </tbody>

    </table>

  </div>

</motion.div>

{/* ============================================
        Top Landing Pages
============================================ */}

<motion.div
  className="analytics-section"
  variants={fadeUp}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true }}
>

  <div className="section-header">

    <h3>

      <Eye size={26} />

      Top Landing Pages

    </h3>

  </div>

  <Row className="g-4">

    {report.topPages.map((page, index) => (

      <Col
        lg={4}
        md={6}
        key={index}
      >

        <motion.div
          className="page-card"
          variants={fadeUp}
          transition={{
            delay: index * .08,
          }}
        >

          <h4>

            {page.page}

          </h4>

          <div className="page-stat">

            <strong>

              {page.views}

            </strong>

            <span>

              Views

            </span>

          </div>

          <div className="page-stat">

            <strong>

              {page.avgTime}

            </strong>

            <span>

              Avg. Time

            </span>

          </div>

        </motion.div>

      </Col>

    ))}

  </Row>

</motion.div>

{/* ============================================
        Recommendations
============================================ */}

<motion.div
  className="analytics-section"
  variants={fadeUp}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true }}
>

  <div className="section-header">

    <h3>

      Recommendations

    </h3>

  </div>

  <div className="recommendation-list">

    {report.recommendations.map((item, index) => (

      <motion.div
        className="recommendation-item"
        key={index}
        variants={fadeUp}
        transition={{
          delay: index * .08,
        }}
      >

        <div className="recommendation-number">

          {index + 1}

        </div>

        <p>

          {item}

        </p>

      </motion.div>

    ))}

  </div>

</motion.div>

{/* ============================================
        Download Report
============================================ */}

<motion.div
  className="download-section"
  variants={fadeUp}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true }}
>

  <Button

    size="lg"

    className="download-btn"

    href={report.file}

    target="_blank"

  >

    <Download size={20} />

    Download Full Analytics Report

  </Button>

</motion.div>

</Container>

</section>

);

};

export default AnalyticsReport;