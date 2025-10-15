import React, { useEffect, useRef, useState } from "react"
import * as THREE from "three"
import RINGS from "vanta/dist/vanta.rings.min"
// import GLOBE from "vanta/dist/vanta.globe.min"
import { HiMenu, HiX } from "react-icons/hi";
import { MdOutlineKeyboardDoubleArrowLeft } from "react-icons/md";
import { NavBar } from "./NavBar"; // Import the NavBar

export function HeroSection() {
    const vantaRef = useRef(null)
    const vantaEffect = useRef(null)
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        if (!vantaEffect.current) {
            vantaEffect.current = RINGS({
                el: vantaRef.current,
                THREE,
                mouseControls: true,
                touchControls: true,
                gyroControls:true,
                minHeight: 200.0,
                minWidth: 200.0,
                scale: 1.0,
                scaleMobile: 1.0,
                backgroundColor: 0x111214,
                color: 0x1eae22,
                backgroundAlpha: 1.0,
            })
        }
        return () => {
            if (vantaEffect.current) {
                vantaEffect.current.destroy()
                vantaEffect.current = null
            }
        }
    }, [])

    function handleMenuToggle() {
        setIsMenuOpen((open) => !open);
    }

    function handleMenuClose() {
        setIsMenuOpen(false);
    }

    function handleRefresh() {
        window.location.reload();
    }

    return (
        <section
            ref={vantaRef}
            id="hero-vanta"
            className="relative"
            style={{ minHeight: 530 }}
        >
            <NavBar /> {/* This should be at the top of the section */}

            {/* Hero Content */}
            <div className="flex flex-col items-center justify-between p-6 lg:flex-row ">
                <div className="relative max-w-xl space-y-4 ">
                    <h2 className="text-2xl font-bold leading-snug text-white">
                        Hello.. I'm{" "}
                        <span className="text-yellow-500"> Abhishek Chandel </span>, a
                        Fullstack Developer in BLR, INDIA.
                    </h2>
                    <p className="text-xs text-gray-200 pr-25">
                       From sleek frontends to scalable backends, 
                       I like crafting Websites and Apps that look great and work even better.

                    </p>
                     <div className="absolute flex gap-5 pt-1 ">
                    <a
                        href="https://github.com/AbhishekSChandel"
                        target="_blank"
                        rel="noopener noreferrer">
                    <button class="border text-gray-50  duration-300 relative group cursor-pointer   overflow-hidden h-12 w-30 rounded-md bg-transparent p-2  font-extrabold hover:bg-sky-700">

                        <div class="absolute group-hover:-top-1 group-hover:-right-2 z-10 w-16 h-16 rounded-full group-hover:scale-150  duration-700 right-20 top-6 bg-yellow-500"></div>
                        <div class="absolute group-hover:-top-1 group-hover:-right-2 z-10 w-12 h-12 rounded-full group-hover:scale-150  duration-700 right-12 -top-12 bg-orange-500"></div>
                        <div class="absolute group-hover:-top-1 group-hover:-right-2 z-10 w-8 h-8   rounded-full group-hover:scale-150  duration-700 right-32 top-6 bg-pink-500"></div>
                        <div class="absolute group-hover:-top-1 group-hover:-right-2 z-10 w-4 h-4   rounded-full group-hover:scale-150  duration-700 right-2 top-12 bg-red-600"></div>
                        <p class="z-10 absolute bottom-3 left-8">Github</p>
                    </button>
                    </a>

                    <a
                        href="https://www.linkedin.com/in/abhischandel/"
                        target="_blank"
                        rel="noopener noreferrer">
                    <button class="border text-gray-50  duration-300 relative group cursor-pointer   overflow-hidden h-12 w-30 rounded-md bg-transparent p-2  font-extrabold hover:bg-sky-700">

                        <div class="absolute group-hover:-top-2 group-hover:left-1/2 z-10 w-16 h-16 rounded-full group-hover:scale-150  duration-700 left-20 top-6 bg-yellow-500"></div>
                        <div class="absolute group-hover:-top-1 group-hover:-right-2 z-10 w-12 h-12 rounded-full group-hover:scale-150  duration-700 right-12 -top-12 bg-orange-500"></div>
                        <div class="absolute group-hover:-top-1 group-hover:-right-2 z-10 w-8 h-8   rounded-full group-hover:scale-150  duration-700 right-32 top-6 bg-pink-500"></div>
                        <div class="absolute group-hover:-top-1 group-hover:-right-2 z-10 w-4 h-4   rounded-full group-hover:scale-150  duration-700 right-2 top-12 bg-red-600"></div>
                        <p class="z-10 absolute bottom-3 left-5">LinkedIn</p>
                    </button>
                    </a>
                    </div>
                </div>
            </div>


            {/* Refresh Button at Bottom Right */}
            <div className="absolute bottom-4 right-4 md:bottom-6 md:right-6">
                   <button 
                   onClick={handleRefresh}
                   class="border text-gray-50  duration-300 relative group cursor-pointer   overflow-hidden h-8 w-25 rounded-md bg-transparent p-2  font-medium hover:bg-sky-700">

                        <div class="absolute group-hover:-top-2 group-hover:left-2/5 z-10 w-16 h-16 rounded-full group-hover:scale-150  duration-700 left-18 top-2 bg-yellow-500"></div>
                        <div class="absolute group-hover:-top-1 group-hover:-right-2 z-10 w-12 h-12 rounded-full group-hover:scale-150  duration-700 right-12 -top-12 bg-orange-500"></div>
                        <div class="absolute group-hover:-top-1 group-hover:-right-2 z-10 w-8 h-8   rounded-full group-hover:scale-150  duration-700 right-32 top-6 bg-pink-500"></div>
                        <div class="absolute group-hover:-top-1 group-hover:-right-2 z-10 w-4 h-4   rounded-full group-hover:scale-150  duration-700 right-2 top-12 bg-red-600"></div>
                        <p class="text-xs z-10 absolute bottom-2 left-3">Randomize</p>
                    </button>
            </div>
        </section>
    )
}