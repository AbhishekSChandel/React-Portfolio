import React, { useState } from "react";
import { MdOutlineKeyboardDoubleArrowLeft } from "react-icons/md";
import { TiThMenuOutline } from "react-icons/ti";
import { RiMenu5Fill } from "react-icons/ri";
import { Link } from "react-router-dom";

export function NavBar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    function handleMenuToggle() {
        setIsMenuOpen((open) => !open);
    }

    function handleMenuClose() {
        setIsMenuOpen(false);
    }

    // Smooth scroll function
    function smoothScrollToSection(sectionId) {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({
                behavior: "smooth",
                block: "start",
                inline: "nearest"
            });
        }
        // Close mobile menu if open
        setIsMenuOpen(false);
    }

    // Handle navigation click
    function handleNavClick(e, sectionId) {
        e.preventDefault();
        smoothScrollToSection(sectionId);
    }

    return (
        <nav className="relative z-50 w-full" aria-label="Main navigation">
            {/* Desktop NavBar */}
            <div className="flex items-center justify-between px-4 py-0 mx-auto max-w-7xl md:flex">
                {/* Logo (always left) */}
                <div className="hidden md:block ">
                    <img 
                        src="/Assets/tp abhi.png" 
                        alt="AbhI Logo" 
                        className="object-contain pl-1 transition-opacity duration-200 cursor-pointer hover:opacity-80"
                        style={{
                            height: '60px',
                            width: 'auto'
                        }}
                    />
                </div>
                {/* Desktop Nav */}
                <div className="hidden space-x-6 text-xs font-medium text-white md:flex">
                    <a
                        href="#service-cards"
                        className="transition-colors duration-200 cursor-pointer hover:text-yellow-400"
                        onClick={(e) => handleNavClick(e, 'service-cards')}
                    >
                        Projects
                    </a>
                    <Link
                        to="/projects"
                        className="transition-colors duration-200 hover:text-yellow-400"
                    >
                        All Projects
                    </Link>
                    <a
                        href="#info"
                        className="transition-colors duration-200 cursor-pointer hover:text-yellow-400"
                        onClick={(e) => handleNavClick(e, 'info')}
                    >
                        Experience
                    </a>
                    <a
                        href="#connect"
                        className="transition-colors duration-200 cursor-pointer hover:text-yellow-400"
                        onClick={(e) => handleNavClick(e, 'connect')}
                    >
                        Let's Connect!
                    </a>
                    <a
                        href="https://drive.google.com/file/d/1okSCXA7KXCKTvrvX7wM4N0_JqgkzeEtb/view?usp=sharing"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block px-4 py-1 font-semibold text-white transition-all duration-200 bg-yellow-400 rounded hover:bg-yellow-500 hover:shadow-orange-400/50 hover:scale-105"
                    >
                        Download CV
                    </a>
                </div>
                {/* Mobile: Logo left, Hamburger right */}
                <div className="flex items-center justify-between w-full mt-2 md:hidden">
                    <img  
                        src="/Assets/tp abhi v2.png" 
                        alt="Abhi Logo" 
                        className="object-contain pl-1 transition-opacity duration-200 cursor-pointer hover:opacity-80"
                        style={{
                            height: '45px',
                            width: 'auto'
                        }}
                    />
                    <button
                        className="p-1.5 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all duration-200"
                        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={isMenuOpen}
                        aria-controls="mobile-menu"
                        onClick={handleMenuToggle}
                    >
                        <RiMenu5Fill className="w-6 h-6 text-yellow-500" />
                    </button>
                </div>
            </div>

            {/* Mobile Dropdown Menu and Blur Overlay */}
            {isMenuOpen && (
                <>
                    {/* Blur Overlay */}
                    <div
                        className="fixed inset-0 z-40 md:hidden bg-black/30 backdrop-blur-xs"
                        onClick={handleMenuClose}
                        aria-hidden="true"
                    />
                    {/* Unified Mobile NavBar: logo, hamburger, menu */}
                    <div
                        id="mobile-menu"
                        className="absolute left-5 w-11/12 bg-[#231f20]/95 backdrop-blur-md
                        rounded-b-2xl shadow-2xl z-50 flex flex-col animate-slide-down py-2
                        border border-white/10"
                        role="menu"
                        aria-label="Mobile navigation"
                    >
                        {/* Logo and Close in menu header */}
                        <div className="flex items-center justify-between px-4 py-3 border-b border-[#353131]">
                            <div className="flex items-center gap-2">
                                <img 
                                    src="/Assets/tp abhi.png" 
                                    alt="Abhi Logo" 
                                    className="object-contain"
                                    style={{
                                        height: '40px',
                                        width: 'auto'
                                    }}
                                />
                                <span className="text-sm font-bold text-yellow-500">/Portfolio</span>
                            </div>
                            <button
                                className="text-2xl text-gray-300 transition-colors duration-200 hover:text-yellow-500"
                                aria-label="Close menu"
                                onClick={handleMenuClose}
                            >
                                &times;
                            </button>
                        </div>
                        {/* Menu Items */}
                        <ul className="flex flex-col px-4 py-7 space-y-3 gap-1.5 ">
                            <li>
                                <a
                                    href="#service-cards"
                                    className="block text-[11px] tracking-widest text-[#bdbdbd] uppercase font-semibold hover:text-yellow-500 transition-colors duration-200 cursor-pointer"
                                    onClick={(e) => handleNavClick(e, 'service-cards')}
                                >
                                    Projects
                                </a>
                            </li>
                            <li>
                                <Link
                                    to="/projects"
                                    className="block text-[11px] tracking-widest text-[#bdbdbd] uppercase font-semibold hover:text-yellow-500 transition-colors duration-200"
                                    onClick={handleMenuClose}
                                >
                                    All Projects
                                </Link>
                            </li>
                            <li>
                                <a
                                    href="#info"
                                    className="block text-[11px] tracking-widest text-[#bdbdbd] uppercase font-semibold hover:text-yellow-500 transition-colors duration-200 cursor-pointer"
                                    onClick={(e) => handleNavClick(e, 'info')}
                                >
                                    Experience
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#connect"
                                    className="block text-[11px] tracking-widest text-[#bdbdbd] uppercase font-semibold hover:text-yellow-500 transition-colors duration-200 cursor-pointer"
                                    onClick={(e) => handleNavClick(e, 'connect')}
                                >
                                    Let's Connect!
                                </a>
                            </li>
                             <li>
                               <a
                        href="https://drive.google.com/file/d/1okSCXA7KXCKTvrvX7wM4N0_JqgkzeEtb/view?usp=sharing"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block px-2 py-1 text-sm font-semibold text-white transition-all duration-200 bg-yellow-500 rounded hover:bg-yellow-600 hover:shadow-yellow-400/50 hover:scale-105"
                    >
                        Download CV
                    </a>
                            </li>
                        </ul>
                        {/* CTA Button */}
                        <div className="px-4 pb-4">
                            <button
                                className="w-full bg-yellow-500 text-white font-bold py-2 rounded-lg
                                            mt-1.5 tracking-widest text-[9px] uppercase hover:bg-yellow-600
                                            transition-all duration-200 hover:shadow-yellow-400/50 hover:scale-105"
                                onClick={handleMenuClose}
                            >
                                Get Started
                            </button>
                        </div>
                    </div>
                </>
            )}
        </nav>
    );
}

export default NavBar
