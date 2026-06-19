import React, { useEffect, useState } from "react";
import "./Hero.css";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  GraduationCap,
  Users,
  Zap,
} from "lucide-react";

const slides = [
  {
    icon: <Zap size={50} />,
    title: "Energize Communication by",
    percent: "50%",
  },
  {
    icon: <Users size={50} />,
    title: "Boost Admission by",
    percent: "30%",
  },
  {
    icon: <GraduationCap size={50} />,
    title: "Improve Efficiency by",
    percent: "30%",
  },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrent((current + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent(
      (current - 1 + slides.length) % slides.length
    );
  };

  return (
    <section className="hero">

      <div className="hero-left">

        <div className="hero-content">

          <h1>
            India’s First AI Powered
            <br />
            School Management
            <br />
            System
          </h1>

          <h3>that your school needs!</h3>

          <div className="enquiry-box">
            <input
              type="text"
              placeholder="Fill enquiry by typing your name?"
            />

            <button>
              <ArrowRight size={28} />
            </button>
          </div>

          <div className="slider-area">

            <button
              className="slider-btn"
              onClick={prevSlide}
            >
              <ChevronLeft />
            </button>

            <div className="slide-content">
              <div className="slide-icon">
                {slides[current].icon}
              </div>

              <div>
                <p>{slides[current].title}</p>

                <h2>{slides[current].percent}</h2>
              </div>
            </div>

            <button
              className="slider-btn"
              onClick={nextSlide}
            >
              <ChevronRight />
            </button>

          </div>

        </div>

      </div>

      <div className="hero-right">
        <img
          src="/student1.jpg"
          alt="Students"
        />
      </div>

    </section>
  );
};

export default Hero;