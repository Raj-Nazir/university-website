// import React from "react";
// import "./Hero.css";

// const Hero = () => {
//   return (
//     <section id="home" className="hero">
//       <div className="hero-overlay"></div>
//       <div className="hero-content">
//         <div className="container">
//           <div className="hero-text">
//             <span className="hero-badge">Est. 1950</span>
//             <h1 className="hero-title">
//               Shape Your Future at
//               <span className="highlight"> Excellence University</span>
//             </h1>
//             <p className="hero-description">
//               Discover world-class education, cutting-edge research, and a
//               vibrant campus community. Join thousands of students pursuing
//               their dreams and making a global impact.
//             </p>
//             <div className="hero-buttons">
//               <a href="#programs" className="btn btn-primary">
//                 Explore Programs
//               </a>
//               <a href="#about" className="btn btn-secondary">
//                 Learn More
//               </a>
//             </div>
//           </div>
//         </div>
//       </div>
//       <div className="hero-scroll">
//         <span>Scroll</span>
//         <div className="scroll-line"></div>
//       </div>
//     </section>
//   );
// };

// export default Hero;

import React, { useEffect, useRef } from "react";
import "./Hero.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const heroRef = useRef(null);
  const badgeRef = useRef(null);
  const titleRef = useRef(null);
  const descRef = useRef(null);
  const buttonsRef = useRef(null);
  const scrollRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 3D Entrance Timeline
      const tl = gsap.timeline({ defaults: { ease: "power3.inOut" } });

      tl.from(heroRef.current, {
        perspective: 1000,
        rotateX: -15,
        scale: 0.9,
        opacity: 0,
        duration: 1.5,
      })
        .from(
          badgeRef.current,
          {
            rotateY: 180,
            z: -200,
            opacity: 0,
            duration: 1,
            ease: "back.out(2)",
          },
          0.5
        )
        .from(
          titleRef.current,
          {
            z: -300,
            rotateX: 90,
            opacity: 0,
            transformOrigin: "center center",
            duration: 1.2,
          },
          0.7
        )
        .from(
          descRef.current,
          {
            z: -200,
            y: 100,
            opacity: 0,
            duration: 1,
          },
          1
        )
        .from(
          buttonsRef.current.children,
          {
            z: -150,
            rotateY: -90,
            opacity: 0,
            stagger: {
              amount: 0.4,
              ease: "power2.inOut",
            },
            duration: 0.8,
          },
          1.2
        )
        .from(
          scrollRef.current,
          {
            scale: 0,
            rotation: 720,
            opacity: 0,
            duration: 1,
            ease: "elastic.out(1, 0.4)",
          },
          1.5
        );

      // Liquid scroll effect
      gsap.to(contentRef.current, {
        y: -200,
        rotateX: -20,
        z: -100,
        opacity: 0.3,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 2.5,
        },
      });

      // Badge counter-rotation
      gsap.to(badgeRef.current, {
        rotation: 360,
        scale: 0.5,
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      // Buttons wave effect on scroll
      gsap.to(buttonsRef.current.children, {
        y: (i) => -50 * (i + 1),
        stagger: 0.1,
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 2,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="home" className="hero" ref={heroRef}>
      <div className="hero-overlay"></div>
      <div className="hero-content" ref={contentRef}>
        <div className="container">
          <div className="hero-text">
            <span className="hero-badge" ref={badgeRef}>
              Est. 1950
            </span>
            <h1 className="hero-title" ref={titleRef}>
              Shape Your Future at
              <span className="highlight"> Excellence University</span>
            </h1>
            <p className="hero-description" ref={descRef}>
              Discover world-class education, cutting-edge research, and a
              vibrant campus community. Join thousands of students pursuing
              their dreams and making a global impact.
            </p>
            <div className="hero-buttons" ref={buttonsRef}>
              <a href="#programs" className="btn btn-primary">
                Explore Programs
              </a>
              <a href="#about" className="btn btn-secondary">
                Learn More
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-scroll" ref={scrollRef}>
        <span>Scroll</span>
        <div className="scroll-line"></div>
      </div>
    </section>
  );
};

export default Hero;
