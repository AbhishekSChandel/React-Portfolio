import React from 'react';
import { FaGraduationCap, FaBriefcase, FaCode, FaUser } from 'react-icons/fa';

export function AboutMe2() {
    return (
        <section className="bg-[#111214] text-white py-16 px-4 md:px-8">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-3xl font-bold text-center mb-12">About Me</h2>
                
                {/* Bento Grid Container */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    
                    {/* Personal Info Card */}
                    <div className="group relative overflow-hidden rounded-xl bg-gray-900/50 p-6 border border-gray-800 hover:border-yellow-500 transition-all duration-300">
                        <div className="absolute group-hover:-top-1 group-hover:-right-2 z-0 w-16 h-16 rounded-full group-hover:scale-150 duration-700 right-20 top-6 bg-yellow-500/20"></div>
                        <div className="relative z-10">
                            <FaUser className="text-3xl text-yellow-500 mb-4" />
                            <h3 className="text-xl font-semibold mb-3">Who Am I</h3>
                            <p className="text-gray-400 text-sm">
                                A passionate Fullstack Developer based in Bangalore, bringing ideas to life through code. 
                                Specialized in creating responsive and user-friendly web applications.
                            </p>
                        </div>
                    </div>

                    {/* Technical Skills Card */}
                    <div className="group relative overflow-hidden rounded-xl bg-gray-900/50 p-6 border border-gray-800 hover:border-yellow-500 transition-all duration-300">
                        <div className="absolute group-hover:-top-1 group-hover:-right-2 z-0 w-16 h-16 rounded-full group-hover:scale-150 duration-700 right-20 top-6 bg-pink-500/20"></div>
                        <div className="relative z-10">
                            <FaCode className="text-3xl text-pink-500 mb-4" />
                            <h3 className="text-xl font-semibold mb-3">Technical Skills</h3>
                            <div className="grid grid-cols-2 gap-2">
                                <span className="text-sm text-gray-400">React.js</span>
                                <span className="text-sm text-gray-400">Node.js</span>
                                <span className="text-sm text-gray-400">JavaScript</span>
                                <span className="text-sm text-gray-400">TypeScript</span>
                                <span className="text-sm text-gray-400">MongoDB</span>
                                <span className="text-sm text-gray-400">SQL</span>
                            </div>
                        </div>
                    </div>

                    {/* Work Experience Card */}
                    <div className="group relative overflow-hidden rounded-xl bg-gray-900/50 p-6 border border-gray-800 hover:border-yellow-500 transition-all duration-300">
                        <div className="absolute group-hover:-top-1 group-hover:-right-2 z-0 w-16 h-16 rounded-full group-hover:scale-150 duration-700 right-20 top-6 bg-orange-500/20"></div>
                        <div className="relative z-10">
                            <FaBriefcase className="text-3xl text-orange-500 mb-4" />
                            <h3 className="text-xl font-semibold mb-3">Experience</h3>
                            <div className="space-y-2">
                                <div>
                                    <p className="text-sm font-medium">Senior Developer</p>
                                    <p className="text-xs text-gray-400">Company Name • 2023 - Present</p>
                                </div>
                                <div>
                                    <p className="text-sm font-medium">Full Stack Developer</p>
                                    <p className="text-xs text-gray-400">Previous Company • 2021 - 2023</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Education Card */}
                    <div className="group relative overflow-hidden rounded-xl bg-gray-900/50 p-6 border border-gray-800 hover:border-yellow-500 transition-all duration-300">
                        <div className="absolute group-hover:-top-1 group-hover:-right-2 z-0 w-16 h-16 rounded-full group-hover:scale-150 duration-700 right-20 top-6 bg-sky-500/20"></div>
                        <div className="relative z-10">
                            <FaGraduationCap className="text-3xl text-sky-500 mb-4" />
                            <h3 className="text-xl font-semibold mb-3">Education</h3>
                            <div className="space-y-2">
                                <div>
                                    <p className="text-sm font-medium">Bachelor's in Computer Science</p>
                                    <p className="text-xs text-gray-400">University Name • 2017 - 2021</p>
                                </div>
                                <div>
                                    <p className="text-sm font-medium">Relevant Certifications</p>
                                    <p className="text-xs text-gray-400">AWS, Google Cloud Platform</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}