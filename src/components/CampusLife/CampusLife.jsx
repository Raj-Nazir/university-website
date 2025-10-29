import React from "react";
import "./CampusLife.css";

const CampusLife = () => {
  const facilities = [
    {
      icon: "🏫",
      title: "Modern Classrooms",
      description: "Smart classrooms with latest technology",
      image:
        "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=600",
    },
    {
      icon: "🏋️",
      title: "Sports Complex",
      description: "Olympic-sized pool and fitness centers",
      image:
        "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600",
    },
    {
      icon: "📚",
      title: "Central Library",
      description: "Over 500,000 books and digital resources",
      image:
        "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=600",
    },
    {
      icon: "🍽️",
      title: "Dining Halls",
      description: "Multiple cafeterias with diverse cuisines",
      image:
        "https://images.unsplash.com/photo-1567521464027-f127ff144326?w=600",
    },
    {
      icon: "🏠",
      title: "Student Housing",
      description: "Comfortable dormitories and apartments",
      image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=600",
    },
    {
      icon: "🎭",
      title: "Arts Center",
      description: "Theater, galleries, and performance spaces",
      image:
        "https://images.unsplash.com/photo-1503095396549-807759245b35?w=600",
    },
  ];

  const clubs = [
    { name: "Robotics Club", members: "150+", icon: "🤖" },
    { name: "Drama Society", members: "200+", icon: "🎭" },
    { name: "Debate Team", members: "80+", icon: "🗣️" },
    { name: "Music Band", members: "120+", icon: "🎵" },
    { name: "Photography Club", members: "180+", icon: "📸" },
    { name: "Sports Teams", members: "300+", icon: "⚽" },
  ];

  return (
    <section id="campus" className="campus-life section">
      <div className="container">
        <h2 className="section-title">Campus Life & Facilities</h2>
        <p className="section-subtitle">
          Experience a vibrant community with world-class facilities and endless
          opportunities
        </p>

        {/* Facilities Grid */}
        <div className="facilities-grid">
          {facilities.map((facility, index) => (
            <div key={index} className="facility-card">
              <div className="facility-image-wrapper">
                <img
                  src={facility.image}
                  alt={facility.title}
                  className="facility-image"
                  loading="lazy"
                />
                <div className="facility-overlay">
                  <span className="facility-icon">{facility.icon}</span>
                </div>
              </div>
              <div className="facility-content">
                <h3 className="facility-title">{facility.title}</h3>
                <p className="facility-description">{facility.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Clubs Section */}
        <div className="clubs-section">
          <h3 className="clubs-heading">Student Organizations</h3>
          <div className="clubs-grid">
            {clubs.map((club, index) => (
              <div key={index} className="club-card">
                <span className="club-icon">{club.icon}</span>
                <div className="club-info">
                  <h4 className="club-name">{club.name}</h4>
                  <p className="club-members">{club.members} Members</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CampusLife;
