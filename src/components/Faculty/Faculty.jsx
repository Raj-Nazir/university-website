import React from "react";
import "./Faculty.css";

const Faculty = () => {
  const faculty = [
    {
      name: "Dr. Sarah Johnson",
      position: "Professor of Computer Science",
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400",
      expertise: "Artificial Intelligence, Machine Learning",
    },
    {
      name: "Dr. Michael Chen",
      position: "Dean of Engineering",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
      expertise: "Robotics, Automation Systems",
    },
    {
      name: "Dr. Emily Rodriguez",
      position: "Professor of Business",
      image:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400",
      expertise: "Strategic Management, Entrepreneurship",
    },
    {
      name: "Dr. James Williams",
      position: "Head of Research",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400",
      expertise: "Biotechnology, Genetic Engineering",
    },
  ];

  return (
    <section id="faculty" className="faculty section">
      <div className="container">
        <h2 className="section-title">Meet Our Faculty</h2>
        <p className="section-subtitle">
          Learn from distinguished scholars and industry leaders committed to
          your success
        </p>

        <div className="faculty-grid">
          {faculty.map((member, index) => (
            <div key={index} className="faculty-card">
              <div className="faculty-image">
                <img src={member.image} alt={member.name} />
                <div className="faculty-social">
                  <a href="#linkedin" aria-label="LinkedIn">
                    in
                  </a>
                  <a href="#email" aria-label="Email">
                    @
                  </a>
                </div>
              </div>
              <div className="faculty-info">
                <h3 className="faculty-name">{member.name}</h3>
                <p className="faculty-position">{member.position}</p>
                <p className="faculty-expertise">{member.expertise}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faculty;
