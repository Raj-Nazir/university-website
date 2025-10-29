import React from "react";
import "./Testimonials.css";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Alex Thompson",
      role: "Computer Science Graduate",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200",
      text: "The quality of education and research opportunities at this university transformed my career. The faculty's dedication and the cutting-edge facilities prepared me exceptionally well for the tech industry.",
      company: "Google",
    },
    {
      name: "Maria Garcia",
      role: "MBA Graduate",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200",
      text: "An incredible experience that combined theoretical knowledge with real-world applications. The networking opportunities and entrepreneurship programs helped me launch my own successful startup.",
      company: "Founder, TechStart",
    },
    {
      name: "David Lee",
      role: "Engineering Student",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200",
      text: "The hands-on learning approach and state-of-the-art labs made complex concepts easy to understand. The diverse community and supportive environment made my university experience unforgettable.",
      company: "Tesla",
    },
  ];

  return (
    <section id="testimonials" className="testimonials section">
      <div className="container">
        <h2 className="section-title">Student Success Stories</h2>
        <p className="section-subtitle">
          Hear from our alumni about their transformative experiences
        </p>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="testimonial-quote">"</div>
              <p className="testimonial-text">{testimonial.text}</p>
              <div className="testimonial-author">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="testimonial-image"
                />
                <div className="testimonial-info">
                  <h4 className="testimonial-name">{testimonial.name}</h4>
                  <p className="testimonial-role">{testimonial.role}</p>
                  <p className="testimonial-company">{testimonial.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
