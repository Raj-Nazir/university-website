import React from "react";
import "./Events.css";

const Events = () => {
  const events = [
    {
      date: "NOV 15",
      title: "Open House 2025",
      time: "10:00 AM - 4:00 PM",
      location: "Main Campus",
      category: "Admissions",
    },
    {
      date: "NOV 22",
      title: "Tech Innovation Summit",
      time: "9:00 AM - 6:00 PM",
      location: "Engineering Hall",
      category: "Conference",
    },
    {
      date: "DEC 01",
      title: "Annual Research Symposium",
      time: "2:00 PM - 8:00 PM",
      location: "Science Center",
      category: "Research",
    },
    {
      date: "DEC 10",
      title: "Career Fair 2025",
      time: "11:00 AM - 5:00 PM",
      location: "Student Union",
      category: "Career",
    },
  ];

  return (
    <section id="events" className="events section">
      <div className="container">
        <h2 className="section-title">Upcoming Events</h2>
        <p className="section-subtitle">
          Join us for exciting events, workshops, and networking opportunities
        </p>

        <div className="events-grid">
          {events.map((event, index) => (
            <div key={index} className="event-card">
              <div className="event-date">
                <span>{event.date}</span>
              </div>
              <div className="event-content">
                <span className="event-category">{event.category}</span>
                <h3 className="event-title">{event.title}</h3>
                <div className="event-details">
                  <p className="event-time">🕐 {event.time}</p>
                  <p className="event-location">📍 {event.location}</p>
                </div>
                <a href="#register" className="event-link">
                  Register Now →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;
