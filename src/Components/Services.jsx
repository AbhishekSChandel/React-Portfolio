import React from "react"

export function Services() {
  return (
    <div className="flex flex-col items-center gap-10 py-12 bg-white">
      {/* APP DEV CARD - LEFT */}
      <div className="w-full flex justify-start">
        <section
          className="
            group relative bg-slate-900 h- w-5/6
             border-2 border-teal-600
            text-white text-sm font-bold rounded-xl overflow-hidden
            transform transition-all duration-500
            hover:scale-105 hover:border-emerald-400 hover:text-emerald-300
            p-5 text-left
            before:absolute before:w-30 before:h-30 before:content-[''] before:right-1 before:top-1 before:z-10
            before:bg-indigo-500 before:rounded-full before:blur-2xl before:transition-all before:duration-500
            after:absolute after:z-10 after:w-46 after:h-46 after:content-[''] after:bg-teal-400 after:right-15 after:top-20
            after:rounded-full after:blur-2xl after:transition-all after:duration-500
            hover:before:right-30 hover:before:-bottom-4 hover:before:blur-2xl
            hover:after:-right-6 hover:after:scale-110
          "
        >
          <img
            src="https://codeedinc.com/wp-content/uploads/2023/03/app-development-for-website-01.png"
            alt="App Dev"
            className="w-20 h-20 rounded-full object-cover mb-3 border-2 border-yellow-400"
          />
          <h3 className="text-base font-bold mb-1">Mobile App Development</h3>
          <p className="text-slate-200 text-xs mb-3">
            Build robust, scalable, and beautiful mobile apps for iOS and Android using React Native and Expo.
          </p>
          <a href="/projects#app-dev">
            <button className="px-4 py-2 bg-yellow-400 text-white rounded hover:bg-yellow-500 font-semibold">
              See Our Portfolio
            </button>
          </a>
        </section>
      </div>



      {/* APP DEV CARD - LEFT - code with effects 
      <div className="w-full flex justify-start">
        <section
          className="
            group relative bg-slate-900 h- w-5/6
             border-2 border-teal-600
            text-white text-sm font-bold rounded-xl overflow-hidden
            transform transition-all duration-500
            hover:scale-105 hover:border-emerald-400 hover:text-emerald-300
            p-5 text-left
            before:absolute before:w-30 before:h-30 before:content-[''] before:right-1 before:top-1 before:z-10
            before:bg-indigo-500 before:rounded-full before:blur-2xl before:transition-all before:duration-500
            after:absolute after:z-10 after:w-46 after:h-46 after:content-[''] after:bg-teal-400 after:right-15 after:top-20
            after:rounded-full after:blur-2xl after:transition-all after:duration-500
            hover:before:right-30 hover:before:-bottom-4 hover:before:blur-2xl
            hover:after:-right-6 hover:after:scale-110
          "
        >
          <img
            src="https://codeedinc.com/wp-content/uploads/2023/03/app-development-for-website-01.png"
            alt="App Dev"
            className="w-20 h-20 rounded-full object-cover mb-3 border-2 border-yellow-400"
          />
          <h3 className="text-base font-bold mb-1">Mobile App Development</h3>
          <p className="text-slate-200 text-xs mb-3">
            Build robust, scalable, and beautiful mobile apps for iOS and Android using React Native and Expo.
          </p>
          <a href="/projects#app-dev">
            <button className="px-4 py-2 bg-yellow-400 text-white rounded hover:bg-yellow-500 font-semibold">
              See Our Portfolio
            </button>
          </a>
        </section>
      </div> */}

      {/* WEB DEV CARD - RIGHT */}
      <div className="w-full flex justify-end">
        <section
          className="
              flex flex-row-reverse       group relative bg-slate-900 h-64 w-5/6 border-2 border-teal-600
            text-white text-sm font-bold rounded-xl overflow-hidden
            transform transition-all duration-500
            hover:scale-105 hover:border-emerald-400 hover:text-emerald-300
            p-5 text-left
            before:absolute before:w-30 before:h-30 before:content-[''] before:right-1 before:top-1 before:z-10
            before:bg-indigo-500 before:rounded-full before:blur-2xl before:transition-all before:duration-500
            after:absolute after:z-10 after:w-45 after:h-45 after:content-[''] after:bg-teal-400 after:right-15 after:top-20
            after:rounded-full after:blur-2xl after:transition-all after:duration-500
            hover:before:right-30 hover:before:-bottom-4 hover:before:blur-2xl
            hover:after:-right-5 hover:after:scale-110
          "
        >
          <img
            src="https://www.razorsharpnetworks.com/wp-content/uploads/website-development.jpg"
            alt="Web Dev"
            className="w-20 h-20 rounded-full object-cover mb-3 border-2 border-yellow-400"
          />
          <h3 className="text-base font-bold mb-1">Web Development</h3>
          <p className="text-slate-200 text-xs mb-3">
            Modern, responsive, and high-performance web applications tailored to your business needs.
          </p>
          <a href="/projects#web-dev">
            <button className="px-4 py-2 bg-yellow-400 text-white rounded hover:bg-yellow-500 font-semibold">
              See Our Portfolio
            </button>
          </a>
        </section>
      </div>

      {/* AI SECTION CARD - LEFT */}
      <div className="w-full flex justify-start">
        <section
          className="
            group relative bg-slate-900 h-64 w-5/6 border-2 border-teal-600
            text-white text-sm font-bold rounded-xl overflow-hidden
            transform transition-all duration-500
            hover:scale-105 hover:border-emerald-400 hover:text-emerald-300
            p-5 text-left
            before:absolute before:w-30 before:h-30 before:content-[''] before:right-1 before:top-1 before:z-10
            before:bg-indigo-500 before:rounded-full before:blur-2xl before:transition-all before:duration-500
            after:absolute after:z-10 after:w-45 after:h-45 after:content-[''] after:bg-teal-400 after:right-15 after:top-20
            after:rounded-full after:blur-2xl after:transition-all after:duration-500
            hover:before:right-30 hover:before:-bottom-4 hover:before:blur-2xl
            hover:after:-right-6 hover:after:scale-110
          "
        >
          <img
            src="https://assets.aboutamazon.com/dims4/default/aad143f/2147483647/strip/true/crop/4093x2304+7+0/resize/2480x1396!/format/webp/quality/90/?url=https%3A%2F%2Famazon-blogs-brightspot.s3.amazonaws.com%2F36%2F59%2Feba4adcc4f88a972b5639ed1dde0%2Fadobestock-712831308.jpeg"
            alt="AI"
            className="w-40 h-40 rounded-full object-cover  border-2 border-yellow-400"
          />
          <h3 className="  text-base font-bold ">AI Solutions</h3>
          <p className="text-slate-200 text-sm ">
            Integrate AI and machine learning into your products for smarter, data-driven solutions.
          </p>
          <a href="/projects#ai">
            <button className="px-4 py-2 bg-yellow-400 text-white rounded hover:bg-yellow-500 font-semibold">
              See Our Portfolio
            </button>
          </a>
        </section>
      </div>
    </div>
  )
}
