import React, { useState } from "react";
import "./Admissions.css";

const Admissions = () => {
  const [activeTab, setActiveTab] = useState("undergraduate");

  const admissionSteps = [
    {
      step: "01",
      title: "Submit Application",
      description: "Complete online application form with required documents",
    },
    {
      step: "02",
      title: "Entrance Test",
      description: "Take standardized tests or university entrance examination",
    },
    {
      step: "03",
      title: "Interview",
      description: "Participate in personal or virtual interview session",
    },
    {
      step: "04",
      title: "Admission Decision",
      description: "Receive admission decision and financial aid package",
    },
  ];

  const requirements = {
    undergraduate: [
      "High school diploma or equivalent",
      "Minimum GPA of 3.0",
      "SAT/ACT scores",
      "Two letters of recommendation",
      "Personal statement essay",
      "Application fee: $75",
    ],
    graduate: [
      "Bachelor's degree from accredited institution",
      "Minimum GPA of 3.5",
      "GRE/GMAT scores",
      "Three letters of recommendation",
      "Statement of purpose",
      "Application fee: $100",
    ],
    international: [
      "Credential evaluation",
      "TOEFL/IELTS scores",
      "Financial statement",
      "Passport copy",
      "Visa documentation",
      "Application fee: $125",
    ],
  };

  return (
    <section id="admissions" className="admissions section">
      <div className="container">
        <h2 className="section-title">Admissions Process</h2>
        <p className="section-subtitle">
          Your journey to excellence starts here. Follow these simple steps to
          join our community
        </p>

        {/* Admission Steps */}
        <div className="admission-steps">
          {admissionSteps.map((item, index) => (
            <div key={index} className="step-card">
              <div className="step-number">{item.step}</div>
              <div className="step-content">
                <h3 className="step-title">{item.title}</h3>
                <p className="step-description">{item.description}</p>
              </div>
              {index < admissionSteps.length - 1 && (
                <div className="step-connector"></div>
              )}
            </div>
          ))}
        </div>

        {/* Requirements Tabs */}
        <div className="requirements-section">
          <h3 className="requirements-heading">Admission Requirements</h3>

          <div className="tabs-container">
            <div className="tabs-buttons">
              <button
                className={`tab-button ${
                  activeTab === "undergraduate" ? "active" : ""
                }`}
                onClick={() => setActiveTab("undergraduate")}
              >
                Undergraduate
              </button>
              <button
                className={`tab-button ${
                  activeTab === "graduate" ? "active" : ""
                }`}
                onClick={() => setActiveTab("graduate")}
              >
                Graduate
              </button>
              <button
                className={`tab-button ${
                  activeTab === "international" ? "active" : ""
                }`}
                onClick={() => setActiveTab("international")}
              >
                International
              </button>
            </div>

            <div className="tabs-content">
              <ul className="requirements-list">
                {requirements[activeTab].map((req, index) => (
                  <li key={index} className="requirement-item">
                    <span className="requirement-icon">✓</span>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="admission-cta">
            <a href="#apply" className="btn btn-primary">
              Start Application
            </a>
            <a href="#info" className="btn btn-secondary">
              Request Information
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Admissions;
