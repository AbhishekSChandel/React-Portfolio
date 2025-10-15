import React, { useEffect, useRef } from "react";
import { MdLocationOn, MdPhone, MdEmail, MdCake, MdLanguage, MdWork, MdSchool } from "react-icons/md";

export function AboutMe() {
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
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Abhishek Singh Chandel</h3>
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
        {/*
        Contact Information
        */}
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
  );
}

export default AboutMe; 