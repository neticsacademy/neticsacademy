
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Ugc.css";

export default function Ugc() {
  const [showPopup, setShowPopup] = useState(false);

  const combos = [
    {
      title: "Java Full Stack",
      topics: "Core Java • Spring Boot • React • SQL",
      description: "Build complete web applications.",
    },
    {
      title: "Python Full Stack",
      topics: "Python • Django • HTML • CSS • SQL",
      description: "Develop modern web applications.",
    },
    {
      title: "Software Testing Combo",
      topics: "Manual Testing • Selenium • Playwright",
      description: "Develop professional QA and automation skills.",
    },
    {
      title: "Networking Combo",
    topics: "CCNA • CCNP • Routing • Switching",
    description: "Build strong networking and enterprise infrastructure skills.",
    },
  ];

  return (
    <>
      {/* ANNOUNCEMENT BAR */}
      <div className="ugc-container">
        <div className="ugc-marquee">
          <div className="ugc-marquee-content">
            {Array.from({ length: 2 }).map((_, index) => (
              <span className="ugc-marquee-group" key={index}>
                🚀 <strong>ADMISSIONS OPEN!</strong>
                &nbsp; | &nbsp;
                💻 Explore Software Course Combos
                &nbsp; | &nbsp;
                🎯 Learn Java Full Stack, Python, Testing & Power BI
                &nbsp; | &nbsp;
                📈 Upgrade Your Skills. Build Your Career.
                &nbsp; | &nbsp;
                <button
                  className="ugc-register-link"
                  onClick={() => setShowPopup(true)}
                >
                  Enquire Now →
                </button>
                &nbsp;&nbsp;&nbsp;&nbsp;
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* COMBO COURSES POPUP */}
      {showPopup && (
        <div
          className="ugc-popup-overlay"
          onClick={() => setShowPopup(false)}
        >
          <div
            className="ugc-popup"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="ugc-popup-close"
              onClick={() => setShowPopup(false)}
              aria-label="Close popup"
            >
              ×
            </button>

            <div className="ugc-popup-content">
              <span className="ugc-popup-label">
                NETICS ACADEMY | ADMISSIONS OPEN
              </span>

              <h2>
                Learn More. <span>Build More.</span>
              </h2>

              <p>
                Go beyond individual courses. Explore practical
                software learning pathways designed to develop
                multiple industry-relevant skills.
              </p>

              <div className="ugc-combo-grid">
                {combos.map((combo, index) => (
                  <div className="ugc-combo-card" key={combo.title}>
                    <span className="ugc-combo-number">
                      0{index + 1}
                    </span>

                    <h3>{combo.title}</h3>

                    <p>{combo.description}</p>

                    <small>{combo.topics}</small>
                  </div>
                ))}
              </div>

              <div className="ugc-popup-cta">
                <h3>Not sure which course to choose?</h3>
                <p>
                  Talk to our team and find a learning path
                  that matches your career goals.
                </p>

                <Link
                  to="/contact"
                  className="ugc-enquiry-btn"
                  onClick={() => setShowPopup(false)}
                >
                  Enquire About Courses →
                </Link>
              </div>

              <p className="ugc-popup-footer">
                Practical Training | Expert Guidance | Career-Focused Learning
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
