import { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { internshipProjects } from "../data/internshipProjects";

import InternshipHero from "../components/caseStudies/internship/InternshipHero";
import InternshipOverview from "../components/caseStudies/internship/InternshipOverview";
import InternshipDocuments from "../components/caseStudies/internship/InternshipDocuments";
import InternshipShowcase from "../components/caseStudies/internship/InternshipShowcase";

import AnalyticsShowcase from "../components/caseStudies/internship/AnalyticsShowcase";
import LiveCampaigns from "../components/caseStudies/internship/LiveCampaigns";
import AnalyticsReports from "../components/caseStudies/internship/AnalyticsReports";
import GoogleAdsSuccess from "../components/caseStudies/internship/GoogleAdsSuccess";

import InternshipTools from "../components/caseStudies/internship/InternshipTools";
import InternshipLearnings from "../components/caseStudies/internship/InternshipLearnings";
import InternshipNavigation from "../components/caseStudies/internship/InternshipNavigation";

const InternshipDetail = () => {
  const { slug } = useParams();

  const navigate = useNavigate();

  const project = internshipProjects.find((item) => item.slug === slug);

  const projectIndex = useMemo(() => {
    return internshipProjects.findIndex((item) => item.slug === slug);
  }, [slug]);

  const previousProject =
    projectIndex > 0 ? internshipProjects[projectIndex - 1] : null;

  const nextProject =
    projectIndex < internshipProjects.length - 1
      ? internshipProjects[projectIndex + 1]
      : null;

  if (!project) {
    return (
      <div
        className="text-center py-5"
        style={{
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          background: "#0B0B0F",
          color: "#fff",
        }}
      >
        <div>
          <h1>404</h1>

          <p>Internship Project Not Found</p>

          <button
            className="btn btn-primary"
            onClick={() => navigate("/case-studies")}
          >
            Back to Case Studies
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <InternshipHero project={project} />

      <InternshipOverview project={project} />

      <GoogleAdsSuccess project={project} />

      <InternshipDocuments project={project} />

      {project.liveCampaigns && <LiveCampaigns project={project} />}

      {project.analyticsReports && <AnalyticsReports project={project} />}

      <InternshipShowcase project={project} />

      <InternshipTools project={project} />

      <InternshipLearnings project={project} />

      <InternshipNavigation
        previousProject={previousProject}
        nextProject={nextProject}
      />
    </>
  );
};

export default InternshipDetail;
