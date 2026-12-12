
import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import "./BrochureDownload.css";

const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbx9ZMjdwjlqK6AXegHnIBSZ6-e3P8IFKe0KIFNeBzxcLM8tgtDbb71NfDseAdecc1vRJA/exec";

const initialForm = {
  name: "",
  email: "",
  course: "",
};

export default function BrochureDownload() {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState(initialForm);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  const handleChange = (e) => {
    setFormData((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (submitting) return;

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.course
    ) {
      setError("Please complete all fields.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(formData.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      // Prepare data for Google Apps Script
      const enquiryData = new URLSearchParams();

      enquiryData.append("name", formData.name.trim());
      enquiryData.append("email", formData.email.trim());
      enquiryData.append("course", formData.course);

      // Submit enquiry to Google Sheets
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        body: enquiryData,
      });

      // Start brochure download after submission request
      const link = document.createElement("a");

      link.href = "/brochures/netics-brochure.pdf";
      link.download = "Netics-IT-Innovations-Brochure.pdf";

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setFormData(initialForm);
      setIsOpen(false);
      setError("");
    } catch (err) {
      console.error("Brochure enquiry submission error:", err);

      setError(
        "Unable to submit your enquiry. Please check your internet connection and try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* DOWNLOAD BUTTON */}
      <button
        type="button"
        className="brochure-download-btn"
        onClick={() => setIsOpen(true)}
      >
        <span>Download Brochure</span>
        <span>↓</span>
      </button>

      {/* BROCHURE POPUP */}
      {isOpen &&
        createPortal(
          <div
            className="brochure-modal-overlay"
            onClick={(e) => {
              if (e.target === e.currentTarget && !submitting) {
                setIsOpen(false);
              }
            }}
          >
            <div
              className="brochure-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="brochure-title"
            >
              <button
                type="button"
                className="brochure-close-btn"
                onClick={() => !submitting && setIsOpen(false)}
                aria-label="Close brochure form"
                disabled={submitting}
              >
                ×
              </button>

              <span className="brochure-label">
                NETICS IT INNOVATIONS
              </span>

              <h2 id="brochure-title">
                Get Our Course Brochure
              </h2>

              <p>
                Fill in your details to download our professional
                training and course brochure.
              </p>

              <form onSubmit={handleSubmit}>
                <label htmlFor="brochure-name">
                  Full Name *
                </label>

                <input
                  id="brochure-name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  disabled={submitting}
                />

                <label htmlFor="brochure-email">
                  Email Address *
                </label>

                <input
                  id="brochure-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={submitting}
                />

                <label htmlFor="brochure-course">
                  Select Course *
                </label>

                <select
                  id="brochure-course"
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  required
                  disabled={submitting}
                >
                  <option value="">
                    Choose your interested course
                  </option>

                  <option value="CCNA">CCNA</option>
                  <option value="CCNP">CCNP</option>
                  <option value="Cybersecurity">Cybersecurity</option>
                  <option value="Ethical Hacking">Ethical Hacking</option>
                  <option value="AWS">AWS</option>
                  <option value="Full Stack">Full Stack Development</option>
                  <option value="Python">Python</option>
                  <option value="Java">Java</option>
                  <option value="Software Testing">Software Testing</option>
                  <option value="Playwright Automation">
                    Playwright Automation
                  </option>
                  <option value="UI/UX">UI/UX Design</option>
                  <option value="VLSI">VLSI</option>
                  <option value="Embedded System">Embedded System</option>
                  <option value="Other">Other Courses</option>
                </select>

                {error && (
                  <p className="brochure-error" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="brochure-submit-btn"
                  disabled={submitting}
                >
                  {submitting
                    ? "Submitting..."
                    : "Download PDF ↓"}
                </button>
              </form>

              <small>
                Your details help us understand your course interest.
              </small>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}