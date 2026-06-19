import React from "react";
import "./ChooseUs.css";

const ChooseUs = () => {
  return (
    <>
      <section className="related-search">
        <div className="related-container">
          <h3>
            🔍 <span>Related Search</span>
          </h3>

          <div className="search-tags">
            <span>School ERP Software</span>
            <span>School Management System</span>
            <span className="active">School Software</span>
          </div>
        </div>
      </section>

      <section className="choose-us-section">
        <div className="choose-us-container">
          <div className="choose-left">
            <button className="choose-btn">
              Choose Us
            </button>

            <h2>
              Wondering How to save time,
              reduce your workload and
              enhance Learning? - By using one
              of the Top school management
              system “SCHOOLLOG”
            </h2>
          </div>

          <div className="choose-right">
            <p>
              Hit the button and start your
            </p>

            <button className="trial-btn">
              15 DAYS TRIAL
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default ChooseUs;