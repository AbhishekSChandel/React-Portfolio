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
import { BsFillPersonVcardFill } from "react-icons/bs";
import { IoRocketSharp } from "react-icons/io5";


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
    <div className="w-full h-48 overflow-hidden shadow-lg rounded-xl mt-9">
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
    <section id="connect" className="bg-gradient-to-br from-yellow-100 to-[#f9f9f1] w-full font-sans py-3">
      {/* Header */}
      <div className="px-4 mx-auto max-w-7xl">
        <div className="mb-6 text-center">
          <h2 className="mb-3 text-2xl font-bold tracking-tight text-gray-900 md:text-3xl">
            Let's <span className="text-yellow-400">Connect !</span> 
          </h2>
          <p className="text-sm text-gray-500">
            I'm always open to new opportunities, collaborations, or just a friendly chat.<br />
            Please feel free to reach out Anytime !
          </p>
        </div>
        {/* Main Content - Personal Info (Left) + Contact Links (Right) */}
        <div className="flex flex-col lg:flex-row gap-9 lg:gap-12">
          {/* Personal Info Section (Left - 60%) */}
          <div className="w-full lg:w-3/5">
            <div ref={personalInfoRef} className="h-full p-5 bg-white shadow-xl rounded-3xl">
              {/* Profile Picture and Name */}
              <div className="flex flex-col items-center gap-3 mb-6 md:flex-row md:items-start">
                <div className="relative">
                  <img
                    src="Assets/Profilepic3.jpg"
                    alt="Abhishek Chandel"
                    className="object-cover w-24 h-24 border-yellow-400 rounded-full shadow-lg md:w-30 md:h-30 border-3"
                    style={{ objectPosition: "top" }}
                  />
                  <div className="absolute w-6 h-6 bg-green-500 border-2 border-white rounded-full -bottom-1 -right-0"></div>
                </div>
                <div className="text-center md:text-left">
                  <h3 className="mb-1 text-xl font-bold text-gray-900">Abhishek Singh Chandel</h3>
                  <p className="mb-1 text-sm text-gray-600">Full Stack Developer</p>
                  <p className="text-xs text-gray-500">Based in Bengaluru, India</p>
                  <div className="flex flex-wrap gap-1.5 mt-2 justify-center md:justify-start">
                    <span className="bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded-full text-xs font-medium">React Js</span>
                    <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full text-xs font-medium">Node Js</span>
                    <span className="bg-green-100 text-green-800 px-2 py-0.5 rounded-full text-xs font-medium">React Native</span>
                    <span className="bg-red-200 text-red-800 px-2 py-0.5 rounded-full text-xs font-medium">AI Agents</span>
                  </div>
                </div>
              </div>
              {/* Personal Information */}
              <div className="grid grid-cols-1 gap-4 mb-6 md:grid-cols-2">
                <div className="space-y-3">
                  <h4 className="flex items-center gap-2 mb-3 text-base font-semibold text-gray-900">
                    < BsFillPersonVcardFill className="w-5 h-5 text-yellow-400" />
                    Personal Details
                  </h4>
                  <div className="space-y-1.5 mb-1">
                    <div className="flex items-center gap-2 text-gray-700">
                      <MdCake className="w-4 h-4 text-yellow-400" />
                      <span className="text-xs">July 26, 2002</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <MdLocationOn className="w-4 h-4 text-yellow-400" />
                      <span className="text-xs">14th cross-Vinayaka Layout, KR Puram, Bengaluru</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <MdLanguage className="w-4 h-4 text-yellow-400" />
                      <span className="text-xs">abhichandel.online</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <h4 className="flex items-center gap-2 mb-2 text-base font-semibold text-gray-900">
                    < IoRocketSharp className="w-5 h-5 text-yellow-400 "  />
                    Journey So Far 
                  </h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-gray-700">
                      <MdWork className="w-4 h-4 text-yellow-400" />
                      <div>
                        <p className="text-xs font-medium">Associate Software Developer</p>
                        <p className="text-xs text-gray-500">ByteXL • Mar 2024 - Present</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <MdSchool className="w-4 h-4 text-yellow-400" />
                      <div>
                        <p className="text-xs font-medium">B.E - Electronics & Communication</p>
                        <p className="text-xs text-gray-500">VTU • 2019 - 2023</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>


              {/* Contact Information */}
              <div ref={contactInfoRef} className="pt-4 border-t">
                <h4 className="flex items-center gap-2 mb-3 text-sm font-semibold text-gray-900">
                  <MdEmail className="w-4 h-4 text-yellow-400" />
                  Contact Information
                </h4>
                {/* Simple Contact Info Cards */}
                <div className="flex flex-col gap-3 pb-4 mt-4 md:grid md:grid-cols-3">
                  <div className="flex flex-col items-center text-center">
                    <MdLocationOn className="w-5 h-5 mb-1 text-yellow-400 md:w-6 md:h-6" />
                    <h4 className="mb-1 text-sm font-bold">Address</h4>
                    <p className="text-xs text-gray-600">K.R Puram | Bengaluru-560049</p>
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <MdPhone className="w-5 h-5 mb-1 text-yellow-400 md:w-6 md:h-6" />
                    <h4 className="mb-1 text-sm font-bold">Phone</h4>
                    <p className="text-xs text-gray-600">+91-8088940337</p>
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <SiGmail className="w-5 h-5 mb-1 text-yellow-400 md:w-6 md:h-6" />
                    <h4 className="mb-1 text-sm font-bold">Email</h4>
                    <p className="text-xs text-gray-600 break-all">nav.abhishekchandel@gmail.com</p>
                  </div>
                </div>



                {/* Download Resume Button */}
                <div className="flex justify-center pt-4 mt-4 border-t ">
                  <a
                    href="https://drive.google.com/file/d/1okSCXA7KXCKTvrvX7wM4N0_JqgkzeEtb/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white transition-colors bg-yellow-400 shadow-lg rounded-xl hover:bg-yellow-500"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Download Resume
                  </a>
                </div>
              </div>
            </div>
          </div>
          {/* Contact Links Section (Right - 40%) */}
          <div id="contact-links" className="w-full lg:w-2/5">
            <div className="h-full bg-white shadow-xl rounded-3xl p-7">
              <h3 className="mb-6 text-lg font-bold text-center text-gray-900">Get In Touch</h3>
              <div className="space-y-4">
                {/* WhatsApp */}
                <a
                  href="https://wa.me/918088940337"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-row items-center gap-4 transition-transform duration-200 bg-white border border-transparent shadow-xl group rounded-3xl p-7 hover:scale-105 hover:shadow-2xl hover:border-green-500"
                  aria-label="Contact via WhatsApp"
                >
                  <FaWhatsapp className="w-12 h-12 text-green-500 transition-colors group-hover:text-green-600" />
                  <div>
                    <span className="text-lg font-bold text-gray-800">WhatsApp</span>
                    <div className="mt-1 text-sm text-gray-500">+91-8088940337</div>
                    <div className="text-sm font-bold text-gray-400">Click to chat instantly</div>
                  </div>
                </a>
                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/abhischandel/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-row items-center gap-4 transition-transform duration-200 bg-white border border-transparent shadow-xl group rounded-3xl p-7 hover:scale-105 hover:shadow-2xl hover:border-blue-500"
                  aria-label="Contact via LinkedIn"
                >
                  <FaLinkedin className="w-12 h-12 text-blue-600 transition-colors group-hover:text-blue-700" />
                  <div>
                    <span className="text-lg font-bold text-gray-800">LinkedIn</span>
                    <div className="mt-1 text-sm text-gray-500">/abhishekchandel</div>
                    <div className="text-sm font-bold text-gray-400">Connect professionally</div>
                  </div>
                </a>


                {/* Gmail */}
                {/* <a
                  href="mailto:nav.abhishekchandel@gmail.com"
                  className="flex flex-row items-center gap-6 p-10 transition-transform duration-200 bg-white border border-transparent shadow-xl group rounded-3xl hover:scale-105 hover:shadow-2xl hover:border-red-200"
                  aria-label="Contact via Gmail"
                >
                  <SiGmail className="w-16 h-16 text-red-500 transition-colors group-hover:text-red-600" />
                  <div>
                    <span className="text-2xl font-bold text-gray-800">Gmail</span>
                    <div className="mt-1 text-base text-gray-500">nav.abhishekchandel@gmail.com</div>
                    <div className="text-xs text-gray-400">Send me an email</div>
                  </div>
                </a> */}

                <a
                  href="mailto:nav.abhishekchandel@gmail.com"
                  className="flex items-start gap-4 transition-transform duration-200 bg-white border border-transparent shadow-xl group rounded-3xl p-7 hover:scale-105 hover:shadow-2xl hover:border-red-500"
                  aria-label="Contact via Gmail"
                >
                  {/* Gmail Icon */}
                  <SiGmail className="flex-shrink-0 w-12 h-12 text-red-600 transition-colors group-hover:text-red-700" />

                  {/* Text Content */}
                  <div className="flex flex-col min-w-0">
                    <span className="text-lg font-bold text-gray-800">Gmail</span>
                    <div className="mt-1 text-sm text-gray-500 break-words whitespace-normal">
                      nav.abhishekchandel@gmail.com
                    </div>
                    <div className="text-sm font-bold text-gray-400">Send me an email</div>
                  </div>
                </a>

              </div>
              <p className="mt-6 text-xs text-center text-gray-500">
                I'll be glad connecting with you. Thanks for reaching out!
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