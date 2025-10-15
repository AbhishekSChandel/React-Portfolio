import {
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiAndroidstudio,
  SiExpo,
  SiRedux,
  SiHtml5,
  SiTailwindcss,
  SiJavascript,
  SiTypescript,
  SiPython,
  SiNextdotjs,
  
} from "react-icons/si";
import { motion } from "framer-motion";

const techStack = [
  { icon: <SiReact size={49} color="#61DBFB" />, name: "React" },
  { icon: <SiNodedotjs size={49} color="#3C873A" />, name: "Node.js" },
  { icon: <SiExpress size={49} color="#000000" />, name: "Express" },
  { icon: <SiMongodb size={49} color="#47A248" />, name: "MongoDB" },
  {
    icon: <SiAndroidstudio size={49} color="#3DDC84" />,
    name: "Android Studio",
  },
  { icon: <SiExpo size={49} color="#000020" />, name: "Expo" },
  { icon: <SiRedux size={49} color="#764ABC" />, name: "Redux" },
  { icon: <SiHtml5 size={49} color="#E34F26" />, name: "HTML" },
  { icon: <SiTailwindcss size={49} color="#06B6D4" />, name: "Tailwind CSS" },
  { icon: <SiJavascript size={49} color="#F7DF1E" />, name: "JavaScript" },
  { icon: <SiTypescript size={49} color="#0079CB" />, name: "TypeScript" },
  { icon: <SiPython size={49} color="#3776AB" />, name: "Python" },
  { icon: <SiNextdotjs size={49} color="#000000" />, name: "Next.js" },
  
];

const MarqueeTechIcons = () => {
  return (
    <div className="flex w-3/4 py-5 mx-auto overflow-hidden bg-white whitespace-nowrap">
      <motion.div
        className="flex flex-shrink-0 pr-15 space-x-30"
        initial={ {x:0} }
        animate={{ x: ["0%", "-100%"] }}
        transition={{
          duration: 70,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {[...techStack, ...techStack].map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center flex-shrink-0 text-xs text-gray-800"
          >
            {item.icon}
            <span className="mt-1 font-bold tracking-widest ">{item.name}</span>
          </div>
        ))}
      </motion.div>

           <motion.div
        className="flex flex-shrink-0 pl-15 space-x-30"
        initial={ {x:0} }
        animate={{ x: ["0%", "-100%"] }}
        transition={{
          duration: 70,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {[...techStack, ...techStack].map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center flex-shrink-0 text-xs text-gray-800"
          >
            {item.icon}
            <span className="mt-1 font-bold tracking-widest ">{item.name}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default MarqueeTechIcons;
