import React from "react";
import "./About.css";

import img1 from "../../assets/university.jpg";

const About = () => {
  const features = [
    {
      icon: "🎓",
      title: "Academic Excellence",
      description:
        "Top-ranked programs with distinguished faculty and innovative curriculum",
    },
    {
      icon: "🔬",
      title: "Research Innovation",
      description:
        "State-of-the-art facilities and groundbreaking research opportunities",
    },
    {
      icon: "🌍",
      title: "Global Community",
      description: "Diverse student body from over 100 countries worldwide",
    },
    {
      icon: "💼",
      title: "Career Success",
      description: "95% employment rate within 6 months of graduation",
    },
  ];

  return (
    <section id="about" className="about section">
      <div className="container">
        <div className="about-content">
          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=600"
              alt="University Campus"
              loading="lazy"
            />

            <div className="about-image-overlay">
              <div className="about-stat">
                <h3>75+</h3>
                <p>Years of Excellence</p>
              </div>
            </div>
          </div>

          <div className="about-text">
            <h2 className="section-title">About Our University</h2>
            <p className="about-description">
              Founded in 1950, Excellence University has been at the forefront
              of higher education, dedicated to nurturing minds, fostering
              innovation, and building leaders who shape the future.
            </p>
            <p className="about-description">
              Our commitment to academic excellence, research innovation, and
              community engagement has earned us recognition as one of the
              leading universities globally.
            </p>

            <div className="about-features">
              {features.map((feature, index) => (
                <div key={index} className="feature-card">
                  <div className="feature-icon">{feature.icon}</div>
                  <div className="feature-content">
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

/*

//////////////////////////////////////////

//////////////////////////////////////////
*/
