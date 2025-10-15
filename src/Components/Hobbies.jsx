import React from "react";

export function Hobbies() {
  const hobbiesData = [
    { icon: "🏋🏻", title: "WorkingOut", description: "Exploring new places and cultures" },
    { icon: "🌱", title: "Gardening", description: "Capturing moments and memories" },
    { icon: "📖", title: "Reading", description: "Staying active and healthy" },
    { icon: "☕", title: "Chai", description: "Enjoying a good cup of coffee" },
  ];

  // Controls for card size
  const cardWidthMobile = "100%";    // Mobile width
  const cardHeightMobile = "100px";  // Mobile height
  const cardWidthTablet = "90%";     // Tablet width
  const cardHeightTablet = "120px";  // Tablet height
  const cardWidthDesktop = "100%";   // Desktop width
  const cardHeightDesktop = "100px"; // Desktop height

  return (
    <section className="p-6 pt-20 pb-16 bg-gray-50 sm:p-8 md:p-10">
      <div className="mb-12 text-center">
        <h2 className="mb-4 text-3xl font-bold text-gray-900">
          Hobbies Make Us <span className="text-yellow-400">Humannnn!</span> 
        </h2>
      </div>
      <div className="grid grid-cols-2 gap-3 mt-6 mb-12 text-center sm:grid-cols-2 md:grid-cols-4 sm:gap-4 md:gap-6 sm:mt-8 md:mt-10 sm:mb-16 md:mb-20">
        {hobbiesData.map((hobby, idx) => (
          <div
            key={idx}
            className="relative p-3 overflow-hidden transition-all duration-300 bg-white rounded-lg shadow-lg hobbies-card sm:shadow-xl sm:p-4 md:p-6 sm:rounded-md hover:shadow-2xl hover:scale-105 group"
          >
            {/* Decorative corners */}
            <div className="absolute top-0 left-0 w-3 h-3 transition-colors duration-200 bg-yellow-400 rounded-br-full sm:w-4 sm:h-4 group-hover:bg-yellow-500"></div>
            <div className="absolute bottom-0 right-0 w-3 h-3 transition-colors duration-200 bg-yellow-400 rounded-tl-full sm:w-4 sm:h-4 group-hover:bg-yellow-500"></div>
            {/* Content */}
            <div className="relative z-10 flex flex-col justify-center h-full text-center">
              <div className="mb-2 text-xl transition-transform duration-200 sm:text-2xl md:text-3xl sm:mb-3 md:mb-4 group-hover:scale-110">
                {hobby.icon}
              </div>
              <h3 className="mb-1 text-xs font-medium transition-colors duration-200 text-gray-800/90 sm:text-xs md:text-xs sm:mb-2 group-hover:text-yellow-400">
                {hobby.title}
              </h3>
            </div>
            {/* Additional subtle shadow on hover */}
            <div className="absolute inset-0 transition-opacity duration-300 rounded-lg opacity-0 sm:rounded-xl group-hover:opacity-100"
                 style={{
                   boxShadow: 'inset 0 1px 3px 0 rgba(0, 0, 0, 0.1), inset 0 1px 2px 0 rgba(0, 0, 0, 0.06)'
                 }}>
            </div>
            {/* Hover effect overlay */}
            <div className="absolute inset-0 transition-opacity duration-200 opacity-0 bg-gradient-to-br from-yellow-200/30 to-transparent group-hover:opacity-100"></div>
          </div>
        ))}
      </div>
      {/* Responsive style section */}
      <style>
        {`
          .hobbies-card {
            width: ${cardWidthMobile};    /* Mobile width */
            height: ${cardHeightMobile};  /* Mobile height */
          }
          @media (min-width: 640px) {
            .hobbies-card {
              width: ${cardWidthTablet};    /* Tablet width */
              height: ${cardHeightTablet};  /* Tablet height */
            }
          }
          @media (min-width: 1024px) {
            .hobbies-card {
              width: ${cardWidthDesktop};    /* Desktop width */
              height: ${cardHeightDesktop};  /* Desktop height */
            }
          }
        `}
      </style>
    </section>
  );
}

export default Hobbies; 