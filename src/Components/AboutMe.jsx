
import React, { useState } from 'react';
import {FaLaptopCode, FaBriefcase,FaCode } from 'react-icons/fa';

// === Controls for Image and Main Container Sizing ===
// Adjust these values to control the image and main container sizing globally
const PROFILE_IMG_HEIGHT_DESKTOP = 'h-64'; // desktop height (20% smaller)
const PROFILE_IMG_WIDTH_DESKTOP = 'w-44'; // desktop width (20% smaller)
const PROFILE_IMG_HEIGHT_MOBILE = 'h-60'; // mobile height
const PROFILE_IMG_WIDTH_MOBILE = 'w-44'; // mobile width
const MAIN_CONTAINER_MAX_WIDTH = 'max-w-9xl'; // e.g. max-w-4xl, max-w-5xl, max-w-7xl, w-full

export function AboutMe() {
    const [expanded, setExpanded] = useState(false);

    const toggleExpand = () => {
        setExpanded(!expanded);
    };

    return (
        <section className="py-6 bg-[#111214] flex flex-row justify-center ">
            <div className={`w-full px-2 mx-auto ${MAIN_CONTAINER_MAX_WIDTH} h-fit md:px-40  sm:px-20  `}>
                <div className="flex flex-row items-stretch gap-6 p-2 md:flex-row md:gap-4 md:p-1 ">
                    {/* Profile Image */}
                    <div className={`flex-shrink-0 flex justify-center items-center ${PROFILE_IMG_WIDTH_MOBILE} ${PROFILE_IMG_HEIGHT_MOBILE} md:${PROFILE_IMG_WIDTH_DESKTOP} md:${PROFILE_IMG_HEIGHT_DESKTOP}`}> 
                        <div className="relative flex items-center justify-center w-full h-full mt-5 md:mt-5">
                            <img
                                src="Assets/Profilepic2.jpg"
                                alt="Profile"
                                className="relative z-10 object-cover w-full h-full shadow-lg rounded-2xl"
                            />
                            <div className="absolute w-full h-full border-2 border-yellow-500 -top-2 -right-2 rounded-2xl"></div>
                            <div className="absolute w-full h-full border-2 border-green-500 -bottom-2 -left-2 rounded-2xl"></div>
                        </div>
                    </div>
                    {/* Description */}
                    <div className=" flex-1 flex flex-col justify-center bg-[#18191b] rounded-2xl p-1 md:p-6 min-h-[220px] md:min-h-[176px]">
                        <h2 className="mb-2 text-xl font-bold text-white md:text-xl">
                            About <span className="text-yellow-500">Me</span>
                        </h2>
                        <p className={`text-xs leading-relaxed text-gray-300 md:text-sm ${!expanded ? 'line-clamp-10 md:line-clamp-none'  : ''}`}>
                            Hello fellow Sapiens!👋  I’m Abhishek , a full-stack developer who turns caffeine into clean code and wild ideas into smooth websites and apps. With 2.5 years in the game, I’ve built everything from web apps on the MERN stack to mobile magic with React Native. I love team brainstorms, tech debates, and that “that's it!” moment when everything finally works. Rightnow You’ll find me tinkering with S3 and EC2 or deploying stuff on AWS and GCP just to get a hang of it. When I’m not coding, I’m probably exploring new UI concepts or breaking code (so I can fix it better). 😄💻
                        </p>
                        <button
                            onClick={toggleExpand}
                            className="mt-1 text-xs font-medium text-yellow-600 hover:text-yellow-700 md:hidden"
                        >
                            {expanded ? '... Show less' : '... Read more'}
                        </button>
                    </div>
                </div>
                {/* Experience Cards: first two in a row, third full width below */}
                <div className="flex flex-col gap-4 mt-6 md:gap-3 md:mt-7">
                    <div className="flex flex-row gap-4 md:gap-3">
                        {/* Card 1 */}
                        <div className="flex-1 bg-[#1a1b1e] p-4 rounded-xl border border-gray-800 hover:border-yellow-500 transition-all duration-300 flex flex-col items-center md:p-3 hover:shadow-lg hover:shadow-yellow-500/50">
                            <FaLaptopCode className="mb-2 text-2xl text-yellow-500 md:mb-2 md:text-2xl" />
                            <h3 className="mb-1 text-lg font-semibold text-white md:mb-1 md:text-lg">2+ Years</h3>
                            <p className="text-xs text-gray-400 md:text-xs">Development Experience</p>
                        </div>
                        {/* Card 2 */}
                        <div className="flex-1 bg-[#1a1b1e] p-4 rounded-xl border border-gray-800 hover:border-green-500 transition-all duration-300 flex flex-col items-center md:p-3 hover:shadow-lg hover:shadow-green-500/50">
                            <FaBriefcase className="mb-2 text-2xl text-green-500 md:mb-2 md:text-2xl" />
                            <h3 className="mb-1 text-lg font-semibold text-white md:mb-1 md:text-lg">20+ Projects</h3>
                            <p className="text-xs text-gray-400 md:text-xs">Completed</p>
                        </div>
                    </div>
                    {/* Card 3 - full width */}
                    <div className="bg-[#1a1b1e] p-4 rounded-xl border border-gray-800 hover:border-blue-500 transition-all duration-300 flex flex-col items-center w-full md:p-3 hover:shadow-lg hover:shadow-blue-500/40">
                        <FaCode className="mb-2 text-2xl text-blue-500 md:mb-2 md:text-2xl" />
                        <h3 className="mb-1 text-lg font-semibold text-white md:mb-1 md:text-lg">100k+ </h3>
                        <p className="text-xs text-gray-400 md:text-xs">Lines Of Code</p>
                    </div>
                </div>
                {/* Skills Section */}
                <div className="mt-6 md:mt-4">
                    <div className="p-6 bg-[#1a1b1e]  rounded-2xl md:p-4">
                        <h3 className="mb-2 text-lg font-semibold text-white md:text-lg">Key Skills</h3>
                        <div className="grid grid-cols-3 gap-2 pt-5 md:gap-2 md:grid-cols-4">
                            {['React.js', 'Node.js', 'MongoDB', 'Next.js', 'Typescript', 'Tailwind CSS','Python', 'n8n', 'Next.js', 'AWS', 'GCP','S3/EC2',].map((skill) => (
                                <span
                                    key={skill}
                                    className="px-2 py-1 md:px-3 md:py-1 bg-[#18191b] text-gray-200 rounded-full border border-gray-800 hover:border-yellow-500 transition-all duration-300 text-xs md:text-xs text-center"
                                    tabIndex={0}
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}