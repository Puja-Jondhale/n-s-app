import React, { useState } from "react";
import "./Features.css";

const features = [
  {
    title: "Grow Student",
    image: "/grow_student_chart.png",
    content:
      "Schoollog helps schools grow admissions and improve student engagement through smart automation and communication.",
  },
  {
    title: "Communicate Better",
    image: "/communication_chart.png",
    content:
      "Send instant notifications, SMS alerts and communicate efficiently with parents and students.",
  },
  {
    title: "Conduct Assessment",
    image: "/exams_chart.png",
    content:
      "Create exams, test series and result analysis within minutes using Schoollog ERP.",
  },
  {
    title: "Smart Attendance",
    image: "/smart_attendance_chart.png",
    content:
      "Realtime attendance alerts and biometric integration make attendance management effortless.",
  },
  {
    title: "Collect Fee Seamlessly",
    image: "/fee_management_chart.png",
    content:
      "Manage fee collection, reports and dues with complete transparency and automation.",
  },
  {
    title: "Track Better",
    image: "/transport_chart.png",
    content:
      "Manage transport routes, vehicles and student tracking from one platform.",
  },
  {
    title: "Live Classes on the go",
    image: "/online-classes-live.png",
    content:
      "Conduct online classes directly from Schoollog without third-party platforms.",
  },
  {
    title: "Resolve all doubts",
    image: "/doubt-discussion.png",
    content:
      "Students can ask doubts and teachers can respond with videos, files and discussions.",
  },
];

export default function Features() {
  const [active, setActive] = useState(0);

  return (
    <section className="features-section">

      <h1 className="features-heading">
        Here is How we Do it!
      </h1>

      <div className="features-wrapper">

        <div className="left-panel">

          <div className="button-grid">
            {features.map((item, index) => (
              <button
                key={index}
                className={`feature-btn ${
                  active === index ? "active" : ""
                }`}
                onClick={() => setActive(index)}
              >
                {item.title}
              </button>
            ))}
          </div>

          <div className="addon-btn">
            Add On
            <span>+</span>
          </div>

        </div>

        <div className="right-panel">

          <img
            src={features[active].image}
            alt=""
            className="feature-image"
          />

          <h2>{features[active].title}</h2>

          <div className="content-box">
            <p>{features[active].content}</p>

            <p>
              Schoollog ERP provides a complete
              school management platform helping
              schools automate daily operations,
              improve communication and increase
              productivity.
            </p>

            <p>
              The system is user friendly,
              responsive and accessible from
              desktop and mobile devices.
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}