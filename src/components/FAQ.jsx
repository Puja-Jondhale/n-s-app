import React, { useState } from "react";
import "./FAQ.css";

const faqData = [
  {
    question: "Why do we need school management system?",
    answer:
      "A School Management System is essential for educational institutions to efficiently handle administrative tasks, streamline processes, and enhance communication among stakeholders."
  },
  {
    question: "What is the scope of school management system?",
    answer:
      "A school management system's scope includes managing staff, finances, scheduling, student information, academic records, communication channels, and resource allocation."
  },
  {
    question: "How school management system works?",
    answer:
      "A school management system works by organizing student and staff information, managing academic tasks like scheduling and grading, tracking attendance, and facilitating communication among stakeholders."
  },
  {
    question: "Why school management system is needed?",
    answer:
      "A school management system is needed to streamline administrative tasks, improve communication between stakeholders, and enhance academic processes."
  },
  {
    question: "How can school management system eliminate these concerns of parents?",
    answer:
      "A school management system can address parents concerns by providing real-time updates on their child's progress and transparent communication."
  },
  {
    question: "What if school management system is not good?",
    answer:
      "A poor school management system can lead to inefficiencies, communication issues, and security risks."
  },
  {
    question: "How to set school management system?",
    answer:
      "Assess needs, choose software, configure it, migrate data, train users, test thoroughly, and deploy."
  },
  {
    question: "How to reset the password of school management system?",
    answer:
      "Go to the login page, click Forgot Password, verify identity, and create a new password."
  },
  {
    question: "What does a school management system do?",
    answer:
      "It manages student records, attendance, fees, communication, scheduling, examinations, and reports."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    if (openIndex === index) {
      setOpenIndex(null);
    } else {
      setOpenIndex(index);
    }
  };

  return (
    <section className="faq-section">
      <div className="faq-container">
        <h2 className="faq-heading">
          Frequently Asked Questions <span>(FAQs)</span>
        </h2>

        {faqData.map((item, index) => (
          <div className="faq-item" key={index}>
            <div className="faq-question">
              <h3>{item.question}</h3>

              <button
                className="faq-icon"
                onClick={() => toggleFAQ(index)}
              >
                {openIndex === index ? "−" : "+"}
              </button>
            </div>

            {openIndex === index && (
              <div className="faq-answer">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQ;