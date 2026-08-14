import { useState } from "react";
import { createPortal } from "react-dom";

import { Card, Title, SimpleGrid } from "@mantine/core";

import { motion, AnimatePresence } from "framer-motion";

import {
  Image as ImageIcon,
  Maximize2,
  X,
  Sparkles,
} from "lucide-react";

import styles from "./Gallery.module.scss";


const Gallery = ({ campaign }) => {
  const [selectedImage, setSelectedImage] = useState(null);


  // ======================================================
  // CONTAINER ANIMATION
  // ======================================================

  const containerVariants = {
    hidden: {
      opacity: 0,
    },

    show: {
      opacity: 1,

      transition: {
        staggerChildren: 0.12,
      },
    },
  };


  // ======================================================
  // IMAGE CARD ANIMATION
  // ======================================================

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 20,
      scale: 0.95,
    },

    show: {
      opacity: 1,
      y: 0,
      scale: 1,

      transition: {
        type: "spring",
        stiffness: 260,
        damping: 20,
      },
    },
  };


  // ======================================================
  // SCREENSHOTS
  // ======================================================

  const screenshots = campaign?.screenshots || [];


  // ======================================================
  // OPEN IMAGE PREVIEW
  // ======================================================

  const handleOpenImage = (src, alt) => {
    setSelectedImage({
      src,
      alt,
    });
  };


  // ======================================================
  // CLOSE IMAGE PREVIEW
  // ======================================================

  const handleCloseImage = () => {
    setSelectedImage(null);
  };


  // ======================================================
  // COMPONENT
  // ======================================================

  return (
    <>
      <Card
        shadow="xl"
        radius="xl"
        p="xl"
        mb="xl"
        withBorder
        className={styles.galleryCard}
      >

        {/* ==================================================
            BACKGROUND ACCENT GLOW
        ================================================== */}

        <div className={styles.glowTopRight} />


        {/* ==================================================
            HEADER SECTION
        ================================================== */}

        <div className={styles.headerContainer}>

          <div className={styles.headerLeft}>

            <div className={styles.iconBox}>
              <ImageIcon size={20} />
            </div>


            <div>

              <Title
                order={2}
                className={styles.galleryTitle}
              >
                {campaign.galleryTitle || "Project Gallery"}
              </Title>


              <p className={styles.gallerySubtitle}>

                {campaign.galleryDescription ||
                  "Project deliverables and supporting visuals"}{" "}

                ({screenshots.length})

              </p>

            </div>

          </div>


          {screenshots.length > 0 && (

            <span className={styles.liveBadge}>

              <Sparkles size={14} />

              Live Assets

            </span>

          )}

        </div>


        {/* ==================================================
            GRID CONTAINER
        ================================================== */}

        {screenshots.length === 0 ? (

          <div className={styles.emptyState}>

            <ImageIcon
              size={40}
              className={styles.emptyIcon}
            />

            <p className={styles.emptyText}>
              No screenshots available for this campaign.
            </p>

          </div>

        ) : (

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{
              once: true,
              margin: "-50px",
            }}
          >

            <SimpleGrid
              cols={{
                base: 1,
                sm: 2,
                lg: 3,
              }}
              spacing="lg"
            >

              {screenshots.map((item, index) => {

                const imgSrc =
                  item.image || item;


                const imgAlt =
                  item.title ||
                  `Screenshot ${index + 1}`;


                return (

                  <motion.div
                    key={index}

                    variants={itemVariants}

                    whileHover={{
                      y: -6,

                      transition: {
                        duration: 0.2,
                      },
                    }}

                    className={styles.imageCard}

                    onClick={() =>
                      handleOpenImage(
                        imgSrc,
                        imgAlt
                      )
                    }
                  >

                    {/* ==================================================
                        IMAGE WRAPPER
                    ================================================== */}

                    <div
                      className={
                        styles.imageWrapper
                      }
                    >

                      <img
                        src={imgSrc}
                        alt={imgAlt}
                        className={
                          styles.screenshotImage
                        }
                      />


                      {/* ==================================================
                          HOVER OVERLAY
                      ================================================== */}

                      <div
                        className={
                          styles.overlay
                        }
                      >

                        <span
                          className={
                            styles.overlayText
                          }
                        >
                          {imgAlt}
                        </span>


                        <div
                          className={
                            styles.zoomButton
                          }
                        >
                          <Maximize2
                            size={16}
                          />
                        </div>

                      </div>

                    </div>

                  </motion.div>

                );
              })}

            </SimpleGrid>

          </motion.div>

        )}

      </Card>


      {/* ==================================================
          FULL SCREEN IMAGE PREVIEW

          IMPORTANT:
          This is rendered directly into document.body.

          It is NOT inside galleryCard.

          Therefore galleryCard overflow/blur/position
          cannot restrict the modal to the gallery section.
      ================================================== */}

      {typeof document !== "undefined" &&
        createPortal(

          <AnimatePresence>

            {selectedImage && (

              <motion.div
                initial={{
                  opacity: 0,
                }}

                animate={{
                  opacity: 1,
                }}

                exit={{
                  opacity: 0,
                }}

                onClick={
                  handleCloseImage
                }

                className={
                  styles.modalBackdrop
                }
              >

                <motion.div
                  initial={{
                    scale: 0.9,
                    opacity: 0,
                  }}

                  animate={{
                    scale: 1,
                    opacity: 1,
                  }}

                  exit={{
                    scale: 0.9,
                    opacity: 0,
                  }}

                  transition={{
                    type: "spring",
                    damping: 25,
                    stiffness: 300,
                  }}

                  onClick={(e) =>
                    e.stopPropagation()
                  }

                  className={
                    styles.modalContent
                  }
                >

                  {/* ==================================================
                      CLOSE BUTTON
                  ================================================== */}

                  <button
                    type="button"

                    onClick={
                      handleCloseImage
                    }

                    className={
                      styles.closeButton
                    }

                    aria-label="Close image preview"
                  >

                    <X size={22} />

                  </button>


                  {/* ==================================================
                      FULL SCREEN IMAGE AREA
                  ================================================== */}

                  <div
                    className={
                      styles.modalImageWrapper
                    }
                  >

                    <img
                      src={
                        selectedImage.src
                      }

                      alt={
                        selectedImage.alt
                      }

                      className={
                        styles.modalImage
                      }

                    />

                  </div>


                  {/* ==================================================
                      IMAGE CAPTION
                  ================================================== */}

                  {selectedImage.alt && (

                    <div
                      className={
                        styles.modalCaption
                      }
                    >
                      {selectedImage.alt}
                    </div>

                  )}

                </motion.div>

              </motion.div>

            )}

          </AnimatePresence>,

          document.body

        )}

    </>
  );
};


export default Gallery;