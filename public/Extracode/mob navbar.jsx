          {/* Mobile: Logo left, Hamburger right */}
                <div className="flex items-center justify-between w-full md:hidden">
                    <img 
                        src="/Assets/tp abhi.png" 
                        alt="Abhi Logo" 
                        className="object-contain transition-opacity duration-200 cursor-pointer hover:opacity-80"
                        style={{
                            height: '30px',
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
                                        height: '25px',
                                        width: 'auto'
                                    }}
                                />
                                <span className="text-sm font-bold text-yellow-500">Portfolio</span>
                            </div>
                            <button
                                className="text-2xl text-gray-300 transition-colors duration-200 hover:text-yellow-500"
                                aria-label="Close menu"
                                onClick={handleMenuClose}
                            >
                                &times;
                            </button>
                        </div>
                        </>
                        
                    
                