import React, { useState } from "react";
import "./Ecosystem.css";

const ecosystem = {
  parent: {
    title: "Parent App",
    features: [
      {
        name: "Communication",
        image: "/communication.png"
      },
      {
        name: "Push Notification",
        image: "/push-notification.png"
      },
      {
        name: "Share Exam Results",
        image: "/share-exam-results.png"
      },
      {
        name: "Leave Application",
        image: "/leave-application.png"
      },
      {
        name: "Attendance Notification",
        image: "/attendance-notification.png"
      },
      {
        name: "Exam Schedule",
        image: "/exam-schedule.png"
      },
      {
        name: "Homework Updates",
        image: "/homework-updates.png"
      },
      {
        name: "Online Payment",
        image: "/free-online-payment.png"
      },
      {
        name: "Events & Holidays",
        image: "/event-holidays-update.png"
      },
      {
        name: "School Gallery",
        image: "/school-gallary.png"
      }
    ]
  },

  teacher: {
    title: "Teacher App",
    features: [
      {
        name: "Mark Attendance",
        image: "/mark-attendence.png"
      },
      {
        name: "Share Pictures & Videos",
        image: "/share-pictures-and-videos.webp"
      },
      {
        name: "Assign Homework",
        image: "/assign-homework-updated.png"
      },
      {
        name: "Manage Leave",
        image: "/manage-leave.png"
      },
      {
        name: "Schedule Exam",
        image: "/schedule-exam.png"
      },
      {
        name: "Notify Students",
        image: "/notify-students.png"
      },
      {
        name: "Share Exam Results",
        image: "/share-exam-results.png"
      }
    ]
  },

  director: {
    title: "Director App",
    features: [
      {
        name: "Dashboard",
        image: "/teacher-attendence.png"
      },
      {
        name: "Student Attendance",
        image: "/d-student-attendence.png"
      },
      {
        name: "Expense Reports",
        image: "/expance-reports.png"
      },
      {
        name: "Income Reports",
        image: "/income-reports.png"
      },
      {
        name: "Manage Staff Leave",
        image: "/d-staff-leave.png"
      },
      {
        name: "Daily Collection",
        image: "/daily-collections-updated.png"
      },
      {
        name: "Send Notifications",
        image: "/d-send-notifications.png"
      },
      {
        name: "Concession Report",
        image: "/concession-reports.png"
      },
      {
        name: "Manage School Gallary",
        image: "/d-manage-school-gallary.webp"
      }
    ]
  },

  student: {
    title: "Student App",
    features: [
      {
        name: "Live Classes",
        image: "/s-live-classes.png"
      },
      {
        name: "Video Lectures",
        image: "/vid-lacture.png"
      },
      {
        name: "Doubts",
        image: "/doubts.png"
      },
      {
        name: "Assessment",
        image: "/assessment.png"
      },
      {
        name: "Scoreboard",
        image: "/scoreboard.png"
      },
      {
        name: "Test Analysis",
        image: "/test-analysis.png"
      },
      {
        name: "Resources",
        image: "/resources.png"
      }
    ]
  },

  admin: {
    title: "Admin App",
    features: [
      {
        name: "Attendance Management",
        image: "/admin-student-attendence.png"
      },
      {
        name: "Expense Reports",
        image: "/admin-expance-reports (1).png"
      },
      {
        name: "Staff Management",
        image: "/teacher-attendence.png"
      },
      {
        name: "Income Reports",
        image: "/income-reports.png"
      },
      {
        name: "Staff Leave Management",
        image: "/admin-staff-leave.png"
      },
      {
        name: "Collection Reports",
        image: "/admin-daily-collections.png"
      },
      {
        name: "Send Notification",
        image: "/admin-send-notifications.png"
      },
      {
        name: "Manage Concession",
        image: "/concession-reports.png"
      },
      {
        name: "Manage School Gallary",
        image: "/admin-manage-school-gallary-updated.png"
      }
    ]
  }
};

const Ecosystem = () => {
  const [activeApp, setActiveApp] = useState("parent");
  const [activeFeature, setActiveFeature] = useState(0);

  const currentApp = ecosystem[activeApp];

  return (
    <section className="ecosystem">
      <h2 className="eco-title">The Ecosystem of Apps</h2>

      <div className="app-tabs">
        {Object.keys(ecosystem).map((app) => (
          <button
            key={app}
            className={`app-btn ${activeApp === app ? "active" : ""}`}
            onClick={() => {
              setActiveApp(app);
              setActiveFeature(0);
            }}
          >
            {ecosystem[app].title}
          </button>
        ))}
      </div>

      <div className="eco-content">
        <div className="eco-left">
          {currentApp.features.map((feature, index) => (
            <button
              key={index}
              className={`feature-btn ${
                activeFeature === index ? "active" : ""
              }`}
              onClick={() => setActiveFeature(index)}
            >
              {feature.name}
            </button>
          ))}
        </div>

        <div className="eco-right">
          <img
            src={currentApp.features[activeFeature].image}
            alt=""
          />
        </div>
      </div>
    </section>
  );
};

export default Ecosystem;