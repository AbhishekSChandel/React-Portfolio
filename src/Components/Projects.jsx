import React, { useEffect, useRef, useState, useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";

// ========================================
// CARD DIMENSIONS CONFIGURATION
// ========================================
// Change these values to easily modify all card sizes
const CARD_CONFIG = {
  // Image container dimensions (controls the frame/container size) - Increased by 10% from previous
  imageHeight: {
    mobile: 'h-40',      // Mobile: 160px (increased by 10% from 144px)
    tablet: 'md:h-54',   // Tablet: 176px (increased by 10% from 192px, more rectangular)
    desktop: 'xl:h-44',  // Desktop: 176px (increased by 10% from 192px, more rectangular)
    large: '2xl:h-48'    // Large screens: 192px (increased by 10% from 208px, more rectangular)
  },
  
  // Image sizing and positioning controls
  imageControls: {
    // How image fills the container
    objectFit: 'object-cover',  // Options: object-cover, object-contain, object-fill, object-scale-down
    
    // Image width within container
    width: 'w-full',           // Options: w-full, w-[90%], w-[80%], w-[70%] (smaller = letterbox effect)
    
    // Image height within container  
    height: 'h-full',          // Options: h-full, h-[90%], h-[80%], h-[70%] (smaller = letterbox effect)
    
    // Image positioning
    position: 'absolute inset-0', // Standard positioning (fills container)
    // Alternative: 'absolute inset-2' (adds 8px margin), 'absolute inset-4' (adds 16px margin)
    
    // Image scaling/zoom
    scale: 'scale-100',        // Options: scale-90, scale-100, scale-110, scale-125 (zoom in/out)
    
    // Image positioning within frame
    objectPosition: 'object-center' // Options: object-center, object-top, object-bottom, object-left, object-right
  },
  
  // Description area styling (controls height and appearance of info section) - Enhanced padding for larger screens
  descriptionPadding: 'p-1 md:p-2 xl:p-3',  // Responsive padding: mobile(4px), tablet(8px), desktop(12px)
  
  // Glassmorphism styling for description area
  glassEffect: {
    background: 'bg-gray-900/50 ',       // Semi-transparent gray background (fixed syntax)
    backdrop: 'backdrop-blur-md',        // Blur effect behind the glass
    border: 'rounded-bottom-2xl border border-yellow-500/20  ',    // Subtle border
              
    // Alternative glass options:
    // Light glass: 'bg-white/20 backdrop-blur-sm border-white/30'
    // Dark glass: 'bg-gray-900/20 backdrop-blur-lg border-gray-300/20'
    // Heavy blur: 'bg-white/5 backdrop-blur-xl border-white/10'
  },
  
  // Action buttons styling (GitHub and Visit buttons) - Increased by 10% with responsive sizing
  actionButtons: {
    size: ' mt-4 p-1 md:p-1 xl:p-2',           // Responsive button padding
    iconSize: 'w-3.5 h-3.5 md:w-4 md:h-4', // Responsive icon size
    background: 'bg-white/90',              // Button background
    hoverBackground: 'hover:bg-white',      // Hover background
    textColor: 'text-gray-800',             // Icon color
    borderRadius: 'rounded-md xl:rounded-lg', // Responsive corner radius
    shadow: 'shadow-sm md:shadow-md',       // Responsive shadow
    hoverShadow: 'hover:shadow-md xl:hover:shadow-lg', // Responsive hover shadow
    transition: 'transition-all duration-200', // Smooth transitions
    hoverScale: 'hover:scale-105',          // Subtle scale on hover
    githubGlow: 'hover:shadow-blue-400/50', // GitHub glow effect
    visitGlow: 'hover:shadow-green-400/50', // Visit glow effect
  },
  
  // Title styling - Increased by 10% with responsive sizing
  titleSize: 'text-xs md:text-sm xl:text-base', // Responsive title size
  titleSpacing: 'pl-1 mt-1 mb-1 md:pl-1.5 md:mt-1.5 md:mb-1.5 xl:pl-2 xl:mt-2 xl:mb-2', // Responsive spacing
  
  // Description styling - Increased by 10% with responsive sizing
  descriptionSize: 'text-[11px] md:text-xs xl:text-sm', // Responsive description size
  descriptionSpacing: 'mb-1 ml-1 md:mb-1.5 md:ml-1.5 xl:mb-2 xl:ml-2', // Responsive spacing
  
  // Card width control (how many cards per row and their size) - Increased by 10% for more rectangular appearance
  cardWidth: {
    mobile: 'w-[88%]',       // Mobile: Increased by 10% (80% -> 88%)
    tablet: 'md:w-[42%]',    // Tablet: Increased by 10% (38% -> 42%) - more rectangular
    desktop: 'xl:w-[48%]',   // Desktop: Increased by 10% (44% -> 48%) - more rectangular
    large: '2xl:w-[48%]'     // Large: Increased by 10% (44% -> 48%) - more rectangular
  },
  // Alternative width options:
  // For wider cards (less per row): 'md:w-[60%] xl:w-[55%] 2xl:w-[50%]'
  // For more cards per row: 'md:w-[32%] xl:w-[30%] 2xl:w-[28%]'
  // For single column: 'md:w-[90%] xl:w-[80%] 2xl:w-[70%]'
  
  // Container padding (reduces side margins to utilize more width) - Enhanced for larger screens
  containerPadding: 'px-2 md:px-4 xl:px-6', // Responsive container padding
  
  // Card spacing - Responsive gaps
  cardGap: 'gap-6 md:gap-8 xl:gap-6' // Responsive card spacing
};

// Unique images for each project
const PROJECT_IMAGES = [
  [
    "/Assets/BegiNet - Professional Networking Platform - Brave 27-09-2025 16_31_39.png",
    "/Assets/BegiNet - Professional Networking Platform - Brave 27-09-2025 16_31_58.png",
    "/Assets/BegiNet - Professional Networking Platform - Brave 27-09-2025 16_34_13.png",
    "/Assets/BegiNet - Professional Networking Platform - Brave 27-09-2025 16_35_23.png",

  ],
  [
    "Assets/img1.png",
    "Assets/img2.png",
    "Assets/img3.png",
    "Assets/img4.png",
     

  ],
  [
    "Assets/img5.png",
    "Assets/img6.png",
    "Assets/img7.png",
    "Assets/img8.png",
    "Assets/img9.png",
    
      
  ],
  [
  "Assets/img10.png",
  "Assets/img11.png",
  "Assets/img12.png",
  "Assets/img13.png",
  "Assets/img14.png",
  "Assets/img15.png",
  ],
  
  [
    "Assets/NG1.jpg",
    "Assets/NG3.jpg",
    "Assets/NG4.jpg",
    "Assets/NG5.jpg",
  ],
  [
   "Assets/Project in Development.png",
    
  ],
  [
    "Assets/Project in Development.png",
  ],
  [
    "Assets/Project in Development.png",
  ],
  [
    "Assets/LOR AI1.png",
    "Assets/LOR AI2.png",
    "Assets/LOR AI3.png",
    
  ],
  [
    "Assets/Project in Development.png",
  ],
  [
    "Assets/Project in Development.png",
  ],
  [
   "Assets/Project in Development.png",
  ],
 
];

const SECTION_HOVER_SHADOW = {
  'web-dev': 'hover:shadow-red-400/40',
  'app-dev': 'hover:shadow-green-400/40',
  'ai': 'hover:shadow-blue-400/40',
};

// Project tag colors based on section
const PROJECT_TAG_COLORS = {
  'web': 'bg-yellow-500/90 text-white border-red-400/50',
  'app': 'bg-green-400/90 text-white border-green-400/50', 
  'ai': 'bg-blue-400/90 text-white border-blue-400/50',
};

const SECTIONS = [
  {
    id: "web",
    title: "Web Development",
    projects: [
      {
        title: "BegiNet",
        tag: { label: "Hot news", color: "text-red-400", icon: "⏰" },
        projectTags: ["React", "Node.js", "MongoDB", "Socket.io"],
        images: PROJECT_IMAGES[0],
        description:
          "Where innovators start their journey — find jobs, connect with investors, and access tools to build your next big thing.",

        githubUrl: "https://github.com/AbhishekSChandel/BegiNet",
        // ADD YOUR LIVE WEBSITE URL HERE  
        websiteUrl: "https://begi-net.com/",
      },
      {
        title: "GretTech",
        tag: { label: "Experiment", color: "text-blue-400", icon: "🧪" },
        projectTags: ["Next.js", "Tailwind CSS", "MySQL", "Vercel"],
        images: PROJECT_IMAGES[1],
        description:" Designing and developing high-performing websites and apps — from idea to launch, helping businesses grow ",

        // ADD YOUR GITHUB REPO URL HERE
        githubUrl: "https://github.com/AbhishekSChandel/GretTech-v1.4",
        // ADD YOUR LIVE WEBSITE URL HERE
        websiteUrl: "https://www.grettech.com/",
      },
      {
        title: "LinkedIn with Dev",
        tag: { label: "Family friendly", color: "text-yellow-400", icon: "☀️" },
        projectTags: ["Next.js", "TypeScript", "Node.ja", "Vercel"],
        images: PROJECT_IMAGES[2],
        description:
         "Crafting powerful branding with stories and strategies that build trust, boost visibility, and make your business stand out.",
        // ADD YOUR GITHUB REPO URL HERE
        githubUrl: "",
        // ADD YOUR LIVE WEBSITE URL HERE
        websiteUrl: "https://www.linkedinwithdev.com/",
      },
      {
        title: "WorkAura",
        tag: { label: "Experimental", color: "text-purple-400", icon: "🌙" },
        projectTags: ["Next.js", "Firebase", "Vercel", "Tailwind CSS"],
        images: PROJECT_IMAGES[3],
        description:
          "An all-in-one platform for websites, careers, and LinkedIn growth, helping you attract clients, engage audiences, and scale your brand with lasting impact.",
        // ADD YOUR GITHUB REPO URL HERE
        githubUrl: "https://github.com/AbhishekSChandel/WorKAura-Task5",
        // ADD YOUR LIVE WEBSITE URL HERE
        websiteUrl: "https://workauraa.vercel.app/",
      },
    ],
  },
  {
    id: "app",
    title: "App Development",
    projects: [
      {
        title: "NewsGenie",
        tag: { label: "Trending", color: "text-green-400", icon: "📱" },
        projectTags: ["React Native", "Redux", "MongoDB", "Expo"],
        images: PROJECT_IMAGES[4],
        description:
          "All in Once place for the daily News Updates Around the World in a 60 Second Qucik Read.",
        // ADD YOUR GITHUB REPO URL HERE
        githubUrl: "https://github.com/AbhishekSChandel/NewsGenie-Expo-React-Native-v14-final",
        // ADD YOUR LIVE WEBSITE URL HERE
        websiteUrl: "https://mobile-market-demo.netlify.app",
      },
      {
        title: "Project 6",
        tag: { label: "Health", color: "text-pink-400", icon: "💪" },
        // projectTags: ["Flutter", "Dart", "Firebase", "SQLite"],
        images: PROJECT_IMAGES[5],
        description:
         "Project is under development,\nand will be updated soon -- Stay Connected ! ",
        // ADD YOUR GITHUB REPO URL HERE
        githubUrl: "https://github.com/yourusername/fitlife-app",
        // ADD YOUR LIVE WEBSITE URL HERE
        websiteUrl: "https://fitlife-app-demo.netlify.app",
      },
      {
        title: "Project 7",
        // tag: { label: "Education", color: "text-blue-400", icon: "🎓" },
        // projectTags: ["Swift", "Core Data", "UIKit", "CloudKit"],
        images: PROJECT_IMAGES[6],
        description:
          " Project is under development,\nand will be updated soon --Stay Connected ! ",
        // ADD YOUR GITHUB REPO URL HERE
        githubUrl: "https://github.com/yourusername/edutrack",
        // ADD YOUR LIVE WEBSITE URL HERE
        websiteUrl: "https://edutrack-demo.netlify.app",
      },
      {
        title: "Project 8",
        tag: { label: "Travel", color: "text-yellow-400", icon: "✈️" },
        // projectTags: ["Kotlin", "Jetpack", "Room", "Maps API"],
        images: PROJECT_IMAGES[7],
        description:
          "Project is under development,\nand will be updated soon -- Stay Connected !",
        // ADD YOUR GITHUB REPO URL HERE
        githubUrl: "https://github.com/yourusername/travel-buddy",
        // ADD YOUR LIVE WEBSITE URL HERE
        websiteUrl: "https://travel-buddy-demo.netlify.app",
      },
    ],
  },
  {
    id: "ai",
    title: "AI Projects",
    projects: [
      {
        title: "LinkLy.Ai",
        tag: { label: "AI", color: "text-indigo-400", icon: "🤖" },
        projectTags: ["Next.Js", "Gemini 2.5 Pro", "LangChain", "ChromaDB"],
        images: PROJECT_IMAGES[8],
        description:
          "Your personal AI agent that works 24×7 to expand your LinkedIn reach and connections, grow your network with intelligent automations.",
        // ADD YOUR GITHUB REPO URL HERE
        githubUrl: "https://github.com/AbhishekSChandel/LinkLy.ai",
        // ADD YOUR LIVE WEBSITE URL HERE
        websiteUrl: "https://smart-vision-demo.netlify.app",
      },
      {
        title: "Project 10",
        tag: { label: "Chatbot", color: "text-blue-400", icon: "💬" },
        // projectTags: ["Python", "NLP", "Dialogflow", "Flask"],
        images: PROJECT_IMAGES[9],
        description:
          " Project under Work, \nAn Awesome Project is UnderWAY !",
        // ADD YOUR GITHUB REPO URL HERE
        githubUrl: "https://github.com/yourusername/chatbotx",
        // ADD YOUR LIVE WEBSITE URL HERE
        websiteUrl: "https://chatbotx-demo.netlify.app",
      },
      {
        title: "Project 11",
        tag: { label: "Analytics", color: "text-green-400", icon: "📊" },
        // projectTags: ["R", "Shiny", "Machine Learning", "D3.js"],
        images: PROJECT_IMAGES[10],
        description:
         "Project under Work, \nAn Awesome Project is UnderWAY !",
        // ADD YOUR GITHUB REPO URL HERE
        githubUrl: "https://github.com/yourusername/predictify",
        // ADD YOUR LIVE WEBSITE URL HERE
        websiteUrl: "https://predictify-demo.netlify.app",
      },
      {
        title: "Project 12",
        tag: { label: "Voice", color: "text-yellow-400", icon: "🎤" },
        // projectTags: ["JavaScript", "Web Speech API", "Node.js", "WebRTC"],
        images: PROJECT_IMAGES[11],
        description:
          "Project under Work, \nAn Awesome Project is UnderWAY !",
        // ADD YOUR GITHUB REPO URL HERE
        githubUrl: "https://github.com/yourusername/voice-genie",
        // ADD YOUR LIVE WEBSITE URL HERE
        websiteUrl: "https://voice-genie-demo.netlify.app",
      },
    ],
  },
];

import ImageModal from './ImageModal.jsx';

function ProjectCard({ project, hoverShadow, sectionId, openModal }) {
  const { images, title, description, githubUrl, websiteUrl, projectTags } = project;
  // State to track current active image index
  const [current, setCurrent] = useState(0);
  const total = images.length;

  const next = useCallback(() => setCurrent((i) => (i + 1) % total), [total]);
  const prev = useCallback(() => setCurrent((i) => (i - 1 + total) % total), [total]);
  const goto = (i) => setCurrent(i);

  useEffect(() => {
    const id = setInterval(next, 5000);
    return () => clearInterval(id);
  }, [next]);

  return (
    // Main container for image + description
    <div className="flex flex-col w-full overflow-hidden shadow-lg rounded-xl">
      {/* Image carousel container */}
      <div
        className={`relative group overflow-hidden w-full ${CARD_CONFIG.imageHeight.mobile} ${CARD_CONFIG.imageHeight.tablet} ${CARD_CONFIG.imageHeight.desktop} ${CARD_CONFIG.imageHeight.large} transition-shadow duration-300 ${hoverShadow} transform transition-transform duration-300 hover:scale-105`}
        style={{ minWidth: 0 }}
        onClick={() => openModal(images, current)}
      >
      {/* Carousel images */}
      {images.map((src, i) => (
        <img
          key={i}
          src={src}
          alt={`${title} slide ${i + 1}`}
          className={`${CARD_CONFIG.imageControls.position} ${CARD_CONFIG.imageControls.width} ${CARD_CONFIG.imageControls.height} ${CARD_CONFIG.imageControls.objectFit} ${CARD_CONFIG.imageControls.objectPosition} ${CARD_CONFIG.imageControls.scale} transition-opacity duration-700 ease-in-out ${
            i === current ? "opacity-100 z-10" : "opacity-0"
          }`}
        />
      ))}
        {/* Action buttons - Enhanced positioning for larger screens */}
        <div className="absolute top-2 right-2 md:top-3 md:right-3 xl:top-4 xl:right-4 z-40 flex gap-1.5 md:gap-2">
          {/* GitHub button */}
          <div className="relative group">
            <button
              onClick={() => window.open(githubUrl, '_blank')}
              className={`${CARD_CONFIG.actionButtons.background} ${CARD_CONFIG.actionButtons.hoverBackground} ${CARD_CONFIG.actionButtons.textColor} ${CARD_CONFIG.actionButtons.size} ${CARD_CONFIG.actionButtons.borderRadius} ${CARD_CONFIG.actionButtons.shadow} ${CARD_CONFIG.actionButtons.hoverShadow} ${CARD_CONFIG.actionButtons.transition} ${CARD_CONFIG.actionButtons.hoverScale} ${CARD_CONFIG.actionButtons.githubGlow}`}
              title="View GitHub Repo"
            >
              <svg className={CARD_CONFIG.actionButtons.iconSize} fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
              </svg>
            </button>
            <span className="absolute px-2 py-1 text-xs text-white transition-opacity transform -translate-x-1/2 bg-black rounded opacity-0 pointer-events-none duration-50 -top-8 left-1/2 whitespace-nowrap group-hover:opacity-100">
              View GitHub Repo
            </span>
          </div>
          
          {/* Visit button */}
          <div className="relative group">
            <button
              onClick={() => window.open(websiteUrl, '_blank')}
              className={`${CARD_CONFIG.actionButtons.background} ${CARD_CONFIG.actionButtons.hoverBackground} ${CARD_CONFIG.actionButtons.textColor} ${CARD_CONFIG.actionButtons.size} ${CARD_CONFIG.actionButtons.borderRadius} ${CARD_CONFIG.actionButtons.shadow} ${CARD_CONFIG.actionButtons.hoverShadow} ${CARD_CONFIG.actionButtons.transition} ${CARD_CONFIG.actionButtons.hoverScale} ${CARD_CONFIG.actionButtons.visitGlow}`}
              title="Visit Live Website"
            >
              <svg className={CARD_CONFIG.actionButtons.iconSize} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </button>
            <span className="absolute px-2 py-1 text-xs text-white transition-opacity duration-100 transform -translate-x-1/2 bg-black rounded opacity-0 pointer-events-none -top-8 left-1/2 whitespace-nowrap group-hover:opacity-50">
              Visit Live Website
            </span>
          </div>
        </div>
        {/* Dot indicators - Reduced by 20% */}
        <div className="absolute bottom-2 left-1/2 z-30 flex -translate-x-1/2 space-x-0.5">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => goto(i)}
              className={`h-1 w-2 rounded-2xl border border-white ${
                i === current ? "bg-yellow-500" : "bg-transparent"
              }`}
            />
          ))}
        </div>
        {/* Navigation arrows - Reduced by 20% */}
        <button
          onClick={prev}
          className="absolute left-3 top-0 z-30 flex h-full items-center px-1.5 text-white focus:outline-none opacity-0 group-hover:opacity-100 transition-opacity"
          aria-label="Previous image"
        >
          <span className="flex items-center justify-center w-5 h-5 text-xs bg-yellow-300 rounded-full hover:bg-yellow-500">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </span>
        </button>
        <button
          onClick={next}
          className="absolute right-3 top-0 z-30 flex h-full items-center px-1.5 text-white focus:outline-none opacity-0 group-hover:opacity-100 transition-opacity"
          aria-label="Next image"
        >
          <span className="flex items-center justify-center w-5 h-5 text-xs rounded-full bg-yellow-300/80 hover:bg-yellow-500">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </button>
      </div>
      
      {/* Project information */}
      <div className={`${CARD_CONFIG.descriptionPadding} ${CARD_CONFIG.glassEffect.background} ${CARD_CONFIG.glassEffect.backdrop} ${CARD_CONFIG.glassEffect.border} ${CARD_CONFIG.glassEffect.shadow}`}>
        {/* Title and Tags Row */}
        <div className="flex items-center justify-between gap-2 mb-1">
          <h3 className={`${CARD_CONFIG.titleSize} font-bold text-white ${CARD_CONFIG.titleSpacing} flex-shrink-0`} title={title}>{title}</h3>
          <div className="flex flex-wrap gap-1">
            {projectTags && projectTags.map((tag, index) => (
              <span
                key={index}
                className={`px-1.5 py-0.5 rounded-md text-[8px] md:text-[9px] xl:text-[10px] font-medium border backdrop-blur-sm ${PROJECT_TAG_COLORS[sectionId]} whitespace-nowrap`}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        <p className={`text-gray-200 ${CARD_CONFIG.descriptionSize} ${CARD_CONFIG.descriptionSpacing} leading-relaxed whitespace-pre-line`}>{description}</p>
      </div>
    </div>
  );
}

export default function Projects() {
  const [openSection, setOpenSection] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalImages, setModalImages] = useState([]);
  const [currentModalImage, setCurrentModalImage] = useState(0);
  const sectionRefs = useRef({});
  const navigate = useNavigate();
  const location = useLocation();

  const openModal = (images, index) => {
    setModalImages(images);
    setCurrentModalImage(index);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  const nextModalImage = () => {
    setCurrentModalImage((prev) => (prev + 1) % modalImages.length);
  };

  const prevModalImage = () => {
    setCurrentModalImage((prev) => (prev - 1 + modalImages.length) % modalImages.length);
  };

  useEffect(() => {
    if (location.hash) {
      // Remove the '#' and get the id
      const id = location.hash.replace("#", "");
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, [location]);

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash) {
      setOpenSection(hash);
      setTimeout(() => {
        sectionRefs.current[hash]?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  function handleToggle(sectionId) {
    setOpenSection((prev) => (prev === sectionId ? null : sectionId));
  }

  function handleNavigateToSection(sectionId) {
    setOpenSection(sectionId);
    setTimeout(() => {
      sectionRefs.current[sectionId]?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#111214] to-gray-900"> {/* MAIN BACKGROUND COLOR - Change bg-gray-900 to control page background */}
      {/* REMOVED - Light Rays Background code */}
      
      {/* Sticky Navbar */}
      <nav className={`fixed top-0 left-1/2 z-30 -translate-x-1/2 flex items-center justify-between bg-gray-300/10 shadow-xl rounded-3xl backdrop-blur-md border border-[#383a57] w-[92vw] max-w-full px-4 py-2 md:px-6 md:py-0 transform transition-all duration-700 ease-out ${
        isScrolled 
          ? 'translate-y-5 md:w-[75vw] md:max-w-[900px] md:px-4 md:py-0' 
          : 'translate-y-2 md:w-[95vw] md:max-w-5xl'
      }`}>
        {/* Left - Logo with Home Navigation */}
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-0 transition-transform duration-300 group hover:scale-105"
        >
             <svg 
            className="w-5 h-5 text-yellow-300 transition-opacity opacity-70 group-hover:opacity-100" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
          </svg>
          <img
            src="/Assets/tp abhi.png"
            alt="AbhI Logo"
            className="object-contain w-auto h-12 md:h-11"
          />
       
        </button>

        {/* Center - Navigation Buttons */}
        <div className="flex gap-8 text-white">
          <button
            className={`text-sm font-normal transition-colors duration-200 hover:text-yellow-500 focus:outline-none ${
              openSection === 'web' ? 'text-yellow-300' : 'text-white/90'
            }`}
            onClick={() => handleNavigateToSection('web')}
          >
            WEB
          </button>
          <button
            className={`text-sm font-normal transition-colors duration-200 hover:text-yellow-500 focus:outline-none ${
              openSection === 'app' ? 'text-yellow-300' : 'text-white/90'
            }`}
            onClick={() => handleNavigateToSection('app')}
          >
            APP
          </button>
          <button
            className={`text-sm font-normal transition-colors duration-200 hover:text-yellow-500 focus:outline-none ${
              openSection === 'ai' ? 'text-yellow-300' : 'text-white/90'
            }`}
            onClick={() => handleNavigateToSection('ai')}
          >
            AI
          </button>
        </div>

        {/* Right - Contact Button */}
        <button
          onClick={() => {
            navigate("/#contact");
            setTimeout(() => {
              const contactSection = document.getElementById("connect");
              if (contactSection) {
                contactSection.scrollIntoView({ behavior: "smooth" });
              }
            }, 100);
          }}
          className="px-2 py-1 text-xs font-medium text-white transition-all duration-300 rounded-md shadow-md bg-gradient-to-r from-yellow-300 to-yellow-600 hover:from-yellow-400 hover:to-yellow-700 hover:shadow-lg hover:scale-105"
        >
          Contact Me
        </button>
      </nav>

      {/* Projects Content */}
      <div className="relative z-10 pt-26">
        <h1 className="text-2xl font-bold text-center text-white mb-14">
          Projects I've <span className="text-yellow-400">worked on !</span>
        </h1>
        <div className="flex flex-col items-center w-full ">
          {SECTIONS.map((section) => (
            <div
              key={section.id}
              ref={(el) => (sectionRefs.current[section.id] = el)}
              id={section.id}
              className="flex flex-col items-center w-full mb-8 bg-gray-900 shadow-2xl backdrop-blur-sm rounded-2xl"
              style={{ maxWidth: "98vw" }}
            >
              <button
                className="flex items-center justify-between w-full px-8 py-6 transition-colors bg-gray-900 focus:outline-none hover:bg-gray-800 rounded-t-2xl"
                onClick={() => handleToggle(section.id)}
                aria-expanded={openSection === section.id}
                aria-controls={`section-${section.id}`}
              >
                <span className="text-lg font-semibold text-white">{section.title}</span>
                <svg
                  className={`w-7 h-7 transform transition-transform text-yellow-500 ${openSection === section.id ? "rotate-180" : "rotate-0"}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {openSection === section.id && (
                <div
                  id={`section-${section.id}`}
                  className={`w-full flex flex-wrap justify-center ${CARD_CONFIG.cardGap} ${CARD_CONFIG.containerPadding} pb-8 pt-6`}
                >
                   {section.projects.map((project, idx) => (
                    <div
                      key={idx}
                      className={`${CARD_CONFIG.cardWidth.mobile} ${CARD_CONFIG.cardWidth.tablet} ${CARD_CONFIG.cardWidth.desktop} ${CARD_CONFIG.cardWidth.large} flex`}
                    >
                      <ProjectCard project={project} hoverShadow={SECTION_HOVER_SHADOW[section.id]} sectionId={section.id} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
} 