import React from "react";
import "./Header.css";
import { ChevronDown } from "lucide-react";

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">

        <div className="logo">
          <img src="/logo.png" alt="logo" />
        </div>

        <nav className="nav-menu">

          <a href="/">Home</a>

          <a href="/">School ERP</a>

          {/* Modules */}
          <div className="dropdown">
            <button className="nav-btn">
              Modules/Services
              <ChevronDown size={16} />
            </button>

            <div className="dropdown-menu modules-menu">

              <a href="/">School Management Software</a>
              <a href="/">Communication</a>
              <a href="/">Examination Management</a>
              <a href="/">Administration</a>

              <a href="/">Admission Management</a>
              <a href="/">Enrollment</a>
              <a href="/">Attendance System</a>
              <a href="/">Inventory</a>

              <a href="/">WhatsApp For Education</a>
              <a href="/">Holistic Progress Card</a>
              <a href="/">Bus Attendance</a>
              <a href="/">Fee Management</a>

              <a href="/">Mobile App</a>
              <a href="/">Biometric System</a>
              <a href="/">Database Management</a>
              <a href="/">Student Information</a>

              <a href="/">School Bus Tracking System</a>

            </div>
          </div>

          {/* Why Schoollog */}
          <div className="dropdown">
            <button className="nav-btn">
              Why Schoollog
              <ChevronDown size={16} />
            </button>

            <div className="dropdown-menu small-menu">
              <a href="/">How is Schoollog unique!</a>
              <a href="/">Plans</a>
              <a href="/">Best School ERP in Jaipur</a>
            </div>
          </div>

          {/* About */}
          <div className="dropdown">
            <button className="nav-btn">
              About Us
              <ChevronDown size={16} />
            </button>

            <div className="dropdown-menu small-menu">
              <a href="/">Life@Schoollog</a>
              <a href="/">Our Team</a>
              <a href="/">Our Clients</a>
            </div>
          </div>

          <a href="/">Partner Us</a>

          {/* More */}
          <div className="dropdown">
            <button className="nav-btn">
              More
              <ChevronDown size={16} />
            </button>

            <div className="dropdown-menu more-menu">
              <a href="/">Contact Us</a>
              <a href="/">Download Brochure</a>
              <a href="/">Report Cards</a>
              <a href="/">FAQ</a>
              <a href="/">Blog</a>
              <a href="/">Terms And Conditions</a>
              <a href="/">Privacy Policy</a>
              <a href="/">Terms Of Use</a>
              <a href="/">Request Demo</a>
            </div>
          </div>

        </nav>

        <div className="header-buttons">

          <button className="login-btn">
            Login
            <ChevronDown size={16} />
          </button>

          <button className="demo-btn">
            Request Live Demo
          </button>

        </div>

      </div>
    </header>
  );
};

export default Header;