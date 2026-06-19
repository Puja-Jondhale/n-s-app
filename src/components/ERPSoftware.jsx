import React from "react";
import "./ERPSoftware.css";

const ERPSoftware = () => {
  return (
    <section className="erp-section">

      <div className="erp-header">
        <h1>
          Welcome to SchoolLog: Your Premier School ERP Software
        </h1>

        <p>
          Where we bring you the most advanced School Management
          System under one roof.
        </p>
      </div>

      <div className="erp-comparison">

        {/* Left Side */}

        <div className="erp-card">

          <p className="erp-top-text">
            Is managing a School becoming headache?
            <br />
            Not with the <span>School ERP Software.</span>
          </p>

          <div className="erp-label">
            TRADITIONAL APPROACH
          </div>

          <img
            src="/traditional_approach.png"
            alt="Traditional Approach"
            className="erp-image"
          />

          <div className="erp-description">
            <strong>Manual Processes :</strong>
            In the traditional approach,
            administrative tasks are often bogged down
            by cumbersome manual processes.
            From admissions to attendance,
            paperwork reigns supreme,
            consuming valuable time and resources.
          </div>

          <div className="erp-buttons">
            <button>Previous</button>
            <button>Next</button>
          </div>

        </div>

        {/* Arrow */}

        <div className="erp-arrow">
          ➜
        </div>

        {/* Right Side */}

        <div className="erp-card">

          <p className="erp-top-text">
            Let us make it simple for you.
            <br />
            With the best
            <span> School Management Software </span>
            in the Market.
          </p>

          <div className="erp-label">
            SCHOOLLOG WAY
          </div>

          <img
            src="/schoollog_way.png"
            alt="Schoollog Way"
            className="erp-image"
          />

          <div className="erp-description">
            <strong>Streamlined Efficiency :</strong>
            SchoolLog streamlines administrative
            tasks with its intuitive interface
            and automation capabilities.
            From admissions to timetables,
            tasks that once took hours can now be
            completed in minutes,
            freeing up time for more meaningful
            endeavors.
          </div>

          <div className="erp-buttons">
            <button>Previous</button>
            <button>Next</button>
          </div>

        </div>

      </div>

    </section>
  );
};

export default ERPSoftware;