import { useState, useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import emailjs from "@emailjs/browser";

import contactImg from "../assets/img/contact-img.svg";

import "animate.css";
import TrackVisibility from "react-on-screen";

// ======================================================
// EMAILJS CONFIGURATION
// ======================================================

emailjs.init({
  publicKey: "uostTjhrJz84TovuH",
});

export const Contact = () => {
  // ======================================================
  // FORM INITIAL DETAILS
  // ======================================================

  const formInitialDetails = {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  };

  // ======================================================
  // STATE
  // ======================================================

  const [formDetails, setFormDetails] = useState(formInitialDetails);

  const [buttonText, setButtonText] = useState("Send");

  const [isSending, setIsSending] = useState(false);

  const [toast, setToast] = useState({
    show: false,
    type: "",
    message: "",
  });

  // ======================================================
  // AUTO HIDE TOAST
  // ======================================================

  useEffect(() => {
    if (!toast.show) {
      return;
    }

    const timer = setTimeout(() => {
      setToast({
        show: false,
        type: "",
        message: "",
      });
    }, 4500);

    return () => clearTimeout(timer);
  }, [toast.show]);

  // ======================================================
  // FORM UPDATE
  // ======================================================

  const onFormUpdate = (category, value) => {
    setFormDetails((prevDetails) => ({
      ...prevDetails,
      [category]: value,
    }));
  };

  // ======================================================
  // SHOW TOAST
  // ======================================================

  const showToast = (type, message) => {
    setToast({
      show: true,
      type,
      message,
    });
  };

  // ======================================================
  // CLOSE TOAST
  // ======================================================

  const closeToast = () => {
    setToast({
      show: false,
      type: "",
      message: "",
    });
  };

  // ======================================================
  // FORM SUBMIT - EMAILJS
  // ======================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prevent duplicate submissions
    if (isSending) {
      return;
    }

    // Clear previous toast
    closeToast();

    setIsSending(true);
    setButtonText("Sending...");

    try {
      const response = await emailjs.send(
        "service_6xbogyf",
        "template_64om8ei",
        {
          firstName: formDetails.firstName,
          lastName: formDetails.lastName,
          email: formDetails.email,
          phone: formDetails.phone,
          message: formDetails.message,
        }
      );

      // Log successful EmailJS response
      console.log(
        "EmailJS Success:",
        response.status,
        response.text
      );

      // Reset form only after successful submission
      setFormDetails(formInitialDetails);

      setIsSending(false);
      setButtonText("Send");

      // Success toast
      showToast(
        "success",
        "Message sent successfully! I'll get back to you soon."
      );
    } catch (error) {
      // ======================================================
      // DETAILED EMAILJS ERROR LOGGING
      // ======================================================

      console.error("=================================");
      console.error("EmailJS Error Object:", error);
      console.error("EmailJS Status:", error?.status);
      console.error("EmailJS Text:", error?.text);
      console.error("EmailJS Message:", error?.message);
      console.error("=================================");

      setIsSending(false);
      setButtonText("Send");

      // Show actual EmailJS error when available
      showToast(
        "error",
        error?.text ||
          error?.message ||
          "Unable to send your message. Please try again."
      );
    }
  };

  // ======================================================
  // RETURN
  // ======================================================

  return (
    <section className="contact" id="contact">
      <Container>
        <Row className="align-items-center">

          {/* ==================================================
              CONTACT IMAGE
          ================================================== */}

          <Col xs={12} md={6}>
            <TrackVisibility>
              {({ isVisible }) => (
                <img
                  className={
                    isVisible
                      ? "animate__animated animate__zoomIn"
                      : ""
                  }
                  src={contactImg}
                  alt="Contact Us"
                />
              )}
            </TrackVisibility>
          </Col>

          {/* ==================================================
              CONTACT FORM
          ================================================== */}

          <Col xs={12} md={6}>
            <TrackVisibility>
              {({ isVisible }) => (
                <div
                  className={
                    isVisible
                      ? "animate__animated animate__fadeIn"
                      : ""
                  }
                >

                  <h2>Get In Touch</h2>

                  {/* ==================================================
                      FORM
                  ================================================== */}

                  <form onSubmit={handleSubmit}>

                    {/* ==================================================
                        FIRST NAME + LAST NAME
                    ================================================== */}

                    <Row>
                      <Col xs={12} sm={6}>
                        <input
                          type="text"
                          value={formDetails.firstName}
                          placeholder="First Name"
                          onChange={(e) =>
                            onFormUpdate(
                              "firstName",
                              e.target.value
                            )
                          }
                          required
                          disabled={isSending}
                        />
                      </Col>

                      <Col xs={12} sm={6}>
                        <input
                          type="text"
                          value={formDetails.lastName}
                          placeholder="Last Name"
                          onChange={(e) =>
                            onFormUpdate(
                              "lastName",
                              e.target.value
                            )
                          }
                          required
                          disabled={isSending}
                        />
                      </Col>
                    </Row>

                    {/* ==================================================
                        EMAIL + PHONE
                    ================================================== */}

                    <Row>
                      <Col xs={12} sm={6}>
                        <input
                          type="email"
                          value={formDetails.email}
                          placeholder="Email Address"
                          onChange={(e) =>
                            onFormUpdate(
                              "email",
                              e.target.value
                            )
                          }
                          required
                          disabled={isSending}
                        />
                      </Col>

                      <Col xs={12} sm={6}>
                        <input
                          type="tel"
                          value={formDetails.phone}
                          placeholder="Phone No."
                          onChange={(e) =>
                            onFormUpdate(
                              "phone",
                              e.target.value
                            )
                          }
                          disabled={isSending}
                        />
                      </Col>
                    </Row>

                    {/* ==================================================
                        MESSAGE
                    ================================================== */}

                    <textarea
                      rows="6"
                      value={formDetails.message}
                      placeholder="Message"
                      onChange={(e) =>
                        onFormUpdate(
                          "message",
                          e.target.value
                        )
                      }
                      required
                      disabled={isSending}
                    />

                    {/* ==================================================
                        SEND BUTTON
                    ================================================== */}

                    <button
                      type="submit"
                      className={`contact-send-btn ${
                        isSending ? "is-sending" : ""
                      }`}
                      disabled={isSending}
                    >
                      {isSending ? (
                        <>
                          <span className="contact-btn-spinner"></span>

                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>Send</span>

                          <span className="contact-btn-arrow">
                            →
                          </span>
                        </>
                      )}
                    </button>

                  </form>

                </div>
              )}
            </TrackVisibility>
          </Col>
        </Row>
      </Container>

      {/* ==================================================
          TOAST NOTIFICATION
      ================================================== */}

      {toast.show && (
        <div
          className={`contact-toast ${
            toast.type === "success"
              ? "contact-toast-success"
              : "contact-toast-error"
          }`}
          role="alert"
          aria-live="polite"
        >

          <div className="contact-toast-icon">

            {toast.type === "success" ? "✓" : "!"}

          </div>

          <div className="contact-toast-content">

            <strong>
              {toast.type === "success"
                ? "Message Sent"
                : "Something Went Wrong"}
            </strong>

            <span>
              {toast.message}
            </span>

          </div>

          <button
            type="button"
            className="contact-toast-close"
            onClick={closeToast}
            aria-label="Close notification"
          >
            ×
          </button>

        </div>
      )}
    </section>
  );
};