/* ---------------- Hero ---------------- */

import heroImage from "./hero/heroImage.png";

/* ---------------- Google Ads Campaign Images ---------------- */

import audienceGoogle from "./images/LiveCampaignGoogleAds/audience.png";
import budgetGoogle from "./images/LiveCampaignGoogleAds/budget&schedule.png";
import insightGoogle from "./images/LiveCampaignGoogleAds/campaign-insights.png";
import locationGoogle from "./images/LiveCampaignGoogleAds/locations.png";
import objectiveGoogle from "./images/LiveCampaignGoogleAds/objective.png";
import previewGoogle from "./images/LiveCampaignGoogleAds/preview.png";

import performanceEvidence from "./images/LiveCampaignGoogleAds/performanceEvidence.png";
import optimizationEvidence from "./images/LiveCampaignGoogleAds/optimizationEvidence.png";

/* ---------------- Meta Ads Campaign Images ---------------- */

import audienceMeta from "./images/LiveCampaignMetaAds/audience.png";
import budgetMeta from "./images/LiveCampaignMetaAds/budget&schedule.png";
import insightMeta from "./images/LiveCampaignMetaAds/campaign-insights.png";
import conversionMeta from "./images/LiveCampaignMetaAds/conversion.png";
import objectiveMeta from "./images/LiveCampaignMetaAds/objective.png";
import previewMeta from "./images/LiveCampaignMetaAds/preview.png";

/* ---------------- Search Console ---------------- */

import gscReport from "./images/gsc/report.png";

/* ---------------- Export ---------------- */

const assets = {
  heroImage,

  images: {
    gsc: {
      report: gscReport,

      // Main image for GSC card
      gsc: gscReport,
    },

    /* ---------------- Google Ads ---------------- */

    googleAds: {
      goal: objectiveGoogle,
      audience: audienceGoogle,
      budget: budgetGoogle,
      location: locationGoogle,
      preview: previewGoogle,
      dashboard: insightGoogle,
      performanceEvidence,
      optimizationEvidence,
    },

    /* ---------------- Meta Ads ---------------- */

    metaAds: {
      campaign: objectiveMeta,
      audience: audienceMeta,
      budget: budgetMeta,
      conversion: conversionMeta,
      instantForm: previewMeta,
      preview: previewMeta,
      dashboard: insightMeta,
    },
  },

  /* ---------------- Documents ---------------- */

  documents: {
  googleAdsReport:
    "/internship-documents/digital-trainee/LiveCampaignGoogleAds.xlsx",

  metaAdsReport:
    "/internship-documents/digital-trainee/LiveCampaignMetaAds.xlsx",

  ga4Report:
    "/internship-documents/digital-trainee/Google-Analytics-Reporting-for-Digital-Trainee%20(2).pdf",

  gscReport:
    "/internship-documents/digital-trainee/Google-Search-Console-report-for-digital-trainee%20(2).pdf",
},
};

export default assets;