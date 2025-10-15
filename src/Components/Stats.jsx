import React from "react";

export function Stats() {
  const statsData = [
    { label: "Completed Projects", value: "20+" },
    { label: "Happy Clients", value: "35" },
    { label: "Lines of Code", value: "100k+" },
    { label: "Years Experience", value: "2+" },
  ];

  // Controls for card size
  const cardWidthMobile = "100%";    // Mobile width
  const cardHeightMobile = "70px";  // Mobile height
  const cardWidthTablet = "90%";     // Tablet width
  const cardHeightTablet = "120px";  // Tablet height
  const cardWidthDesktop = "100%";    // Desktop width
  const cardHeightDesktop = "100px"; // Desktop height

  return (
    <section className="p-6 sm:p-8 md:p-10 bg-gradient-to-br from-[#fcfdbc] to-[#fdfdf8] text-gray-800">
      <div className="grid grid-cols-2 gap-3 mt-6 mb-12 text-center sm:grid-cols-2 md:grid-cols-4 sm:gap-4 md:gap-6 sm:mt-8 md:mt-10 sm:mb-16 md:mb-20">
        {statsData.map((stat, idx) => (
          <div
            key={idx}
            className="relative p-3 overflow-hidden transition-all duration-300 bg-white rounded-lg shadow-lg stats-card sm:shadow-xl sm:p-4 md:p-5 sm:rounded-md hover:shadow-2xl hover:scale-105 group"
          >
            {/* Decorative corners */}
            <div className="absolute top-0 left-0 w-3 h-3 transition-colors duration-200 bg-yellow-400 rounded-br-full sm:w-4 sm:h-4 group-hover:bg-yellow-500"></div>
            <div className="absolute bottom-0 right-0 w-3 h-3 transition-colors duration-200 bg-yellow-400 rounded-tl-full sm:w-4 sm:h-4 group-hover:bg-yellow-500"></div>
            {/* Content */}
            <div className="relative z-10 flex flex-col justify-center h-full">
              <p className="mb-1 text-base font-bold text-gray-800 transition-colors duration-200 sm:text-xl md:text-xl sm:mb-2 group-hover:text-yellow-500">
                {stat.value}
              </p>
              <p className="text-xs leading-tight text-gray-500 transition-colors duration-200 sm:text-sm md:text-xs group-hover:text-gray-700">
                {stat.label}
              </p>
            </div>
            {/* Additional subtle shadow on hover */}
            <div className="absolute inset-0 transition-opacity duration-300 rounded-lg opacity-0 sm:rounded-md group-hover:opacity-100"
                 style={{
                   boxShadow: 'inset 0 1px 3px 0 rgba(0, 0, 0, 0.1), inset 0 1px 2px 0 rgba(0, 0, 0, 0.06)'
                 }}>
            </div>
            {/* Hover effect overlay */}
            <div className="absolute inset-0 transition-opacity duration-200 opacity-0 bg-gradient-to-br from-yellow-400/5 to-transparent group-hover:opacity-100"></div>
          </div>
        ))}
      </div>
      {/* Responsive style section */}
      <style>
        {`
          .stats-card {
            width: ${cardWidthMobile};    /* Mobile width */
            height: ${cardHeightMobile};  /* Mobile height */
          }
          @media (min-width: 640px) {
            .stats-card {
              width: ${cardWidthTablet};    /* Tablet width */
              height: ${cardHeightTablet};  /* Tablet height */
            }
          }
          @media (min-width: 1024px) {
            .stats-card {
              width: ${cardWidthDesktop};    /* Desktop width */
              height: ${cardHeightDesktop};  /* Desktop height */
            }
          }
        `}
      </style>
    </section>
  );
}

export default Stats; 