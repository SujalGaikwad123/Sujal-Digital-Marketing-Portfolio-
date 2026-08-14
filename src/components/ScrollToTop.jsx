import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const location = useLocation();

  useEffect(() => {
    /*
     * Do NOT reset to the top when this is an
     * intentional return to the Projects section.
     */
    if (location.state?.scrollToProjects) {
      return;
    }

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [
    location.pathname,
    location.state,
  ]);

  return null;
};

export default ScrollToTop;