import React from "react";
import { Link } from "react-router-dom";
import "./Itcourses.css";

function Itcourses() {
  const courses = [
    "CCNA",
    "Cybersecurity",
    "Ethical Hacking",
    "CCNP",
    "AWS",
    "Full Stack",
    "Software Testing",
    "Playwright Automation",
    "UI/UX",
    "VLSI",
    "Embedded System",
    "Python",
    "Java",
  ];

  // Generate course URL
  const getCourseSlug = (course) =>
    course
      .toLowerCase()
      .replace(/\//g, "-")
      .replace(/\s+/g, "-");

  return (
    <section className="companies">
      <h2 className="title">
        Technical Courses Offered by Netics IT Innovations
      </h2>

      <br />

      <div className="companies-slider">
        <div className="slider-track">
          {[...courses, ...courses].map((course, index) => (
            <Link
              key={`${course}-${index}`}
              to={`/courses/${getCourseSlug(course)}`}
              className="course-link"
              aria-label={`View ${course} course details`}
            >
              {course}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Itcourses;