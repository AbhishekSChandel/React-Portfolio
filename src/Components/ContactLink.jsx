import React from "react";
import { FaWhatsapp, FaLinkedin } from "react-icons/fa";
// import { MdEmail } from "react-icons/md";
import { IoIosMail } from "react-icons/io";

export function ContactLink() {
  return (
    <div className="lg:w-2/5 w-full">
      <div className="bg-white rounded-3xl shadow-xl p-7 h-full">
        <h3 className="text-lg font-bold text-gray-900 mb-6 text-center">Get In Touch</h3>
        <div className="space-y-4">
          {/* WhatsApp */}
          <a
            href="https://wa.me/918088940337"
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white rounded-3xl shadow-xl p-7 flex flex-row items-center gap-4 transition-transform duration-200 hover:scale-105 hover:shadow-2xl border border-transparent hover:border-green-200"
            aria-label="Contact via WhatsApp"
          >
            <FaWhatsapp className="w-12 h-12 text-green-500 group-hover:text-green-600 transition-colors" />
            <div>
              <span className="font-bold text-lg text-gray-800">WhatsApp</span>
              <div className="text-xs text-gray-500 mt-1">+91-8088940337</div>
              <div className="text-xs text-gray-400">Click to chat instantly</div>
            </div>
          </a>
          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/abhischandel/"
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white rounded-3xl shadow-xl p-7 flex flex-row items-center gap-4 transition-transform duration-200 hover:scale-105 hover:shadow-2xl border border-transparent hover:border-blue-200"
            aria-label="Contact via LinkedIn"
          >
            <FaLinkedin className="w-12 h-12 text-blue-600 group-hover:text-blue-700 transition-colors" />
            <div>
              <span className="font-bold text-lg text-gray-800">LinkedIn</span>
              <div className="text-xs text-gray-500 mt-1">/abhishekchandel</div>
              <div className="text-xs text-gray-400">Connect professionally</div>
            </div>
          </a>
       

        

         




        </div>
        <p className="mt-6 text-gray-500 text-center text-xs">
          I'll get back to you as soon as possible. Thanks for reaching out!
        </p>
      </div>
    </div>
  );
}
export default ContactLink; 