import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const Menu = ({ isDarkMode, onClose }) => {
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const menuItems = [
    { label: "PROJECTS", sectionId: "projects" },
    { label: "CONTACT", sectionId: "contact" },
    { label: "CV" },
  ];
  const aboutSubItems = ["Education", "Experience", "Languages", "Skills"];

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    if (onClose) {
      onClose();
    }
  };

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
      className={`fixed top-20 left-0 right-0 z-50 border-b ${
        isDarkMode
          ? "bg-white/[0.08] backdrop-blur-xl border-white/[0.15] text-[#f7fee7]"
          : "bg-black/[0.05] backdrop-blur-xl border-black/10 text-[#1c1917]"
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
                ? "hover:bg-white/10"
                : "hover:bg-black/10"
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
                        ? "hover:bg-white/10 text-[#f7fee7]/70"
                        : "hover:bg-black/10 text-[#1c1917]/70"
                    } hover:shadow-lg`}
                  >
                    <button
                      onClick={() => {
                        const sectionId = item.toLowerCase() === 'experience' ? 'education' : item.toLowerCase();
                        scrollToSection(sectionId);
                      }}
                      className="w-full text-left"
                    >
                      {item}
                    </button>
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
                ? "hover:bg-white/10"
                : "hover:bg-black/10"
            } hover:shadow-lg`}
          >
            {item.label === "CV" ? (
              <a
                href="/Divik Goel.pdf"
                download="Divik Goel.pdf"
                className="block w-full"
                onClick={() => onClose && onClose()}
              >
                {item.label}
              </a>
            ) : (
              <button
                onClick={() => scrollToSection(item.sectionId)}
                className="w-full text-left"
              >
                {item.label}
              </button>
            )}
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
};

export default Menu;
