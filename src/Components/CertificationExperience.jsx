import React, { useEffect, useRef, useState } from "react";

export function CertificationExperience() {
  const experienceRef = useRef(null);
  const certificationRef = useRef(null);
  const [expandedItems, setExpandedItems] = useState({});

  useEffect(() => {
    const hash = window.location.hash;
    if (hash === '#info') {
      highlightSection(experienceRef.current);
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

  const toggleExpand = (index) => {
    setExpandedItems(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const experienceData = [
    {
      company: "ByteXL",
      role: "Associate Software Developer",
      period: "Mar 2024 - Current",
      description:
        "As a Technical Instructor, I trained 2000+ students in the MERN stack through structured, hands-on learning, enabling ~33% to secure placements in reputed IT firms. Working as part of a core team of 5, I contributed to designing innovative learning strategies and spearheaded the integration of the BYTEXL NIMBUS cloud-based coding platform, giving 1000+ learners real-time coding and debugging experience.",
    },
    
    {
      company: "LearnBie",
      role: "Project Intern",
      period: "Dec 2022 - Feb 2023",
      description:
        "Built and optimized responsive web components using React.js, MongoDB and Node.js, achieving a 20% improvement in load performance. Integrated REST APIs to deliver real-time content and interactive analytics widgets, significantly enhancing user engagement and satisfaction. Collaborated closely with UI/UX designers to refine visual design, typography, and functional elements, ensuring seamless cross-platform consistency and an improved user experience.",
    },
   
    
  ];

  const certificationData = [
    {
      title: "IBM Full-Stack Developer ",
      issuer: "Coursera",
    },
    {
      title: "Google Prompting Essentials",
      issuer: "Coursera",
    },
    {
      title: "Google AI Essentials",
      issuer: "Coursera",
    },
  ];

  return (
    <section id="info" className="p-10 bg-gradient-to-br from-yellow-50 to-[#f1f5f9] text-gray-900">
      <div className="grid gap-10 md:grid-cols-2">
        {/* Experience */}
        <div ref={experienceRef}>
          <h2 className="mb-6 text-2xl font-bold">
            Experience{" "}
            <span className="inline-block w-10 ml-2 text-yellow-500 align-middle border-yellow-500 border-b-5"></span>
          </h2>
          <div className="relative pl-6 space-y-8 border-l-4 border-yellow-400">
            {experienceData.map((item, idx) => (
              <div key={idx} className="relative group">
                <span className="absolute top-0 w-3 h-3 transition-colors duration-200 bg-yellow-400 rounded-full -left-8 group-hover:bg-orange-400 blink-dot"></span>
                <div className="transition-transform duration-300 hover:translate-x-2">
                  <h3 className="text-base font-bold text-gray-900">{item.company}</h3>
                  <p className="text-xs italic text-gray-500">{item.role}</p>
                  <p className="mb-2 text-xs text-gray-500">{item.period}</p>
                  <p className={`text-xs text-gray-600 leading-relaxed ${!expandedItems[idx] ? 'line-clamp-3' : ''}`}>
                    {item.description}
                  </p>
                  <button
                    onClick={() => toggleExpand(idx)}
                    className="mt-1 text-xs font-medium text-orange-400 hover:text-red-700"
                  >
                    {expandedItems[idx] ? '... Show less' : '... Read more'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certification */}
        <div ref={certificationRef}>
          <h2 className="mb-6 text-2xl font-bold">
            Certifications{" "}
            <span className="inline-block w-10 ml-2 text-yellow-500 align-middle border-b-4 border-yellow-500"></span>
          </h2>
          <div className="space-y-4">
            {certificationData.map((cert, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-4 transition-all duration-300 bg-white rounded-md shadow hover:shadow-lg hover:scale-105 group"
              >
                <div>
                  <h3 className="font-semibold text-gray-900">{cert.title}</h3>
                  <p className="text-xs text-gray-500">{cert.issuer}</p>
                </div>
                <svg
                  className="w-6 h-6 text-gray-700 transition-colors duration-300 group-hover:text-yellow-500"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M17 16l4-4m0 0l-4-4m4 4H3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Blinking and highlight animation styles */}
      {/* <style>{`
        .blink-dot {
          animation: blink-dot-animation 2s infinite;
          box-shadow: 0 0 8px rgba(251, 191, 36, 0.6);
        }
        
        @keyframes blink-dot-animation {
          0%, 100% { 
            opacity: 1; 
            box-shadow: 0 0 8px rgba(251, 191, 36, 0.6);
            transform: scale(1);
          }
          50% { 
            opacity: 0.3; 
            box-shadow: 0 0 16px rgba(251, 191, 36, 0.9);
            transform: scale(1.2);
          }
        }
        
        .highlight-section {
          box-shadow: 0 0 0 4px #fde047, 0 0 16px 8px #fde04780;
          animation: blink-highlight 0.7s 3;
        }
        
        @keyframes blink-highlight {
          0%, 100% { box-shadow: 0 0 0 4px #fde047, 0 0 16px 8px #fde04780; }
          50% { box-shadow: 0 0 0 8px #fde047, 0 0 32px 16px #fde047cc; }
        }
      `}</style> */}
    </section>
  );
}

export default CertificationExperience;