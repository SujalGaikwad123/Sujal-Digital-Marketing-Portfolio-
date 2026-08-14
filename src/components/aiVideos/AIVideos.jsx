import React, { useEffect, useRef, useState } from "react";
import "./AIVideos.css";

import {
  Sparkles,
  Play,
  ArrowRight,
  Video,
  WandSparkles,
  Mic2,
  Clapperboard,
  X,
  Maximize2,
} from "lucide-react";


// ============================================================
// AI VIDEO DATA
// ============================================================

const videos = [
  {
    id: 1,

    title: "Search to Customer",

    description:
      "A Google Ads concept showing how search intent can turn into a qualified customer enquiry.",

    video: "/videos/01-search-to-customer.mp4",

    tools: [
      "Google Ads",
      "AI Video",
    ],

    category: "Google Ads",
  },

  {
    id: 2,

    title: "Instagram Makeover",

    description:
      "A social media optimization concept showing how a stronger Instagram presence can improve brand perception.",

    video: "/videos/02-instagram-makeover.mp4",

    tools: [
      "Instagram",
      "AI Video",
    ],

    category: "Social Media",
  },

  {
    id: 3,

    title: "One Product. One Campaign.",

    description:
      "An AI marketing concept showing how one product idea can become a complete digital marketing campaign.",

    video: "/videos/03-one-product-one-campaign.mp4",

    tools: [
      "AI Marketing",
      "Content Creation",
    ],

    category: "AI Marketing",
  },

  {
    id: 4,

    title: "The Salon Nobody Could Find",

    description:
      "A local SEO concept showing how better search visibility can help nearby customers discover a business.",

    video: "/videos/04-salon-local-seo.mp4",

    tools: [
      "Local SEO",
      "Google Business Profile",
    ],

    category: "Local SEO",
  },

  {
    id: 5,

    title: "The Reel That Brought Customers",

    description:
      "A social media marketing concept showing how engaging Reels can turn attention into customer action.",

    video: "/videos/05-reel-that-brought-customers.mp4",

    tools: [
      "Social Media Marketing",
      "Reels",
    ],

    category: "Social Media",
  },
];


// ============================================================
// VIDEO CARD
// ============================================================

const VideoCard = ({
  video,
  onOpen,
}) => {

  return (

    <article
      className="ai-video-card"
      onClick={() => onOpen(video)}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {

        if (
          event.key === "Enter" ||
          event.key === " "
        ) {

          event.preventDefault();

          onOpen(video);

        }

      }}
      aria-label={`Watch ${video.title}`}
    >

      {/* ======================================================
          VIDEO PREVIEW
      ====================================================== */}

      <div className="ai-video-media">

        <video
          src={video.video}
          muted
          playsInline
          preload="metadata"
          className="ai-video-player"
        />


        {/* ====================================================
            DARK OVERLAY
        ==================================================== */}

        <div className="ai-video-overlay" />


        {/* ====================================================
            CATEGORY
        ==================================================== */}

        <span className="ai-video-category">
          {video.category}
        </span>


        {/* ====================================================
            CENTER PLAY BUTTON
        ==================================================== */}

        <button
          type="button"
          className="ai-video-play"
          onClick={(event) => {

            event.stopPropagation();

            onOpen(video);

          }}
          aria-label={`Watch ${video.title}`}
        >

          <Play
            size={22}
            fill="currentColor"
          />

        </button>


        {/* ====================================================
            WATCH LABEL
        ==================================================== */}

        <div className="ai-video-watch-label">

          <Maximize2 size={13} />

          <span>
            Watch Video
          </span>

        </div>

      </div>


      {/* ======================================================
          CARD CONTENT
      ====================================================== */}

      <div className="ai-video-content">

        <div className="ai-video-title-row">

          <h3>
            {video.title}
          </h3>

        </div>


        <p className="ai-video-description">
          {video.description}
        </p>


        {/* ====================================================
            TOOLS
        ==================================================== */}

        <div className="ai-video-tools">

          {video.tools.map((tool) => (

            <span
              key={tool}
              className="ai-video-tool"
            >
              {tool}
            </span>

          ))}

        </div>

      </div>

    </article>

  );
};


// ============================================================
// VIDEO MODAL
// ============================================================

const VideoModal = ({
  video,
  onClose,
}) => {

  const modalVideoRef = useRef(null);


  // ==========================================================
  // LOCK BODY SCROLL
  // ==========================================================

  useEffect(() => {

    document.body.style.overflow = "hidden";

    return () => {

      document.body.style.overflow = "";

    };

  }, []);


  // ==========================================================
  // ESCAPE KEY
  // ==========================================================

  useEffect(() => {

    const handleKeyDown = (event) => {

      if (event.key === "Escape") {
        onClose();
      }

    };

    document.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {

      document.removeEventListener(
        "keydown",
        handleKeyDown
      );

    };

  }, [onClose]);


  // ==========================================================
  // AUTOPLAY AFTER MODAL OPENS
  // ==========================================================

  useEffect(() => {

    if (!modalVideoRef.current) return;

    const videoElement = modalVideoRef.current;

    videoElement
      .play()
      .catch(() => {
        // Browser may block autoplay.
        // User can press play manually.
      });

  }, [video]);


  // ==========================================================
  // MODAL
  // ==========================================================

  return (

    <div
      className="ai-video-modal"
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      onClick={onClose}
    >

      {/* ======================================================
          MODAL CLOSE BUTTON
      ====================================================== */}

      <button
        type="button"
        className="ai-video-modal-close"
        onClick={onClose}
        aria-label="Close video"
      >

        <X size={22} />

      </button>


      {/* ======================================================
          MODAL CONTENT
      ====================================================== */}

      <div
        className="ai-video-modal-content"
        onClick={(event) => {
          event.stopPropagation();
        }}
      >

        {/* ====================================================
            VIDEO
        ==================================================== */}

        <div className="ai-video-modal-player-wrapper">

          <video
            ref={modalVideoRef}
            src={video.video}
            className="ai-video-modal-player"
            controls
            autoPlay
            muted
            playsInline
            preload="auto"
          />

        </div>


        {/* ====================================================
            VIDEO INFORMATION
        ==================================================== */}

        <div className="ai-video-modal-info">

          <div>

            <span className="ai-video-modal-category">
              {video.category}
            </span>

            <h2>
              {video.title}
            </h2>

            <p>
              {video.description}
            </p>

          </div>


          {/* ==================================================
              TOOLS
          ================================================== */}

          <div className="ai-video-modal-tools">

            {video.tools.map((tool) => (

              <span
                key={tool}
                className="ai-video-modal-tool"
              >
                {tool}
              </span>

            ))}

          </div>

        </div>

      </div>

    </div>

  );
};


// ============================================================
// MAIN AI VIDEOS COMPONENT
// ============================================================

const AIVideos = () => {

  const [selectedVideo, setSelectedVideo] =
    useState(null);


  // ==========================================================
  // OPEN VIDEO
  // ==========================================================

  const openVideo = (video) => {

    setSelectedVideo(video);

  };


  // ==========================================================
  // CLOSE VIDEO
  // ==========================================================

  const closeVideo = () => {

    setSelectedVideo(null);

  };


  return (

    <section className="ai-videos-section">

      {/* ======================================================
          BACKGROUND GLOWS
      ====================================================== */}

      <div
        className="
          ai-videos-glow
          ai-videos-glow-one
        "
      />

      <div
        className="
          ai-videos-glow
          ai-videos-glow-two
        "
      />


      {/* ======================================================
          MAIN CONTAINER
      ====================================================== */}

      <div className="ai-videos-container">


        {/* ====================================================
            HEADER
        ==================================================== */}

        <div className="ai-videos-header">


          {/* ==================================================
              HEADER CONTENT
          ================================================== */}

          <div className="ai-videos-header-content">

            <span className="ai-videos-badge">

              <Sparkles size={15} />

              AI VIDEOS

            </span>


            <h2>

              AI-Powered Reels &{" "}

              <span>
                Videos
              </span>

            </h2>


            <p>
              Short-form videos created using AI tools
              for content creation, editing, voiceovers,
              and visual storytelling.
            </p>

          </div>


          {/* ==================================================
              FEATURE HIGHLIGHTS
          ================================================== */}

          <div className="ai-videos-features">


            {/* =================================================
                AI GENERATED
            ================================================= */}

            <div className="ai-video-feature">

              <div className="ai-video-feature-icon">

                <WandSparkles size={19} />

              </div>

              <div>

                <strong>
                  AI Generated
                </strong>

                <span>
                  Ideas to visuals
                </span>

              </div>

            </div>


            {/* =================================================
                SMART EDITING
            ================================================= */}

            <div className="ai-video-feature">

              <div className="ai-video-feature-icon">

                <Clapperboard size={19} />

              </div>

              <div>

                <strong>
                  Smart Editing
                </strong>

                <span>
                  Reels & visual content
                </span>

              </div>

            </div>


            {/* =================================================
                AI VOICEOVER
            ================================================= */}

            <div className="ai-video-feature">

              <div className="ai-video-feature-icon">

                <Mic2 size={19} />

              </div>

              <div>

                <strong>
                  AI Voiceover
                </strong>

                <span>
                  Natural storytelling
                </span>

              </div>

            </div>


            {/* =================================================
                SOCIAL CONTENT
            ================================================= */}

            <div className="ai-video-feature">

              <div className="ai-video-feature-icon">

                <Video size={19} />

              </div>

              <div>

                <strong>
                  Social Content
                </strong>

                <span>
                  Built for short-form
                </span>

              </div>

            </div>

          </div>

        </div>


        {/* ====================================================
            DIVIDER
        ==================================================== */}

        <div className="ai-videos-divider" />


        {/* ====================================================
            VIDEO TOOLBAR
        ==================================================== */}

        <div className="ai-videos-toolbar">

          <div className="ai-videos-filter">

            <span className="ai-videos-filter-icon">

              <Play
                size={14}
                fill="currentColor"
              />

            </span>

            <span>
              All Videos
            </span>

          </div>


          <div className="ai-videos-count">

            <span>
              {videos.length}
            </span>

            <small>
              Projects
            </small>

          </div>

        </div>


        {/* ====================================================
            VIDEO GRID
        ==================================================== */}

        <div className="ai-videos-grid">

          {videos.map((video) => (

            <VideoCard
              key={video.id}
              video={video}
              onOpen={openVideo}
            />

          ))}

        </div>


        {/* ====================================================
            BOTTOM CTA
        ==================================================== */}

        <div className="ai-videos-bottom">

          <div className="ai-videos-bottom-icon">

            <Sparkles size={22} />

          </div>


          <div className="ai-videos-bottom-content">

            <h3>
              AI makes content creation
              smarter, faster & better.
            </h3>

            <p>
              From concept to final edit —
              creative ideas transformed into
              engaging digital content.
            </p>

          </div>


          <div className="ai-videos-bottom-arrow">

            <ArrowRight size={21} />

          </div>

        </div>

      </div>


      {/* ======================================================
          VIDEO MODAL
      ====================================================== */}

      {selectedVideo && (

        <VideoModal
          video={selectedVideo}
          onClose={closeVideo}
        />

      )}

    </section>

  );
};


export default AIVideos;