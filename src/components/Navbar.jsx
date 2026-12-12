// import { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import logo from "../img/Netics-removebg.png";
// import "./Navbar.css";

// function Navbar() {
//   const [scrolled, setScrolled] = useState(false);
//   const [coursesOpen, setCoursesOpen] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.scrollY > 50);
//     };

//     window.addEventListener("scroll", handleScroll);

//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <nav
//       className={`navbar navbar-expand-lg sticky-top custom-navbar ${
//         scrolled ? "scrolled" : ""
//       }`}
//     >
//       <div className="container">

//         {/* Logo + Motto */}
//         <Link to="/" className="navbar-brand d-flex align-items-center">
//           <img
//             src={logo}
//             alt="Netics Academy Logo"
//             width="80"
//             className={`me-2 logo-img ${scrolled ? "scrolled" : ""}`}
//           />

//           <div className={`brand-text ${scrolled ? "scrolled" : ""}`}>
//             <span className="academy-name poppins-bold">
//               NETICS ACADEMY
//             </span>

//             <span className="moto poppins-regular">
//               Aspirants Become Achievers
//             </span>
//           </div>
//         </Link>


//         {/* Mobile toggle */}
//         <button
//           className="navbar-toggler"
//           type="button"
//           data-bs-toggle="collapse"
//           data-bs-target="#navbarNav"
//           aria-controls="navbarNav"
//           aria-expanded="false"
//           aria-label="Toggle navigation"
//         >
//           <span className="navbar-toggler-icon"></span>
//         </button>


//         {/* Navigation */}
//         <div className="collapse navbar-collapse" id="navbarNav">

//           <ul className="navbar-nav mx-auto">

//             {/* Home */}
//             <li className="nav-item">
//               <Link
//                 to="/"
//                 className={`nav-link ${scrolled ? "scrolled" : ""}`}
//               >
//                 Home
//               </Link>
//             </li>


//             {/* About */}
//             <li className="nav-item">
//               <Link
//                 to="/about"
//                 className={`nav-link ${scrolled ? "scrolled" : ""}`}
//               >
//                 About
//               </Link>
//             </li>
//             {/* Events */}
//             <li className="nav-item">
//               <Link
//                 to="/events"
//                 className={`nav-link ${scrolled ? "scrolled" : ""}`}
//               >
//                 Events
//               </Link>
//             </li>
//             {/* Events */}
//             <li className="nav-item">
//               <Link
//                 to="/courses"
//                 className={`nav-link ${scrolled ? "scrolled" : ""}`}
//               >
//                 Courses
//               </Link>
//             </li>


//             {/* ================================
//                 COURSES DROPDOWN
//             ================================= */}

//             {/* <li
//   className={`nav-item courses-nav-dropdown ${
//     coursesOpen ? "courses-dropdown-open" : ""
//   }`}
// >
//   <button
//     type="button"
//     className={`nav-link courses-dropdown-toggle ${
//       scrolled ? "scrolled" : ""
//     }`}
//     onClick={() => setCoursesOpen(!coursesOpen)}
//   >
//     Courses
//     <span className="courses-dropdown-arrow">▾</span>
//   </button>

//   <div className="courses-dropdown-menu">

//     <Link
//       to="/courses/technical-courses"
//       onClick={() => setCoursesOpen(false)}
//     >
//       Technical Courses
//     </Link>

//     <Link
//       to="/courses/competitive-courses"
//       onClick={() => setCoursesOpen(false)}
//     >
//       Competitive Courses
//     </Link>

//   </div>
// </li> */}


//             {/* Mentors */}
//             {/* <li className="nav-item">
//               <Link
//                 to="/mentors"
//                 className={`nav-link ${scrolled ? "scrolled" : ""}`}
//               >
//                 Mentors
//               </Link>

//             </li> */}
//              {/* Reviews */}
//             <li className="nav-item">
//               <Link
//                 to="/reviews"
//                 className={`nav-link ${scrolled ? "scrolled" : ""}`}
//               >
//                 Reviews
//               </Link>
//             </li>
            

//             {/* Contact */}
//             <li className="nav-item">
//               <Link
//                 to="/contact"
//                 className={`nav-link ${scrolled ? "scrolled" : ""}`}
//               >
//                 Contact
//               </Link>
//             </li>


//             {/* FAQ */}
//             {/* <li className="nav-item">
//               <Link
//                 to="/faq"
//                 className={`nav-link ${scrolled ? "scrolled" : ""}`}
//               >
//                 FAQ
//               </Link>
//             </li> */}

//           </ul>


//           {/* Book Your Slot */}
//           <a
//             href="https://forms.gle/74Lx9UeXsCbUXNfr9"
//             target="_blank"
//             rel="noopener noreferrer"
//             className={`btn btn-outline-success register-btn px-4 rounded-pill ${
//               scrolled ? "scrolled" : ""
//             }`}
//           >
//             Book Your Slot Now
//           </a>

//         </div>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;
import BrochureDownload from "../components/BrochureDownload";
import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../img/Netics-removebg.png";
import "./Navbar.css";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Events", path: "/events" },
    { name: "Courses", path: "/courses" },
    { name: "Reviews", path: "/reviews" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav
      className={`navbar navbar-expand-lg sticky-top custom-navbar ${
        scrolled ? "scrolled" : ""
      }`}
    >
      <div className="container">

        {/* Logo */}
        <Link
          to="/"
          className="navbar-brand d-flex align-items-center"
          onClick={closeMenu}
        >
          <img
            src={logo}
            alt="Netics Academy Logo"
            width="80"
            className={`me-2 logo-img ${scrolled ? "scrolled" : ""}`}
          />

          <div className={`brand-text ${scrolled ? "scrolled" : ""}`}>
            <span className="academy-name poppins-bold">
              NETICS ACADEMY
            </span>
            <span className="moto poppins-regular">
              Aspirants Become Achievers
            </span>
          </div>
        </Link>

        {/* Mobile Toggle */}
        <button
          className={`navbar-toggler ${scrolled ? "scrolled" : ""}`}
          type="button"
          aria-controls="navbarNav"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation Menu */}
        <div
          className={`collapse navbar-collapse ${
            menuOpen ? "show" : ""
          }`}
          id="navbarNav"
        >
          <ul className="navbar-nav mx-auto">
            {navLinks.map((item) => (
              <li className="nav-item" key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === "/"}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `nav-link ${scrolled ? "scrolled" : ""} ${
                      isActive ? "active" : ""
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
         {/* DOWNLOAD BROCHURE */}
<div className="navbar-brochure-wrapper">
  <BrochureDownload />
</div>
          {/* Book Your Slot */}
          {/* <a
            href="https://forms.gle/74Lx9UeXsCbUXNfr9"
            target="_blank"
            rel="noopener noreferrer"
            className={`btn btn-outline-success register-btn px-4 rounded-pill ${
              scrolled ? "scrolled" : ""
            }`}
            onClick={closeMenu}
          >
            Book Your Slot Now
          </a> */}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
