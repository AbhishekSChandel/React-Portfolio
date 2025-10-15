import React from "react";
import { FaWhatsapp, FaLinkedin, FaGithub, FaTwitter } from "react-icons/fa";
import { MdLocationOn, MdPhone, MdEmail, MdArrowUpward, MdMail } from "react-icons/md";
import { SiGmail } from "react-icons/si";
import { Link } from "react-router-dom";

export function Footer() {
  // Smooth scroll function (same as NavBar)
  function smoothScrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
        inline: "nearest"
      });
    }
  }

  // Handle navigation click
  function handleNavClick(e, sectionId) {
    e.preventDefault();
    smoothScrollToSection(sectionId);
  }

  // Scroll to top function
  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  return (
    <footer className="text-white bg-gray-900">
      {/* Main Footer Content */}
      <div className="px-4 py-12 mx-auto max-w-7xl">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-2 lg:grid-cols-4">
          
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <h3 className="mb-2 text-xl font-bold text-yellow-400">Abhishek Chandel</h3>
              <p className="text-xs leading-relaxed text-gray-300">
                Full Stack Developer passionate about creating innovative web solutions and mobile applications.
              </p>
            </div>
            
            {/* Social Links */}
            <div className="flex mb-6 space-x-4">
              <a
                href="https://wa.me/918088940337"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-white transition-colors duration-200 bg-green-600 rounded-full hover:bg-green-700"
                aria-label="WhatsApp"
              >
                <FaWhatsapp className="w-4 h-4" />
              </a>
              <a
               
                href="https://www.linkedin.com/in/abhischandel/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-white transition-colors duration-200 bg-blue-600 rounded-full hover:bg-blue-700"
                aria-label="LinkedIn"
              >
                <FaLinkedin className="w-4 h-4" />
              </a>
              <a
                 href="https://github.com/AbhishekSChandel"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-white transition-colors duration-200 bg-gray-700 rounded-full hover:bg-gray-600"
                aria-label="GitHub"
              >
                <FaGithub className="w-4 h-4" />
              </a>
              <a
                href="mailto:nav.abhishekchandel@gmail.com"
                className="p-2 text-white transition-colors duration-200 bg-red-600 rounded-full hover:bg-red-700"
                aria-label="Email"
              >
                <MdEmail className="w-4 h-4" />
              </a>
            </div>
          </div>

 {/* Quick Navigation */}
 <div className="pl-10 lg:col-span-1 ">
            <h4 className="mb-4 text-base font-semibold text-yellow-400">Quick Links</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href="#service-cards"
                  onClick={(e) => handleNavClick(e, 'service-cards')}
                  className="text-gray-300 transition-colors duration-200 cursor-pointer hover:text-yellow-400"
                >
                  Projects
                </a>
              </li>
              <li>
                <Link
                  to="/projects"
                  className="text-gray-300 transition-colors duration-200 hover:text-yellow-400"
                >
                  All Projects
                </Link>
              </li>
              <li>
                <a
                  href="#info"
                  onClick={(e) => handleNavClick(e, 'info')}
                  className="text-gray-300 transition-colors duration-200 cursor-pointer hover:text-yellow-400"
                >
                  Experience
                </a>
              </li>
              {/* <li>
                <a
                  href="#about"
                  onClick={(e) => handleNavClick(e, 'about')}
                  className="text-gray-300 transition-colors duration-200 cursor-pointer hover:text-yellow-500"
                >
                  Personal Info
                </a>
              </li> */}
              <li>
                <a
                  href="#connect"
                  onClick={(e) => handleNavClick(e, 'connect')}
                  className="text-gray-300 transition-colors duration-200 cursor-pointer hover:text-yellow-400"
                >
                  Let's Connect !
          
                </a>
              </li>
            </ul>
          </div>

      {/* Contact Info */}
      <div className="max-w-full lg:col-span-1 ">
            <h4 className="mb-4 text-base font-semibold text-yellow-400">Contact Info.</h4>
            <div className="space-y-2">
              <div className="flex items-center gap-1 space-x-3">
                <MdLocationOn className="w-5 h-5 text-yellow-400" />
                <span className="text-xs text-gray-300">
                  K.R Puram, Bengaluru
                </span>
              </div>
              <div className="flex items-center pt-2 space-x-3 ">
                <MdPhone className="w-5 h-5 text-yellow-400" />
                <span className="text-xs text-gray-300">
                  +91-8088940337
                </span>
              </div>
              <div className="flex items-center gap-1 space-x-3">
                < SiGmail className="w-5 h-5 text-yellow-400" />
                <span className="max-w-full min-w-0 text-xs text-gray-300 break-words ">
                  nav.abhishekchandel@gmail.com
                </span>
              </div>
            </div>
          </div>


{/* Services */}
<div className="lg:col-span-1 pl-7">
            <h4 className="mb-4 text-base font-semibold text-yellow-400">Project Categories </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href="/projects#web"
                  className="text-gray-300 transition-colors duration-200 hover:text-yellow-400"
                >
                  Web Dev Projects 
                </a>
              </li>
              <li>
                <a
                  href="/projects#app"
                  className="text-gray-300 transition-colors duration-200 hover:text-yellow-400"
                >
                   App Dev Projects
                </a>
              </li>
              <li>
                <a
                  href="/projects#ai"
                  className="text-gray-300 transition-colors duration-200 hover:text-yellow-400"
                >
                  AI Projects
                </a>
              </li>
              {/* <li>
                <span className="text-gray-300">
                  UI/UX Design
                </span>
              </li> */}
            </ul>
          </div>

    

         

          
        </div>

        {/* Newsletter Section */}
        <div className="pt-8 mt-8 border-t border-gray-700">
          <div className="text-center">
            <h4 className="mb-2 text-base font-semibold text-yellow-400">Stay Updated !</h4>
            <p className="mb-4 text-xs text-gray-300">
              Subscribe to my newsletter for the latest updates and insights !
            </p>
            <div className="flex flex-col max-w-md gap-2 mx-auto sm:flex-row">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 text-white placeholder-gray-400 transition-colors duration-200 bg-gray-800 border border-gray-600 rounded-lg focus:outline-none focus:border-yellow-500"
              />
              <button className="px-6 py-2 font-semibold text-gray-900 transition-colors duration-200 bg-yellow-400 rounded-lg hover:bg-yellow-500">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 bg-gray-950">
        <div className="px-4 py-4 mx-auto max-w-7xl">
          <div className="flex flex-col items-center justify-between md:flex-row">
            <div className="mb-2 text-xs text-gray-300 md:mb-0">
              © <span className="text-yellow-400">2025 Abhishek Chandel.</span> All rights reserved.
            </div>
            <div className="flex items-center space-x-4">
              <a
                href="#"
                className="text-xs text-gray-300 transition-colors duration-200 hover:text-yellow-500"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-xs text-gray-300 transition-colors duration-200 hover:text-yellow-500"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed z-50 p-1.5 text-white transition-all duration-200 bg-yellow-400 rounded-full shadow-lg bottom-15 right-3 hover:bg-yellow-500 hover:scale-110"
        aria-label="Scroll to top"
      >
        <MdArrowUpward className="w-5 h-5" />
      </button>
    </footer>
  );
}

export default Footer; 