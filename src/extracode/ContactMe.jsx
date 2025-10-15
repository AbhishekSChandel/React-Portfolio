import React, { useEffect, useRef } from "react";
import { FaWhatsapp, FaLinkedin } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import { MdLocationOn, MdPhone, MdEmail, MdCake, MdLanguage, MdWork, MdSchool } from "react-icons/md";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

// Fix default marker icon issue with Leaflet in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

// Set your exact coordinates here (KR Puram, Bengaluru)
const MY_LOCATION = [13.0096, 77.7019];

function LocationMap() {
  return (
    <div className="w-full h-64 rounded-xl overflow-hidden shadow-lg mt-12">
      <MapContainer
        center={MY_LOCATION}
        zoom={15}
        scrollWheelZoom={false}
        style={{ width: "100%", height: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={MY_LOCATION}>
          <Popup>
            This is my location (K.R Puram, Bengaluru)
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}

export function ContactSection() {
  // Refs for highlight/blink
  const personalInfoRef = useRef(null);
  const contactInfoRef = useRef(null);

  useEffect(() => {
    const hash = window.location.hash;
    if (hash === '#about') {
      highlightSection(personalInfoRef.current);
    } else if (hash === '#contact') {
      highlightSection(contactInfoRef.current);
    }
  }, []);

  const highlightSection = (element) => {
    if (element) {
      element.classList.add('highlight-section');
      setTimeout(() => {
        element.classList.remove('highlight-section');
      }, 2000);
    }
  };

  return (
    <section id="about" className="bg-gradient-to-br from-[#2579cc] to-[#f1f5f9] w-full font-sans py-16">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Let's Connect
          </h2>
          <p className="text-sm text-gray-500">
            I'm always open to new opportunities, collaborations, or just a friendly chat.<br />
            Choose your preferred way to reach out!
          </p>
        </div>
        {/* Main Content - Personal Info (Left) + Contact Links (Right) */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* Personal Info Section (Left - 60%) */}
          <div className="lg:w-3/5 w-full">
            <div ref={personalInfoRef} className="bg-white rounded-3xl shadow-xl p-10 h-full">
              {/* Profile Picture and Name */}
              <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-8">
                <div className="relative">
                  <img
                    src="https://i.pinimg.com/originals/f4/f6/51/f4f6516990396441a82589da3e80a553.jpg"
                    alt="Abhishek Chandel"
                    className="w-32 h-32 md:w-40 md:h-40 object-cover rounded-full border-4 border-yellow-400 shadow-lg"
                    style={{ objectPosition: "top" }}
                  />
                  <div className="absolute -bottom-2 -right-2 bg-green-500 w-8 h-8 rounded-full border-4 border-white"></div>
                </div>
                <div className="text-center md:text-left">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Abhishek Singh Chandel</h3>
                  <p className="text-sm text-gray-600 mb-1">Full Stack Developer</p>
                  <p className="text-xs text-gray-500">Based in Bengaluru, India</p>
                  <div className="flex flex-wrap gap-2 mt-3 justify-center md:justify-start">
                    <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-medium">React</span>
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium">Node.js</span>
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">JavaScript</span>
                  </div>
                </div>
              </div>
              {/* Personal Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="space-y-4">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <MdLocationOn className="text-yellow-500" />
                    Personal Details
                  </h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-gray-700">
                      <MdCake className="text-yellow-500 w-5 h-5" />
                      <span className="text-xs">July 26, 2002</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-700">
                      <MdLocationOn className="text-yellow-500 w-5 h-5" />
                      <span className="text-xs">14th cross-Vinayaka Layout, KR Puram, Bengaluru</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-700">
                      <MdLanguage className="text-yellow-500 w-5 h-5" />
                      <span className="text-xs">nav.abhichandel.online</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <MdWork className="text-yellow-500" />
                    Current Role
                  </h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-gray-700">
                      <MdWork className="text-yellow-500 w-5 h-5" />
                      <div>
                        <p className="text-xs font-medium">Associate Software Developer</p>
                        <p className="text-xs text-gray-500">ByteXL • Mar 2024 - Present</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-gray-700">
                      <MdSchool className="text-yellow-500 w-5 h-5" />
                      <div>
                        <p className="text-xs font-medium">B.E - Electronics & Communication</p>
                        <p className="text-xs text-gray-500">VTU • 2019 - 2023</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Contact Information */}
              <div ref={contactInfoRef} className="border-t pt-6">
                <h4 className="text-sm font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <MdEmail className="text-yellow-500" />
                  Contact Information
                </h4>
                {/* Simple Contact Info Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mt-4">
                  <div className="flex flex-col items-center text-center">
                    <MdLocationOn className="text-yellow-500 w-8 h-8 mb-2" />
                    <h4 className="font-bold text-sm mb-1">Address</h4>
                    <p className="text-gray-600 text-xs">K.R Puram | Bengaluru-560049</p>
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <MdPhone className="text-yellow-500 w-8 h-8 mb-2" />
                    <h4 className="font-bold text-sm mb-1">Phone</h4>
                    <p className="text-gray-600 text-xs">+91-8088940337</p>
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <MdEmail className="text-yellow-500 w-8 h-8 mb-2" />
                    <h4 className="font-bold text-sm mb-1">Email</h4>
                    <p className="text-gray-600 text-xs">nav.abhishekchandel@gmail.com</p>
                  </div>
                </div>
                {/* Download Resume Button */}
                <div className="mt-6 pt-6 border-t">
                  <a
                    href="/resume.pdf"
                    className="inline-flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-xl shadow-lg hover:bg-gray-800 transition-colors font-medium"
                    download
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Download Resume
                  </a>
                </div>
              </div>
            </div>
          </div>
          {/* Contact Links Section (Right - 40%) */}
          <div id="contact-links" className="lg:w-2/5 w-full">
            <div className="bg-white rounded-3xl shadow-xl p-10 h-full">
              <h3 className="text-xl font-bold text-gray-900 mb-8 text-center">Get In Touch</h3>
              <div className="space-y-6">
                {/* WhatsApp */}
                <a
                  href="https://wa.me/918088940337"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-white rounded-3xl shadow-xl p-10 flex flex-row items-center gap-6 transition-transform duration-200 hover:scale-105 hover:shadow-2xl border border-transparent hover:border-green-200"
                  aria-label="Contact via WhatsApp"
                >
                  <FaWhatsapp className="w-16 h-16 text-green-500 group-hover:text-green-600 transition-colors" />
                  <div>
                    <span className="font-bold text-2xl text-gray-800">WhatsApp</span>
                    <div className="text-sm text-gray-500 mt-1">+91-8088940337</div>
                    <div className="text-xs text-gray-400">Click to chat instantly</div>
                  </div>
                </a>
                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/abhischandel/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-white rounded-3xl shadow-xl p-10 flex flex-row items-center gap-6 transition-transform duration-200 hover:scale-105 hover:shadow-2xl border border-transparent hover:border-blue-200"
                  aria-label="Contact via LinkedIn"
                >
                  <FaLinkedin className="w-16 h-16 text-blue-600 group-hover:text-blue-700 transition-colors" />
                  <div>
                    <span className="font-bold text-2xl text-gray-800">LinkedIn</span>
                    <div className="text-sm text-gray-500 mt-1">/abhishekchandel</div>
                    <div className="text-xs text-gray-400">Connect professionally</div>
                  </div>
                </a>
                {/* Gmail */}
                <a
                  href="mailto:nav.abhishekchandel@gmail.com"
                  className="group bg-white rounded-3xl shadow-xl p-10 flex flex-row items-center gap-6 transition-transform duration-200 hover:scale-105 hover:shadow-2xl border border-transparent hover:border-red-200"
                  aria-label="Contact via Gmail"
                >
                  <SiGmail className="w-16 h-16 text-red-500 group-hover:text-red-600 transition-colors" />
                  <div>
                    <span className="font-bold text-2xl text-gray-800">Gmail</span>
                    <div className="text-sm text-gray-500 mt-1">nav.abhishekchandel@gmail.com</div>
                    <div className="text-xs text-gray-400">Send me an email</div>
                  </div>
                </a>
              </div>
              <p className="mt-8 text-gray-500 text-center text-xs">
                I'll get back to you as soon as possible. Thanks for reaching out!
              </p>
            </div>
          </div>
        </div>
        {/* Map Section */}
        <LocationMap />
      </div>
      
      {/* Highlight animation style */}
      <style>{`
        .highlight-section {
          box-shadow: 0 0 0 4px #fde047, 0 0 16px 8px #fde04780;
          animation: blink-highlight 0.7s 3;
        }
        @keyframes blink-highlight {
          0%, 100% { box-shadow: 0 0 0 4px #fde047, 0 0 16px 8px #fde04780; }
          50% { box-shadow: 0 0 0 8px #fde047, 0 0 32px 16px #fde047cc; }
        }
      `}</style>
    </section>
  );
}

export default ContactSection;