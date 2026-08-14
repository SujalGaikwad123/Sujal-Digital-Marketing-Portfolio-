import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

import styles from "./ImageLightbox.module.scss";

const ImageLightbox = ({ opened, image, onClose }) => {
  return (
    <AnimatePresence>
      {opened && image && (
        <motion.div
          className={styles.modalBackdrop}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          <motion.div
            className={styles.modalContent}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{
              type: "spring",
              stiffness: 280,
              damping: 22,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className={styles.closeButton}
              onClick={onClose}
              aria-label="Close"
            >
              <X size={22} />
            </button>

            <div className={styles.imageWrapper}>
              <img
                src={image.src}
                alt={image.alt}
                className={styles.image}
              />
            </div>

            {image.alt && (
              <div className={styles.caption}>
                {image.alt}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ImageLightbox;