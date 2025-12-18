import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const Menu = ({ isDarkMode }) => {
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const menuItems = ["PROJECTS", "CONTACT", "CV"];
  const aboutSubItems = ["Education", "Experience", "Skills"];

  const containerVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
        duration: 0.3,
      },
    },
    exit: {
      opacity: 0,
      y: -20,
      transition: { duration: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.3 },
    },
  };

  return (
    <motion.div
      className={`fixed top-20 left-0 right-0 z-50 backdrop-blur-xl border-b ${
        isDarkMode
          ? "bg-transparent border-slate-700/50 text-slate-50"
          : "bg-transparent border-slate-200/50 text-slate-900"
      } shadow-lg`}
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={containerVariants}
    >
      <ul className="max-w-4xl mx-auto px-4 py-6 space-y-1">
        {/* ABOUT with dropdown */}
        <li>
          <button
            onClick={() => setIsAboutOpen(!isAboutOpen)}
            className={`w-full text-left px-6 py-4 rounded-lg font-primaryFont text-lg cursor-pointer transition-all duration-300 flex items-center justify-between ${
              isDarkMode
                ? "hover:bg-dark/20 hover:text-dark"
                : "hover:bg-dark hover:text-dark"
            } hover:shadow-lg`}
          >
            ABOUT
            <ChevronDown 
              size={16} 
              className={`transition-transform duration-300 ${isAboutOpen ? "rotate-180" : ""}`}
            />
          </button>
          
          {/* About Submenu */}
          <AnimatePresence>
            {isAboutOpen && (
              <motion.ul
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="pl-4 space-y-1 overflow-hidden"
              >
                {aboutSubItems.map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`px-6 py-3 rounded-lg font-primaryFont cursor-pointer transition-all duration-300 ${
                      isDarkMode
                        ? "hover:bg-dark/20 hover:text-dark text-slate-300"
                        : "hover:bg-dark hover:text-dark text-slate-700"
                    } hover:shadow-lg`}
                  >
                    {item}
                  </motion.li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </li>
        
        {/* Other menu items */}
        {menuItems.map((item, index) => (
          <motion.li
            key={index}
            variants={itemVariants}
            className={`px-6 py-4 rounded-lg font-primaryFont text-lg cursor-pointer transition-all duration-300 ${
              isDarkMode
                ? "hover:bg-dark/20 hover:text-dark"
                : "hover:bg-dark hover:text-dark"
            } ${isDarkMode ? "hover:dark/20" : "hover:shadow-stone-300/20"} hover:shadow-lg`}
          >
            {item}
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
};

export default Menu;
