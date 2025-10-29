import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Stats from "./components/Stats/Stats";
import Programs from "./components/Programs/Programs";
import Faculty from "./components/Faculty/Faculty";
import Events from "./components/Events/Events";
import Testimonials from "./components/Testimonials/Testimonials";
import Footer from "./components/Footer/Footer";
import "./App.css";
import CampusLife from "./components/CampusLife/CampusLife";
import Admissions from "./components/Admissions/Admissions";
import ApplicationForm from "./components/ApplicationForm/ApplicationForm";

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <About />
      <Stats />
      <Programs />
      <Faculty />
      <CampusLife />
      <Admissions />
      <Events />
      <Testimonials />
      <ApplicationForm />
      <Footer />
    </div>
  );
}

export default App;
