import React from "react";
import "./Footer.css";
import { Phone, Mail, MessageCircle } from "lucide-react";

import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-top">

        <div className="footer-logo-section">
          <img src="/logo.png" alt="Schoollog" className="footer-logo" />

          <p>
            Schoollog is a cloud-based, AI-powered online software solution for
            schools that efficiently manages academics and operations through
            its School Management System and Learning Management System.
          </p>
        </div>

        <div className="footer-buttons">
          <button>ERP Login</button>
          <button>LMS Login</button>
          <button>Student Login</button>
          <button>Demo Website For Schools</button>
          <button>Request Demo</button>
        </div>
      </div>

      <hr />

      <div className="footer-links">

        <div className="footer-row">
          <h4>Why Schoollog</h4>
          <div>
            <a href="/">How is Schoollog unique!</a>
            <a href="/">Plans</a>
            <a href="/">Best School ERP in Jaipur</a>
          </div>
        </div>

        <div className="footer-row">
          <h4>About Us</h4>
          <div>
            <a href="/">Life@Schoollog</a>
            <a href="/">Our Team</a>
            <a href="/">Partner Us</a>
          </div>
        </div>

        <div className="footer-row">
          <h4>Modules/Services</h4>
          <div>
            <a href="/">School Management Software</a>
            <a href="/">Communication</a>
            <a href="/">Examination Management System</a>
            <a href="/">Administration</a>
            <a href="/">Admission Management System</a>
            <a href="/">Enrollment</a>
            <a href="/">Attendance Management System</a>
            <a href="/">Inventory</a>
            <a href="/">Bus Attendance System</a>
            <a href="/">Fee Management System</a>
            <a href="/">School Mobile App</a>
            <a href="/">Student Information System</a>
          </div>
        </div>

        <div className="footer-row">
          <h4>More</h4>
          <div>
            <a href="/">Contact Us</a>
            <a href="/">Download Brochure</a>
            <a href="/">Report Cards</a>
            <a href="/">FAQ</a>
            <a href="/">Blog</a>
            <a href="/">Terms And Conditions</a>
            <a href="/">Privacy Policy</a>
            <a href="/">Terms Of Use</a>
          </div>
        </div>

      </div>

      <div className="footer-contact">

        <div className="office">
          <h3>Head Office</h3>

          <p>E-42, Reyansh Tower</p>
          <p>Narayan Vihar, Near West Way Heights</p>
          <p>Jaipur, Rajasthan 302020</p>

          <p className="contact-item">
            <Phone size={18} />
            +91 8448443326
          </p>

          <p className="contact-item">
            <Mail size={18} />
            info@schoollog.in
          </p>
        </div>

        <div className="office">
          <h3>Branch Office</h3>

          <p>D.No: 6-144, 1st Floor, SD Plaza</p>
          <p>Vykuntapuram Road, Beside Jio showroom</p>
          <p>Dhanalakshmi Nagar, Tirupati</p>
          <p>Andhra Pradesh, 517501</p>
        </div>

      </div>

      <div className="footer-bottom">

        <div className="social-icons">
          <a href="/">Facebook</a>
          <a href="/">Twitter</a>
          <a href="/">Instagram</a>
          <a href="/">Youtube</a>
          <a href="/">
            <MessageCircle size={22} />
          </a>
        </div>

        <p>
          © 2025 Schoollog. All rights reserved. A venture of
          <span> LB Microtechnologies Pvt. Ltd.</span>
        </p>

      </div>

    </footer>
  );
};

export default Footer;