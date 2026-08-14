/* ---------------- Hero ---------------- */

import heroImage from "./hero/BizRegistroHeroo.png";

/* ---------------- Social Creatives ---------------- */

import creative1 from "./images/creatives/BizRegistro Post1.png";
import creative2 from "./images/creatives/BizRegistro Post2.png";

/* ---------------- Reels (Videos) ---------------- */

import reel1 from "./images/reels/BizRegitroReel-1.mp4";
import reel2 from "./images/reels/BizRegitroReel-2.mp4";

/* ---------------- Meta Ads : Private Limited ---------------- */

import pvtCover from "./images/private-ltd/pvt-ltd-cover.jpeg";
import pvtCampaign from "./images/private-ltd/Campaign.png";
import pvtBudget from "./images/private-ltd/Budget & Schedule.png";
import pvtAudience from "./images/private-ltd/Audience.png";
import pvtConversion from "./images/private-ltd/Conversion.jpg";
import pvtInstantForm from "./images/private-ltd/Destination Form.jpg";
import pvtPreview from "./images/private-ltd/Preview.jpg";

/* ---------------- Meta Ads : GST ---------------- */

import gstCover from "./images/gst-registration/gst-regis-cover.jpeg";
import gstCampaign from "./images/gst-registration/Campaign.png";
import gstBudget from "./images/gst-registration/Budget & Schedule.png";
import gstAudience from "./images/gst-registration/Audience.png";
import gstConversion from "./images/gst-registration/Conversion.jpg";
import gstInstantForm from "./images/gst-registration/Destination Form.jpg";
import gstPreview from "./images/gst-registration/Preview.jpg";

/* ---------------- Google Ads ---------------- */

import bestTaxInfo from "./images/google-ads-reports/BestTaxInfoReport.jpeg";
import digitizeBrand from "./images/google-ads-reports/DigitizeBrandReport.jpeg";
import registrationArena from "./images/google-ads-reports/RegistrationArenaReport.jpeg";
import setupFilings from "./images/google-ads-reports/SetupFillingsReport.jpeg";
import sevenMentor from "./images/google-ads-reports/SevenMentorReport.jpeg";


/* ---------------- Export ---------------- */

export const assets = {
  heroImage,

  images: {
    creatives: {
      post1: creative1,
      post2: creative2,
    },

    reels: {
      reel1,
      reel2,
    },

    metaAds: {
      privateLtd: {
        cover: pvtCover,
        campaignSetup: pvtCampaign,
        budget: pvtBudget,
        audience: pvtAudience,
        conversion: pvtConversion,
        instantForm: pvtInstantForm,
        placementPreview: pvtPreview,
      },

      gst: {
        cover: gstCover,
        campaign: gstCampaign,
        budget: gstBudget,
        audience: gstAudience,
        conversion: gstConversion,
        instantForm: gstInstantForm,
        preview: gstPreview,
      },
    },

    googleAds: {
      competitors: {
        bestTaxInfo,
        digitizeBrand,
        registrationArena,
        setupFilings,
        sevenMentor,
      },
    },
  },

documents: {
  contentCalendar:
    "/internship-documents/bizregistro/BIZ%20REGISTRO%2030%20Days%20SM%20Calender.docx",

  competitorResearch: {
    socialMedia:
      "/internship-documents/bizregistro/Social-Media-Clients-compititors-Reasarch-Format.xlsx",

    seo:
      "/internship-documents/bizregistro/SEO-Clients-Competitor-Research.xlsx",
  },

  seo: {
    audit:
      "/internship-documents/bizregistro/bizregistro.com%20Report.pdf",

    keywordResearch:
      "/internship-documents/bizregistro/Task_7_SEO_Blogs_Biz_Registro.docx",
  },
},

  videos: {
    reels: {
      reel1,
      reel2,
    },

    metaAds: {},

    walkthroughs: {},
  },
};

export default assets;