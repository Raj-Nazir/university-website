// import React, { useRef } from "react";
// import "./Programs.css";

// const Programs = () => {
//   const scrollContainerRef = useRef(null);

//   const programs = [
//     {
//       title: "Computer Science",
//       degree: "Bachelor of Science",
//       duration: "4 Years",
//       image:
//         "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600",
//       description: "Master algorithms, AI, and software development",
//     },
//     {
//       title: "Business Administration",
//       degree: "Master of Business",
//       duration: "2 Years",
//       image:
//         "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600",
//       description: "Leadership, strategy, and entrepreneurship",
//     },
//     {
//       title: "Mechanical Engineering",
//       degree: "Bachelor of Engineering",
//       duration: "4 Years",
//       image:
//         "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600",
//       description: "Innovation in mechanics and design",
//     },
//     {
//       title: "Medicine",
//       degree: "Doctor of Medicine",
//       duration: "6 Years",
//       image:
//         "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600",
//       description: "Comprehensive medical education and training",
//     },
//     {
//       title: "Architecture",
//       degree: "Bachelor of Architecture",
//       duration: "5 Years",
//       image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600",
//       description: "Design sustainable and innovative structures",
//     },
//     {
//       title: "Data Science",
//       degree: "Master of Science",
//       duration: "2 Years",
//       image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600",
//       description: "Big data, analytics, and machine learning",
//     },
//   ];

//   const scroll = (direction) => {
//     const container = scrollContainerRef.current;
//     if (container) {
//       const scrollAmount = 400;
//       container.scrollBy({
//         left: direction === "left" ? -scrollAmount : scrollAmount,
//         behavior: "smooth",
//       });
//     }
//   };

//   return (
//     <section id="programs" className="programs section">
//       <div className="container">
//         <h2 className="section-title">Our Programs</h2>
//         <p className="section-subtitle">
//           Explore our diverse range of undergraduate and graduate programs
//           designed to prepare you for success
//         </p>

//         <div className="programs-slider-wrapper">
//           <button
//             className="slider-arrow slider-arrow-left"
//             onClick={() => scroll("left")}
//             aria-label="Scroll left"
//           >
//             ‹
//           </button>

//           <div className="programs-slider" ref={scrollContainerRef}>
//             {programs.map((program, index) => (
//               <div key={index} className="program-card">
//                 <div className="program-image">
//                   <img src={program.image} alt={program.title} />
//                   <div className="program-overlay">
//                     <p className="program-description">{program.description}</p>
//                     <a href="#apply" className="btn btn-primary">
//                       Learn More
//                     </a>
//                   </div>
//                 </div>
//                 <div className="program-content">
//                   <span className="program-duration">{program.duration}</span>
//                   <h3 className="program-title">{program.title}</h3>
//                   <p className="program-degree">{program.degree}</p>
//                 </div>
//               </div>
//             ))}
//           </div>

//           <button
//             className="slider-arrow slider-arrow-right"
//             onClick={() => scroll("right")}
//             aria-label="Scroll right"
//           >
//             ›
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Programs;

/*
 *
 * /////////////////////////////////////////////
 *
 *
 * //////////////////////////////////////////////
 *
 *
 *
 * ////////////////////////////////////////////
 */

import React, { useRef } from "react";
import "./Programs.css";

const Programs = () => {
  const scrollContainerRef = useRef(null);

  const programs = [
    {
      title: "Computer Science",
      degree: "Bachelor of Science",
      duration: "4 Years",
      image:
        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600",
      description: "Master algorithms, AI, and software development",
    },
    {
      title: "Business Administration",
      degree: "Master of Business",
      duration: "2 Years",
      image:
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600",
      description: "Leadership, strategy, and entrepreneurship",
    },
    {
      title: "Mechanical Engineering",
      degree: "Bachelor of Engineering",
      duration: "4 Years",
      image:
        "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600",
      description: "Innovation in mechanics and design",
    },
    {
      title: "Medicine",
      degree: "Doctor of Medicine",
      duration: "6 Years",
      image:
        "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600",
      description: "Comprehensive medical education and training",
    },
    {
      title: "Architecture",
      degree: "Bachelor of Architecture",
      duration: "5 Years",
      image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600",
      description: "Design sustainable and innovative structures",
    },
    {
      title: "Data Science",
      degree: "Master of Science",
      duration: "2 Years",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600",
      description: "Big data, analytics, and machine learning",
    },
  ];

  const scroll = (direction) => {
    const container = scrollContainerRef.current;
    if (container) {
      // Smart scroll calculation based on card width
      const card = container.querySelector(".program-card");
      if (card) {
        const cardWidth = card.offsetWidth;
        const gap = parseInt(window.getComputedStyle(container).gap, 10) || 16;
        const scrollAmount = cardWidth + gap;

        container.scrollBy({
          left: direction === "left" ? -scrollAmount : scrollAmount,
          behavior: "smooth",
        });
      } else {
        // Fallback
        container.scrollBy({
          left: direction === "left" ? -300 : 300,
          behavior: "smooth",
        });
      }
    }
  };

  return (
    <section id="programs" className="programs section">
      <div className="container">
        <h2 className="section-title">Our Programs</h2>
        <p className="section-subtitle">
          Explore our diverse range of undergraduate and graduate programs
          designed to prepare you for success
        </p>

        <div className="programs-slider-wrapper">
          <button
            className="slider-arrow slider-arrow-left"
            onClick={() => scroll("left")}
            aria-label="Scroll left"
          >
            ‹
          </button>

          <div className="programs-slider" ref={scrollContainerRef}>
            {programs.map((program, index) => (
              <div key={index} className="program-card">
                <div className="program-image">
                  <img src={program.image} alt={program.title} loading="lazy" />
                  <div className="program-overlay">
                    <p className="program-description">{program.description}</p>
                    <a href="#apply" className="btn btn-primary">
                      Learn More
                    </a>
                  </div>
                </div>
                <div className="program-content">
                  <span className="program-duration">{program.duration}</span>
                  <h3 className="program-title">{program.title}</h3>
                  <p className="program-degree">{program.degree}</p>
                </div>
              </div>
            ))}
          </div>

          <button
            className="slider-arrow slider-arrow-right"
            onClick={() => scroll("right")}
            aria-label="Scroll right"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
};

export default Programs;
