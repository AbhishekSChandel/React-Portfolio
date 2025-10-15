import React, { useState } from "react";

export function EducationSkills() {
  const [expandedItems, setExpandedItems] = useState({});

  const toggleExpand = (index) => {
    setExpandedItems(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const educationData = [
    {
      program: "B.E - Electronics and Communication",
      institution: "Visvesvaraya Technological University (VTU)",
      grade: "CGPA-7.8",
      years: "2019 - 2023",
      description:
        "Completed Bachelor of Engineering with a GPA of 7.8, showcasing consistent academic performance. Successfully organized and managed three TEDx events, developing strong leadership, event management, and coordination skills. Actively engaged in college debates, inter-college competitions, and cultural activities, enhancing communication and critical thinking abilities.",
    },
    {
      program: "12th Standard",
      institution: "St. Xavier's Senior Secondary High School",
      grade: "Percentage-84.5%",
      years: "2017-2018",
      description:
        "Graduated with an academic score of 86%, balancing academics with leadership as the House Captain. Represented the school in sports tournaments and debate competitions, demonstrating teamwork and public speaking excellence. Achieved runner-up positions in the CBSE Cluster interstate swimming and football tournaments, highlighting dedication, discipline, and competitive spirit." 
      },
  
  ];

  const skillsData = [
    { skill: "React JS", percent: "80%" },
    { skill: "React Native", percent: "85%" },
    { skill: "Node JS", percent: "70%" },
    { skill: "Java", percent: "85%" },
    { skill: "JavaScript", percent: "90%" },
    { skill: "TypeScript", percent: "80%" },
    { skill: "Python", percent: "80%" },
    { skill: "Next JS", percent: "80%" },
  ];

  return (
    <section className="p-10 text-gray-800 bg-white">
      <div className="grid gap-10 md:grid-cols-2 pt--10 ">
        {/* Education */}
        <div>
          <h2 className="mb-6 text-2xl font-bold">
            Education{" "}
            <span className="inline-block w-10 ml-2 text-yellow-500 align-middle border-b-4 border-yellow-500"></span>
          </h2>
          <div className="relative pl-6 space-y-8 border-l-4 border-yellow-400">
            {educationData.map((edu, idx) => (
              <div
                key={idx}
                className="relative group"
              >
                <span className="absolute top-0 w-3 h-3 transition-colors duration-200 bg-yellow-400 rounded-full -left-8 group-hover:bg-orange-400 blink-dot"></span>
                <div className="transition-transform duration-300 hover:translate-x-2">
                  <h3 className="text-base font-semibold">{edu.program}</h3>
                  <p className="text-xs text-gray-500">{edu.institution}</p>
                  <p className="text-xs text-gray-500">{edu.grade}</p>
                  <p className="mb-2 text-xs text-gray-500">{edu.years}</p>
                  <p className={`text-xs text-gray-600 leading-relaxed ${!expandedItems[idx] ? 'line-clamp-2' : ''}`}>
                    {edu.description}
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

        {/* Skills */}
        <div>
          <h2 className="mb-6 text-2xl font-bold">
            Skills{" "}
            <span className="inline-block w-10 ml-2 text-yellow-500 align-middle border-b-4 border-yellow-500"></span>
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {skillsData.map((s, idx) => (
              <div 
                key={idx} 
                className="p-4 transition-shadow duration-150 bg-white rounded shadow hover:shadow-lg"
              >
                <div className="flex justify-between mb-1 text-xs font-medium text-gray-700">
                  <span>{s.skill}</span>
                  <span>{s.percent}</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full">
                  <div
                    className="h-2 transition-all duration-1000 ease-out bg-yellow-400 rounded-full"
                    style={{ width: s.percent }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default EducationSkills; 