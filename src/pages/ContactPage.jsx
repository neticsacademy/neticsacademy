
import React, { useState } from "react";
import emailjs from "@emailjs/browser";

import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaArrowRight,
  FaCode,
  FaCheckCircle,
} from "react-icons/fa";

import { Link } from "react-router-dom";
import "./Contact.css";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  course: "",
  message: "",
};

export default function ContactPage() {
  const [formData, setFormData] = useState(initialForm);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");

  // EmailJS configuration
  const SERVICE_ID = "service_0fvmkzs";
  const TEMPLATE_ID = "template_80mnpip";
  const PUBLIC_KEY = "lYb_OVAjIqPd29HUB";

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (status) {
      setStatus("");
    }
  };

  // Submit enquiry through EmailJS
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (sending) return;

    setSending(true);
    setStatus("");

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      phone: formData.phone,
      course: formData.course || "Not specified",
      message: formData.message,
    };

    try {
      const response = await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        templateParams,
        PUBLIC_KEY
      );

      console.log("Email sent successfully:", response);

      setStatus("success");
      setFormData(initialForm);
    } catch (error) {
      console.error("EmailJS sending error:", error);

      setStatus("error");
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="nit-contact-page">

      {/* HERO SECTION */}
      <section className="nit-contact-hero">
        <div className="nit-contact-hero-glow" />

        <div className="nit-contact-container nit-contact-hero-content">

          <span className="nit-contact-eyebrow">
            WE'RE HERE TO HELP
          </span>

          <h1>
            Let's Start a <span>Conversation</span>
          </h1>

          <p>
            Have questions about our training programs, internships,
            or technical courses? Get in touch with our team.
          </p>

          <div className="nit-contact-breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Contact Us</span>
          </div>

        </div>
      </section>


      {/* CONTACT DETAILS AND ENQUIRY FORM */}
      <section className="nit-contact-section">
        <div className="nit-contact-container">

          <div className="nit-contact-layout">

            {/* CONTACT INFORMATION */}
            <aside className="nit-contact-info">

              <span className="nit-contact-section-label">
                CONTACT INFORMATION
              </span>

              <h2>
                We'd Love to <span>Hear From You</span>
              </h2>

              <p className="nit-contact-info-intro">
                Reach out to discuss your learning goals, explore our
                programs, or ask us anything about getting started.
              </p>

              <div className="nit-contact-info-list">

                {/* OFFICE */}
                <a
                  className="nit-contact-info-item"
                  href="https://www.google.com/maps/search/?api=1&query=4th+Floor+Bhadra+Centre+Kunnampuram+Road+Ayurveda+College+Junction+Trivandrum+695001"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="nit-contact-icon">
                    <FaMapMarkerAlt />
                  </span>

                  <span>
                    <strong>Our Office</strong>
                    <small>
                      4th Floor, Bhadra Centre, Kunnampuram Road,
                      Ayurveda College Junction, Trivandrum – 695001,
                      Kerala, India
                    </small>
                  </span>
                </a>

                {/* PHONE */}
                <a
                  className="nit-contact-info-item"
                  href="tel:+918086024800"
                >
                  <span className="nit-contact-icon">
                    <FaPhoneAlt />
                  </span>

                  <span>
                    <strong>Call Us</strong>
                    <small>+91 80860 24 800</small>
                  </span>
                </a>

                {/* EMAIL */}
                <a
                  className="nit-contact-info-item"
                  href="mailto:neticsitinnovations@gmail.com"
                >
                  <span className="nit-contact-icon">
                    <FaEnvelope />
                  </span>

                  <span>
                    <strong>Email Us</strong>
                    <small>
                      neticsitinnovations@gmail.com
                    </small>
                  </span>
                </a>

                {/* WORKING HOURS */}
                <div className="nit-contact-info-item">
                  <span className="nit-contact-icon">
                    <FaClock />
                  </span>

                  <span>
                    <strong>Working Hours</strong>
                    <small>
                      Contact our team for current office hours and
                      appointment availability.
                    </small>
                  </span>
                </div>

              </div>


              {/* HELP CARD */}
              <div className="nit-contact-help-card">
                <FaCode />

                <div>
                  <h3>Ready to Build Your Future?</h3>

                  <p>
                    Tell us what you want to learn. We'll help you
                    explore the right training options.
                  </p>
                </div>
              </div>

            </aside>


            {/* ENQUIRY FORM */}
            <div className="nit-contact-form-card">

              <div className="nit-contact-form-heading">

                <span className="nit-contact-section-label">
                  SEND AN ENQUIRY
                </span>

                <h2>How Can We Help You?</h2>

                <p>
                  Fill in your details and share your requirements.
                </p>

              </div>


              <form onSubmit={handleSubmit}>

                <div className="nit-contact-form-grid">

                  {/* NAME */}
                  <div className="nit-contact-field">
                    <label htmlFor="contact-name">
                      Full Name <span>*</span>
                    </label>

                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleChange}
                      autoComplete="name"
                      required
                      disabled={sending}
                    />
                  </div>


                  {/* EMAIL */}
                  <div className="nit-contact-field">
                    <label htmlFor="contact-email">
                      Email Address <span>*</span>
                    </label>

                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      autoComplete="email"
                      required
                      disabled={sending}
                    />
                  </div>


                  {/* PHONE */}
                  <div className="nit-contact-field">
                    <label htmlFor="contact-phone">
                      Phone Number <span>*</span>
                    </label>

                    <input
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      placeholder="Enter your phone number"
                      value={formData.phone}
                      onChange={handleChange}
                      autoComplete="tel"
                      pattern="[+]?[0-9 ()-]{7,18}"
                      title="Enter a valid phone number."
                      required
                      disabled={sending}
                    />
                  </div>


                  {/* COURSE */}
                  <div className="nit-contact-field">
                    <label htmlFor="contact-course">
                      Course of Interest
                    </label>

                    <select
                      id="contact-course"
                      name="course"
                      value={formData.course}
                      onChange={handleChange}
                      disabled={sending}
                    >
                      <option value="">Select a course</option>
                      <option value="CCNA">CCNA</option>
                      <option value="CCNP">CCNP</option>
                      <option value="AWS">AWS</option>
                      <option value="Software Development">
                        Software Development
                      </option>
                      <option value="Full Stack Development">
                        Full Stack Development
                      </option>
                      <option value="Python Programming">
                        Python Programming
                      </option>
                      <option value="Java">
                        Java
                      </option>
                      <option value="Software Testing">
                        Software Testing
                      </option>
                      <option value="Playwright Automation">
                        Playwright Automation
                      </option>
                      <option value="Networking">
                        Networking
                      </option>
                      <option value="Cybersecurity">
                        Cybersecurity
                      </option>
                      <option value="Cloud Computing">
                        Cloud Computing
                      </option>
                      <option value="Internship">
                        Internship
                      </option>
                      <option value="Other">Other</option>
                    </select>
                  </div>


                  {/* MESSAGE */}
                  <div className="nit-contact-field nit-contact-field-full">
                    <label htmlFor="contact-message">
                      Your Message <span>*</span>
                    </label>

                    <textarea
                      id="contact-message"
                      name="message"
                      rows="5"
                      placeholder="Tell us what you'd like to know..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                      disabled={sending}
                    />
                  </div>

                </div>


                {/* SUBMIT BUTTON */}
                <button
                  type="submit"
                  className="nit-contact-submit"
                  disabled={sending}
                >
                  {sending ? "Sending Enquiry..." : "Submit Enquiry"}

                  {!sending && <FaArrowRight />}
                </button>


                {/* SUCCESS MESSAGE */}
                {status === "success" && (
                  <div
                    className="nit-contact-status success-message"
                    role="status"
                  >
                    <FaCheckCircle />
                    Thank you! Your enquiry has been submitted
                    successfully. Our team will contact you soon.
                  </div>
                )}


                {/* ERROR MESSAGE */}
                {status === "error" && (
                  <div
                    className="nit-contact-status error-message"
                    role="alert"
                  >
                    Unable to send your enquiry. Please try again
                    or contact us directly by email or phone.
                  </div>
                )}


                <p className="nit-contact-form-note">
                  <FaCheckCircle />
                  Your information will be sent securely through
                  our configured email service.
                </p>

              </form>

            </div>

          </div>
        </div>
      </section>


      {/* BOTTOM CALL TO ACTION */}
      <section className="nit-contact-bottom">
        <div className="nit-contact-container nit-contact-bottom-inner">

          <div>
            <h2>
              Your Next Step Starts <span>Here.</span>
            </h2>

            <p>
              Explore our technical training programs and take the next
              step in your learning journey.
            </p>
          </div>

          <Link
            to="/courses"
            className="nit-contact-bottom-button"
          >
            Explore Courses <FaArrowRight />
          </Link>

        </div>
      </section>

    </main>
  );
}
