import React from "react";
import "./Stats.css";

const Stats = () => {
  const stats = [
    { number: "50K+", label: "Students Enrolled" },
    { number: "200+", label: "Degree Programs" },
    { number: "95%", label: "Employment Rate" },
    { number: "100+", label: "Countries Represented" },
  ];

  return (
    <section className="stats">
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <h3 className="stat-number">{stat.number}</h3>
              <p className="stat-label">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;

/**
 *
 * /////////////////////////////////////////////////
 *
 */

// import React, { useEffect, useRef } from "react";
// import "./Stats.css";
// import { gsap } from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// gsap.registerPlugin(ScrollTrigger);

// const Stats = () => {
//   const sectionRef = useRef(null);
//   const cardRefs = useRef([]);

//   const stats = [
//     { number: "50K+", label: "Students Enrolled" },
//     { number: "200+", label: "Degree Programs" },
//     { number: "95%", label: "Employment Rate" },
//     { number: "100+", label: "Countries Represented" },
//   ];

//   useEffect(() => {
//     const ctx = gsap.context(() => {
//       // Initial wave entrance
//       gsap.from(cardRefs.current, {
//         opacity: 0,
//         y: 100,
//         x: (index) => (index % 2 === 0 ? -50 : 50),
//         rotation: (index) => (index % 2 === 0 ? -15 : 15),
//         duration: 1.2,
//         stagger: {
//           amount: 0.8,
//           ease: "sine.inOut",
//           from: "start",
//         },
//         ease: "power3.out",
//         scrollTrigger: {
//           trigger: sectionRef.current,
//           start: "top 75%",
//           toggleActions: "play none none reverse",
//         },
//       });

//       // Parallax effect - each card moves at different speed
//       cardRefs.current.forEach((card, index) => {
//         const speed = 1 + index * 0.3;

//         gsap.to(card, {
//           y: -50 * speed,
//           ease: "none",
//           scrollTrigger: {
//             trigger: sectionRef.current,
//             start: "top bottom",
//             end: "bottom top",
//             scrub: speed,
//           },
//         });

//         // Clip-path reveal for numbers
//         const numberEl = card.querySelector(".stat-number");
//         gsap.fromTo(
//           numberEl,
//           {
//             clipPath: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)",
//           },
//           {
//             clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
//             duration: 1,
//             ease: "power2.out",
//             scrollTrigger: {
//               trigger: card,
//               start: "top 75%",
//               toggleActions: "play none none reverse",
//             },
//           }
//         );

//         // Label fade with delay
//         const labelEl = card.querySelector(".stat-label");
//         gsap.from(labelEl, {
//           opacity: 0,
//           y: 20,
//           duration: 0.8,
//           delay: 0.3,
//           ease: "power2.out",
//           scrollTrigger: {
//             trigger: card,
//             start: "top 75%",
//             toggleActions: "play none none reverse",
//           },
//         });
//       });
//     }, sectionRef);

//     return () => ctx.revert();
//   }, []);

//   return (
//     <section className="stats" ref={sectionRef}>
//       <div className="container">
//         <div className="stats-grid">
//           {stats.map((stat, index) => (
//             <div
//               key={index}
//               className="stat-card"
//               ref={(el) => (cardRefs.current[index] = el)}
//             >
//               <h3 className="stat-number">{stat.number}</h3>
//               <p className="stat-label">{stat.label}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Stats;
