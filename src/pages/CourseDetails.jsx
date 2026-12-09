
import React from "react";
import { useParams, Link } from "react-router-dom";
import { courseCategories } from "./It_courses";
import "./CourseDetails.css";

export default function CourseDetails() {
  const { slug } = useParams();

  const allCourses = courseCategories.flatMap((category) =>
    category.courses.map((course) => ({
      ...course,
      category: category.title,
    }))
  );

  const course = allCourses.find(
    (item) =>
      item.name.toLowerCase().replace(/\s+/g, "-").replace(/\//g, "-") === slug
  );

  if (!course) {
    return (
      <div className="course-not-found">
        <h2>Course Not Found</h2>
        <Link to="/courses">Back to Courses</Link>
      </div>
    );
  }

  const topics = course.topics || [];

  return (
    <section className="course-details-page">

      {/* HERO */}
      <section className="cd-hero">
        <div className="cd-container cd-hero-grid">

          <div className="cd-hero-content">
            <span className="cd-eyebrow">
              NETICS IT INNOVATIONS
            </span>

            <p className="cd-category">{course.category}</p>

            <h1>
              {course.name}
              <span> Course</span>
            </h1>

            <p className="cd-hero-description">
              {course.description}
            </p>

            <div className="cd-hero-actions">
              <Link
                to="/contact"
                state={{ courseName: course.name }}
                className="cd-primary-btn"
              >
                Enquire Now →
              </Link>

              <a href="#curriculum" className="cd-secondary-btn">
                Explore Curriculum
              </a>
            </div>
          </div>

          <div className="cd-hero-panel">
            <div className="cd-panel-icon">✦</div>

            <span>COURSE AT A GLANCE</span>

            <h2>{course.name}</h2>

            <div className="cd-panel-divider"></div>

            <div className="cd-panel-stat">
              <strong>{String(topics.length).padStart(2, "0")}</strong>
              <span>Learning Areas</span>
            </div>

            <div className="cd-panel-stat">
              <strong>01</strong>
              <span>Structured Learning Programme</span>
            </div>

            <div className="cd-panel-bottom">
              Practical knowledge. Structured learning.
            </div>
          </div>

        </div>
      </section>


      {/* COURSE OVERVIEW */}
      <section className="cd-overview">
        <div className="cd-container cd-overview-grid">

          <div className="cd-overview-heading">
            <span className="cd-eyebrow">COURSE OVERVIEW</span>

            <h2>
              About the <span>Course</span>
            </h2>

            <div className="cd-orange-line"></div>
          </div>

          <div className="cd-overview-content">
            <p className="cd-overview-main">
              {course.description}
            </p>

            <p>
              This training programme focuses on developing
              practical, industry-relevant knowledge through
              structured learning and technical concepts.
            </p>

            <p>
              Explore the learning areas and curriculum below
              to understand the topics covered in this programme.
            </p>
          </div>

        </div>
      </section>


      {/* KEY LEARNING AREAS */}
      <section className="cd-learning">
        <div className="cd-container">

          <div className="cd-section-heading">
            <span className="cd-eyebrow">SKILLS & KNOWLEDGE</span>

            <h2>
              What You Will <span>Learn</span>
            </h2>

            <p>
              Explore the important concepts included in the
              {` ${course.name} `}training programme.
            </p>
          </div>

          <div className="cd-learning-grid">
            {topics.map((topic, index) => (
              <div className="cd-learning-card" key={topic}>

                <div className="cd-learning-number">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="cd-learning-symbol">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <h3>{topic}</h3>

                <div className="cd-learning-line"></div>

              </div>
            ))}
          </div>

        </div>
      </section>


      {/* CURRICULUM */}
      <section className="cd-curriculum" id="curriculum">
        <div className="cd-container">

          <div className="cd-section-heading">
            <span className="cd-eyebrow">COURSE CONTENT</span>

            <h2>
              Course <span>Curriculum</span>
            </h2>

            <p>
              A structured look at the topics covered in this course.
              Expand each module to explore its learning area.
            </p>
          </div>

          <div className="cd-curriculum-layout">

            <div className="cd-curriculum-list">
              {topics.map((topic, index) => (
                <details
                  className="cd-module"
                  key={topic}
                  open={index === 0}
                >
                  <summary>
                    <span className="cd-module-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="cd-module-title">
                      {topic}
                    </span>

                    <span className="cd-module-toggle">+</span>
                  </summary>

                  <div className="cd-module-content">
                    <p>
                      Explore {topic} as part of the {course.name}
                      {" "}training curriculum.
                    </p>
                  </div>
                </details>
              ))}
            </div>

            <aside className="cd-curriculum-aside">
              <span>YOUR LEARNING JOURNEY</span>

              <h3>
                Build your knowledge step by step.
              </h3>

              <p>
                Understand the concepts covered in each learning
                area and develop your technical knowledge through
                structured training.
              </p>

              <div className="cd-aside-count">
                <strong>{topics.length}</strong>
                <span>Learning Areas</span>
              </div>

              <Link
                to="/contact"
                state={{ courseName: course.name }}
                className="cd-aside-link"
              >
                Ask About This Course →
              </Link>
            </aside>

          </div>
        </div>
      </section>


      {/* LEARNING APPROACH */}
      <section className="cd-approach">
        <div className="cd-container">

          <div className="cd-section-heading">
            <span className="cd-eyebrow">WHY LEARN WITH NETICS?</span>

            <h2>
              A Focus on <span>Practical Learning</span>
            </h2>
          </div>

          <div className="cd-approach-grid">

            <div className="cd-approach-card">
              <span>01</span>
              <h3>Structured Learning</h3>
              <p>
                Learn course concepts through an organized
                learning sequence.
              </p>
            </div>

            <div className="cd-approach-card">
              <span>02</span>
              <h3>Practical Exposure</h3>
              <p>
                Focus on understanding technical concepts
                and their practical applications.
              </p>
            </div>

            <div className="cd-approach-card">
              <span>03</span>
              <h3>Technical Guidance</h3>
              <p>
                Develop your knowledge with guidance
                throughout the learning process.
              </p>
            </div>

          </div>
        </div>
      </section>


      {/* FINAL CTA */}
      <section className="cd-cta">
        <div className="cd-container cd-cta-inner">

          <div>
            <span className="cd-eyebrow">START YOUR JOURNEY</span>

            <h2>
              Interested in learning {course.name}?
            </h2>

            <p>
              Contact our team to know more about course
              details, batch schedules and enrolment.
            </p>
          </div>

          <div className="cd-cta-actions">
            <Link
              to="/contact"
              state={{ courseName: course.name }}
              className="cd-primary-btn"
            >
              Enquire About This Course →
            </Link>

            <Link to="/courses" className="cd-back-link">
              ← Explore Other Courses
            </Link>
          </div>

        </div>
      </section>

    </section>
  );
}
