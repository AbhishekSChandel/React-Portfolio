import React, { useRef } from "react";
import { Link } from "react-router-dom";

// Featured projects data with single images
const FEATURED_PROJECTS = [
  {
    id: "web-hollywood",
    sectionId: "web",
    title: "GretTech",
    tag: { label: "Dev Solns", color: "text-red-400", icon: "💻" },
    image: "Assets/img1.png",
    description: " Designing and developing high-performing websites and apps — from idea to launch, helping businesses grow.",
    category: "Web Dev"
  },
  {
    id: "app-fitlife",
    sectionId: "app", 
    title: "NewsGenie",
    tag: { label: "News App", color: "text-green-400", icon: "📰" },
    image: "Assets/NG1.jpg",
    description: "All in Once place for the daily News Updates Around the World in a 60 Second Qucik Read.",
    category: "Mobile App"
  },
  {
    id: "ai-smartvision",
    sectionId: "web",
    title: "BegiNet", 
    tag: { label: "StartUp", color: "text-yellow-400", icon: "🚀" },
    image: "/Assets/BegiNet - Professional Networking Platform - Brave 27-09-2025 16_31_39.png",
    description: "Where innovators start their journey — find jobs, connect with investors, and access tools to build your next big thing.",
    category: "Web Dev"
  },
  // {
  //   id: "web-bigapple",
  //   sectionId: "web",
  //   title: "Big Apple",
  //   tag: { label: "Experiment", color: "text-blue-400", icon: "🧪" },
  //   image: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=800&q=80",
  //   description: "Suspendisse in volutpat massa. Nulla facilisi. Sed aliquet diam orci.",
  //   category: "Web Development"
  // },
  // {
  //   id: "app-edutrack",
  //   sectionId: "app",
  //   title: "EduTrack",
  //   tag: { label: "Education", color: "text-blue-400", icon: "🎓" },
  //   image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
  //   description: "Morbi non arcu risus quis varius quam quisque id diam vel quam elementum.",
  //   category: "Mobile App"
  // },
  {
    id: "ai-chatbotx",
    sectionId: "ai",
    title: "LinkLy.Ai",
    tag: { label: "AI Agent", color: "text-blue-400", icon: "🤖" },
    image: "/Assets/LOR AI1.png",
    description: "Your personal AI agent that works 24×7 to expand your LinkedIn reach and connections, grow your network with intelligent automation, and engage ideal prospects through personalized, meaningful messages.",
    category: "AI Project"
  },
];

// Card component
function FeaturedProjectCard({ project }) {
  const { image, title, description, tag, sectionId, category } = project;
  return (
    <div className="relative flex-shrink-0 mx-6 transition-transform duration-300 bg-gray-900 shadow-lg group rounded-2xl shadow-yellow-400/70 w-60 hover:scale-105">
      <div className="w-full h-40 overflow-hidden rounded-t-2xl">
        <img
          src={image}
          alt={title}
          className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-semibold text-gray-100 uppercase">{category}</span>
          <span className={`flex items-center gap-1 ${tag.color}`}>
            <span>{tag.icon}</span>
            <span className="text-[9px] font-semibold">{tag.label}</span>
          </span>
        </div>
        <h3 className="mb-1 text-sm font-bold text-gray-100">{title}</h3>
        <p className="text-[9px] text-gray-100 mb-4 line-clamp-2">{description}</p>
        <Link to={`/projects#${sectionId}`}>
          <button className="w-full bg-gray-800 hover:bg-yellow-500 text-yellow-400 hover:text-gray-100 py-1.5 text-xs rounded-lg font-semibold transition-colors duration-200">
            View Project
          </button>
        </Link>
      </div>
    </div>
  );
}

export default function FeaturedProjects() {
  const carouselRef = useRef(null);

  // Duplicate the projects to create the infinite effect
  const projectsLoop = [...FEATURED_PROJECTS, ...FEATURED_PROJECTS];

  // Pause animation on hover
  const handleMouseEnter = () => {
    if (carouselRef.current) {
      carouselRef.current.style.animationPlayState = "paused";
    }
  };
  const handleMouseLeave = () => {
    if (carouselRef.current) {
      carouselRef.current.style.animationPlayState = "running";
    }
  };

  return (
    <section className="py-10 bg-gradient-to-br from-[#111214] to-gray-900"> 
      <div className="container px-3 mx-auto">
        <div className="mb-8 text-center">
          <h2 className="mb-4 text-2xl font-bold text-white">Featured <sapn className="text-yellow-400">Projects !</sapn></h2>
          <p className="text-[12px] text-white max-w-2xl mx-auto">
            Explore some of my best work across web development, mobile apps, and AI projects
          </p>
        </div>
        <div className="relative overflow-x-hidden">
          <div
            ref={carouselRef}
            className="flex items-center h-100 "
            style={{
              animation: "carousel-scroll 20s linear infinite",
              width: "max-content"
            }}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            {projectsLoop.map((project, idx) => (
              <FeaturedProjectCard key={project.id + idx} project={project} />
            ))}
          </div>
          {/* Custom CSS for animation */}
          <style>
            {`
              @keyframes carousel-scroll {
                0% { transform: translateX(0); }
                100% { transform: translateX(-50%); }
              }
              @media (max-width: 900px) {
                .carousel-scroll { animation-duration: 48s !important; }
              }
            `}
          </style>
        </div>
        <div className="mt-12 text-center">
          <Link to="/projects">
            <button className="group group-hover:before:duration-500 group-hover:after:duration-1000 after:duration-500 hover:border-yellow-300 duration-500 before:duration-500 hover:duration-500 underline underline-offset-2 hover:after:-right-2 hover:before:top-8 hover:before:right-16 hover:after:scale-150 hover:after:blur-none hover:before:-bottom-8 hover:before:blur-none hover:bg-yellow-200 hover:underline hover:underline-offset-4 origin-left hover:decoration-2 hover:text-yellow-600 relative bg-yellow-500 h-12 w-48 border text-left p-2 text-gray-50 text-xs font-bold rounded-lg overflow-hidden before:absolute before:w-12 before:h-12 before:content[''] before:right-1 before:top-1 before:z-10 before:bg-red-500 before:rounded-full before:blur-lg after:absolute after:z-10 after:w-20 after:h-20 after:content[''] after:bg-orange-500 after:right-6 after:top-3 after:rounded-full after:blur-xs">
              View All
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}