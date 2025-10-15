import React from "react";
import MarqueeTechIcons from "./Components/MarqueeTechIcons";
import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import Projects from "./Components/Projects";
import FeaturedProjects from "./Components/FeaturedProjects";
import { HeroSection } from "./Components/HeroSection";
import { AboutMe } from "./Components/AboutMe";
import ServiceCards from "./Components/ServiceCards";
import ContactSection from "./Components/ContactSection";
import Footer from "./Components/Footer";
import Stats from "./Components/Stats";
import EducationSkills from "./Components/EducationSkills";
import CertificationExperience from "./Components/CertificationExperience";
import Hobbies from "./Components/Hobbies";

function Portfolio() {
  return (
    <div className="font-sans text-gray-800">
      {/* Hero Section11 */}
      <HeroSection />

      {/* About Me Section */}
      <AboutMe />

      {/* Featured Projects Section */}
      <section id="code">
        <FeaturedProjects />
      </section>

      {/* Service Cards Section */}
      <section id="service-cards" className="py-12 bg-gradient-to-br from-gray-900 to-[#111214]">
        <div className="flex flex-col items-center pb-17 ">
          <h2 className="text-2xl font-bold text-white">Project <span className="text-yellow-400">Section !</span></h2>
          <p className="pt-3 text-sm text-white opacity-80">Visit all categories of projects from here ! </p>
        </div>

        <div className="flex flex-wrap justify-center gap-8">
          <ServiceCards />
        </div>
      </section>

      {/* Stats Section */}
      <Stats />

      {/* Tech Stack Icons */}
      <div>
        <MarqueeTechIcons />
      </div>

      {/* Education & Skills Section */}
      <EducationSkills />

      {/* Certification & Experience Section */}
      <CertificationExperience />

    
      {/* Hobbies Section */}
      <Hobbies />

      <div>
        <ContactSection />
      </div>

      {/* Enhanced Footer */}
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="/projects" element={
          <div className="min-h-screen bg-gray-900">
            <Projects />
          </div>
        } />
      </Routes>
    </BrowserRouter>
  );
}
